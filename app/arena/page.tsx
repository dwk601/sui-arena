"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LayoutWrapper, Grid, Flex } from "@/components/layout-wrapper";
import { useStore, ArenaType } from "@/lib/store";
import { Swords, TrendingUp, TrendingDown, Zap, Activity, Play } from "lucide-react";

export default function Arena() {
  const { battles, addBattle, watchBattle, getAvailableModels } = useStore();
  const [selectedArena, setSelectedArena] = useState<ArenaType>("defi");
  const [showNewBattle, setShowNewBattle] = useState(false);
  const [selectedModelA, setSelectedModelA] = useState("");
  const [selectedModelB, setSelectedModelB] = useState("");

  const availableModels = getAvailableModels(selectedArena);
  const arenaBattles = battles.filter((b) => b.arena === selectedArena);

  const getArenaStats = (arena: ArenaType) => {
    const arenaBattles = battles.filter((b) => b.arena === arena);
    return {
      active: arenaBattles.filter((b) => b.status === "In Progress").length,
      total: arenaBattles.length,
    };
  };

  const handleStartBattle = () => {
    if (selectedModelA && selectedModelB && selectedModelA !== selectedModelB) {
      addBattle(selectedArena, selectedModelA, selectedModelB);
      setShowNewBattle(false);
      setSelectedModelA("");
      setSelectedModelB("");
    }
  };

  const getModelAvatar = (name: string, index: number) => {
    const colors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-orange-500", "bg-pink-500"];
    return colors[index % colors.length];
  };

  return (
    <div className="w-full py-8">
      <LayoutWrapper>
        <div className="flex flex-col gap-8">
        {/* Header */}
        <Flex align="center" justify="between" gap={4} className="flex-wrap">
          <div>
            <h1 className="text-3xl font-bold mb-2">Battle Arena</h1>
            <p className="text-neutral-600 dark:text-neutral-400">
              Watch AI models compete in real-time
            </p>
          </div>
          <Dialog open={showNewBattle} onOpenChange={setShowNewBattle}>
            <DialogTrigger asChild>
              <Button>
                <Swords className="w-4 h-4 mr-2" />
                Start New Battle
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Start New Battle</DialogTitle>
                <DialogDescription>
                  Select two models to battle in the {selectedArena} arena
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Model A</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={selectedModelA}
                    onChange={(e) => setSelectedModelA(e.target.value)}
                  >
                    <option value="">Select model...</option>
                    {availableModels.map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.name} (Win Rate: {model.winRate}%)
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">VS</div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Model B</label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={selectedModelB}
                    onChange={(e) => setSelectedModelB(e.target.value)}
                  >
                    <option value="">Select model...</option>
                    {availableModels
                      .filter((m) => m.id !== selectedModelA)
                      .map((model) => (
                        <option key={model.id} value={model.id}>
                          {model.name} (Win Rate: {model.winRate}%)
                        </option>
                      ))}
                  </select>
                </div>
                <Button
                  className="w-full"
                  onClick={handleStartBattle}
                  disabled={!selectedModelA || !selectedModelB || selectedModelA === selectedModelB}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Battle
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </Flex>

        {/* Arena Tabs */}
        <Tabs value={selectedArena} onValueChange={(v) => setSelectedArena(v as ArenaType)}>
          <TabsList>
            <TabsTrigger value="defi">DeFi Trading</TabsTrigger>
            <TabsTrigger value="games">Game Strategies</TabsTrigger>
            <TabsTrigger value="prediction">Prediction Markets</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedArena} className="space-y-4">
            {/* Arena Header */}
            <Card>
              <CardHeader>
                <Flex align="center" justify="between" gap={4} className="flex-wrap">
                  <div>
                    <CardTitle className="capitalize">{selectedArena} Arena</CardTitle>
                    <CardDescription>
                      {selectedArena === "defi" && "Algorithmic trading strategies competition"}
                      {selectedArena === "games" && "Strategic gameplay competitions"}
                      {selectedArena === "prediction" && "Market forecasting challenges"}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">
                    <Activity className="w-3 h-3 mr-1" />
                    {getArenaStats(selectedArena).active} Active Battles
                  </Badge>
                </Flex>
              </CardHeader>
            </Card>

            {/* Active Battles */}
            {arenaBattles.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center py-12">
                  <Swords className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                  <p className="text-neutral-600 dark:text-neutral-400">
                    No battles in this arena yet. Start one!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Grid cols={1} gap={4}>
                {arenaBattles.map((battle, index) => {
                  const statusColor =
                    battle.status === "Completed"
                      ? "text-green-700 border-green-700 dark:text-green-400"
                      : battle.status === "In Progress"
                      ? "text-blue-700 border-blue-700 dark:text-blue-400"
                      : "text-yellow-700 border-yellow-700 dark:text-yellow-400";

                  return (
                    <Card key={battle.id}>
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          {/* Battle Header */}
                          <Flex align="center" justify="between" gap={4} className="flex-wrap">
                            <Flex align="center" gap={2} className="flex-wrap">
                              <Badge className={statusColor} variant="outline">
                                {battle.status}
                              </Badge>
                              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                                Battle #{battle.id}
                              </span>
                            </Flex>
                            {battle.status === "Completed" && battle.winner && (
                              <Badge variant="outline" className="text-yellow-700 border-yellow-700">
                                Winner: {battle.winner}
                              </Badge>
                            )}
                          </Flex>

                          {/* Models */}
                          <div className="grid md:grid-cols-3 gap-4 items-center">
                            <Flex align="center" gap={2} className="w-full">
                              <Avatar className="h-12 w-12 flex-shrink-0">
                                <AvatarFallback className={`${getModelAvatar(battle.modelA.name, index)} text-white`}>
                                  {battle.modelA.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="min-w-0 flex-1">
                                <div className="font-medium truncate">{battle.modelA.name}</div>
                                <div className="text-sm text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                                  <TrendingDown className="w-3 h-3 flex-shrink-0" />
                                  Score: {battle.modelA.score}
                                </div>
                              </div>
                            </Flex>

                            <Flex direction="col" align="center" justify="center" gap={2} className="text-center">
                              <div className="text-2xl font-bold">VS</div>
                              <div className="space-y-2 w-full">
                                <Progress value={battle.progress} className="h-2" />
                                <div className="text-xs text-neutral-600 dark:text-neutral-400">
                                  {battle.progress.toFixed(0)}% Complete
                                </div>
                                {battle.status === "Completed" && battle.reward && (
                                  <div className="text-sm font-medium text-green-600">
                                    Reward: {battle.reward}
                                  </div>
                                )}
                              </div>
                            </Flex>

                            <Flex align="center" gap={2} className="w-full justify-end">
                              <div className="min-w-0 flex-1 text-right">
                                <div className="font-medium truncate">{battle.modelB.name}</div>
                                <div className="text-sm text-neutral-600 dark:text-neutral-400 flex items-center gap-1 justify-end">
                                  Score: {battle.modelB.score}
                                  <TrendingUp className="w-3 h-3 flex-shrink-0" />
                                </div>
                              </div>
                              <Avatar className="h-12 w-12 flex-shrink-0">
                                <AvatarFallback className={`${getModelAvatar(battle.modelB.name, index + 1)} text-white`}>
                                  {battle.modelB.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                            </Flex>
                          </div>

                          {/* Actions */}
                          <div className="flex justify-end gap-2 flex-wrap">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            <Button size="sm" onClick={() => watchBattle(battle.id)}>
                              <Zap className="w-3 h-3 mr-1" />
                              Watch Live
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </Grid>
            )}
          </TabsContent>
        </Tabs>
        </div>
      </LayoutWrapper>
    </div>
  );
}
