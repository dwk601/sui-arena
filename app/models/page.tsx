"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LayoutWrapper, Grid, Flex } from "@/components/layout-wrapper";
import { useStore, ArenaType } from "@/lib/store";
import { Plus, Search, Cpu, Database, Zap, Upload } from "lucide-react";

export default function Models() {
  const { models, addBattle, searchModels, filterModelsByArena, user } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ArenaType | "all">("all");
  const [showSubmit, setShowSubmit] = useState(false);
  const [newModelName, setNewModelName] = useState("");
  const [selectedArena, setSelectedArena] = useState<ArenaType>("defi");

  const myModels = models.filter((m) => m.author === user.address);
  const filteredModels = searchQuery
    ? searchModels(searchQuery)
    : selectedCategory === "all"
    ? models
    : filterModelsByArena(selectedCategory);

  const handleDeployModel = () => {
    alert(`Model "${newModelName}" deployed to ${selectedArena} arena!`);
    setShowSubmit(false);
    setNewModelName("");
  };

  const handleChallenge = (modelId: string) => {
    const model = models.find((m) => m.id === modelId);
    if (model) {
      const myModel = myModels.find((m) => m.category === model.category);
      if (myModel) {
        addBattle(model.category, myModel.id, model.id);
      } else {
        alert("Deploy a model to this arena first to start a battle!");
      }
    }
  };

  const getCategoryIcon = (category: ArenaType) => {
    switch (category) {
      case "defi":
        return <Zap className="w-5 h-5" />;
      case "games":
        return <Cpu className="w-5 h-5" />;
      case "prediction":
        return <Database className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: ArenaType) => {
    switch (category) {
      case "defi":
        return "bg-blue-500";
      case "games":
        return "bg-purple-500";
      case "prediction":
        return "bg-green-500";
    }
  };

  return (
    <div className="w-full py-8">
      <LayoutWrapper>
        <div className="flex flex-col gap-8">
        {/* Header */}
        <Flex align="center" justify="between" gap={4} className="flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2">AI Models</h1>
            <p className="text-neutral-600 dark:text-neutral-400">
              Manage your models and discover new ones
            </p>
          </div>
          <Dialog open={showSubmit} onOpenChange={setShowSubmit}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Deploy New Model
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Deploy New Model</DialogTitle>
                <DialogDescription>
                  Submit your AI model to the Walrus network and join the battle arena
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Model Name</label>
                  <Input
                    placeholder="e.g., MyAlphaBot v1.0"
                    value={newModelName}
                    onChange={(e) => setNewModelName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Battle Arena</label>
                  <Grid cols={3} gap={4}>
                    <Button
                      variant={selectedArena === "defi" ? "default" : "outline"}
                      onClick={() => setSelectedArena("defi")}
                      className="h-auto p-4 flex flex-col items-center gap-2"
                    >
                      <Zap className="w-5 h-5" />
                      <span>DeFi Trading</span>
                    </Button>
                    <Button
                      variant={selectedArena === "games" ? "default" : "outline"}
                      onClick={() => setSelectedArena("games")}
                      className="h-auto p-4 flex flex-col items-center gap-2"
                    >
                      <Cpu className="w-5 h-5" />
                      <span>Game Strategy</span>
                    </Button>
                    <Button
                      variant={selectedArena === "prediction" ? "default" : "outline"}
                      onClick={() => setSelectedArena("prediction")}
                      className="h-auto p-4 flex flex-col items-center gap-2"
                    >
                      <Database className="w-5 h-5" />
                      <span>Prediction</span>
                    </Button>
                  </Grid>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Model File</label>
                  <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg p-8 text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-neutral-400" />
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Drag and drop your model file here, or click to browse
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Supports .bin, .onnx, .safetensors
                    </p>
                  </div>
                </div>
                <Button className="w-full" onClick={handleDeployModel} disabled={!newModelName}>
                  Deploy to Walrus
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </Flex>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search models..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="my-models">
          <TabsList>
            <TabsTrigger value="my-models">My Models</TabsTrigger>
            <TabsTrigger value="public">Public Models</TabsTrigger>
          </TabsList>

          <TabsContent value="my-models" className="space-y-4">
            {myModels.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center py-12">
                  <Cpu className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                  <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                    You haven&apos;t deployed any models yet
                  </p>
                  <Button onClick={() => setShowSubmit(true)}>
                    Deploy Your First Model
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Grid cols={2} gap={4}>
                {myModels.map((model) => (
                  <Card key={model.id}>
                    <CardHeader>
                      <Flex align="start" justify="between" gap={4} className="flex-wrap">
                        <Flex align="center" gap={4}>
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="bg-blue-500 text-white text-lg">
                              {getCategoryIcon(model.category)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-lg">{model.name}</CardTitle>
                            <CardDescription className="capitalize">{model.category}</CardDescription>
                          </div>
                        </Flex>
                        <Badge variant="secondary">{model.status}</Badge>
                      </Flex>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <Grid cols={3} gap={4}>
                          <div>
                            <div className="text-sm text-neutral-600 dark:text-neutral-400">Battles</div>
                            <div className="font-medium">{model.battles}</div>
                          </div>
                          <div>
                            <div className="text-sm text-neutral-600 dark:text-neutral-400">Wins</div>
                            <div className="font-medium text-green-600">{model.wins}</div>
                          </div>
                          <div>
                            <div className="text-sm text-neutral-600 dark:text-neutral-400">Win Rate</div>
                            <div className="font-medium">{model.winRate}%</div>
                          </div>
                        </Grid>
                        <Grid cols={2} gap={4}>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button size="sm" disabled={model.status === "In Battle"}>
                            Start Battle
                          </Button>
                        </Grid>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </Grid>
            )}
          </TabsContent>

          <TabsContent value="public" className="space-y-4">
            {/* Category Filter */}
            <Flex align="center" gap={2} className="flex-wrap">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                onClick={() => setSelectedCategory("all")}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={selectedCategory === "defi" ? "default" : "outline"}
                onClick={() => setSelectedCategory("defi")}
                size="sm"
              >
                DeFi
              </Button>
              <Button
                variant={selectedCategory === "games" ? "default" : "outline"}
                onClick={() => setSelectedCategory("games")}
                size="sm"
              >
                Games
              </Button>
              <Button
                variant={selectedCategory === "prediction" ? "default" : "outline"}
                onClick={() => setSelectedCategory("prediction")}
                size="sm"
              >
                Prediction
              </Button>
            </Flex>

            <Grid cols={2} gap={4}>
              {filteredModels.map((model) => (
                <Card key={model.id}>
                  <CardHeader>
                    <Flex align="start" justify="between" gap={4} className="flex-wrap">
                      <Flex align="center" gap={4}>
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className={`${getCategoryColor(model.category)} text-white text-lg`}>
                            {getCategoryIcon(model.category)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{model.name}</CardTitle>
                          <CardDescription className="capitalize">{model.category}</CardDescription>
                        </div>
                      </Flex>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        {model.status}
                      </Badge>
                    </Flex>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        By: {model.author}
                      </div>
                      <Grid cols={3} gap={4}>
                        <div>
                          <div className="text-sm text-neutral-600 dark:text-neutral-400">Battles</div>
                          <div className="font-medium">{model.battles}</div>
                        </div>
                        <div>
                          <div className="text-sm text-neutral-600 dark:text-neutral-400">Wins</div>
                          <div className="font-medium text-green-600">{model.wins}</div>
                        </div>
                        <div>
                          <div className="text-sm text-neutral-600 dark:text-neutral-400">Win Rate</div>
                          <div className="font-medium">{model.winRate}%</div>
                        </div>
                      </Grid>
                      <Grid cols={2} gap={4}>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleChallenge(model.id)}
                          disabled={!user.connected}
                        >
                          Challenge
                        </Button>
                      </Grid>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </TabsContent>
        </Tabs>
        </div>
      </LayoutWrapper>
    </div>
  );
}
