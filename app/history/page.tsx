"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/lib/store";
import { LayoutWrapper, Grid, Flex } from "@/components/layout-wrapper";
import { Search, Calendar, Filter, Trophy, TrendingUp, Eye } from "lucide-react";

export default function History() {
  const { battles } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBattle, setSelectedBattle] = useState<string | null>(null);

  const completedBattles = battles
    .filter((b) => b.status === "Completed")
    .sort((a, b) => b.startTime - a.startTime);

  const filteredBattles = searchQuery
    ? completedBattles.filter(
        (battle) =>
          battle.modelA.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          battle.modelB.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          battle.arena.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : completedBattles;

  const totalBattles = completedBattles.length;
  const victories = completedBattles.filter((b) => b.winner && b.winner !== "Draw").length;
  const winRate = totalBattles > 0 ? ((victories / totalBattles) * 100).toFixed(1) : "0";
  const totalEarned = completedBattles
    .reduce((sum, b) => sum + (parseFloat(b.reward || "0") || 0), 0)
    .toFixed(1);

  const getArenaColor = (arena: string) => {
    switch (arena) {
      case "defi":
        return "bg-blue-500/10 text-blue-700 dark:text-blue-400";
      case "games":
        return "bg-purple-500/10 text-purple-700 dark:text-purple-400";
      case "prediction":
        return "bg-green-500/10 text-green-700 dark:text-green-400";
      default:
        return "bg-neutral-500/10 text-neutral-700 dark:text-neutral-400";
    }
  };

  const getAvatarColor = (name: string, index: number) => {
    const colors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-orange-500", "bg-pink-500"];
    return colors[index % colors.length];
  };

  const formatDate = (timestamp: number) => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    } else {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
    }
  };

  const formatDuration = (duration: number) => {
    const minutes = Math.floor(duration / 60000);
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="w-full py-8">
      <LayoutWrapper>
        <div className="flex flex-col gap-8">
          {/* Header */}
          <Flex align="center" justify="between" gap={4} className="flex-wrap">
            <div>
              <h1 className="text-3xl font-bold mb-2">Battle History</h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                View past battles and results
              </p>
            </div>
            <Flex align="center" gap={2}>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Date Range
              </Button>
            </Flex>
          </Flex>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search battles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

          {/* Stats Cards */}
          <Grid cols={4} gap={4}>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-1">
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Battles</div>
                  <div className="text-2xl font-bold">{totalBattles}</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-1">
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Victories</div>
                  <div className="text-2xl font-bold text-green-600">{victories}</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-1">
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Win Rate</div>
                  <div className="text-2xl font-bold">{winRate}%</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-1">
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Earned</div>
                  <div className="text-2xl font-bold text-green-600">{totalEarned} SUI</div>
                </div>
              </CardContent>
            </Card>
          </Grid>

        {/* Battle List */}
        <div className="space-y-4">
          {filteredBattles.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <Trophy className="w-12 h-12 mx-auto mb-4 text-neutral-400" />
                <p className="text-neutral-600 dark:text-neutral-400">
                  {searchQuery ? "No battles found matching your search" : "No battle history yet"}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredBattles.map((battle, index) => (
              <Card key={battle.id}>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className={getArenaColor(battle.arena)}>{battle.arena}</Badge>
                        <span className="text-sm text-neutral-600 dark:text-neutral-400">
                          {formatDate(battle.startTime)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className="text-green-700 border-green-700 dark:text-green-400 dark:border-green-400"
                        >
                          {battle.status}
                        </Badge>
                        {battle.winner && battle.winner !== "Draw" && (
                          <Trophy className="w-4 h-4 text-yellow-500" />
                        )}
                      </div>
                    </div>

                    {/* Models */}
                    <div className="grid md:grid-cols-3 gap-4 items-center">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className={`${getAvatarColor(battle.modelA.name, index)} text-white`}>
                            {battle.modelA.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{battle.modelA.name}</div>
                          <div className="text-sm text-neutral-600 dark:text-neutral-400">
                            Score: {battle.modelA.score}
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-2xl font-bold">VS</div>
                        <div className="text-xs text-neutral-600 dark:text-neutral-400">
                          Duration: {formatDuration(battle.duration)}
                        </div>
                        {battle.reward && battle.reward !== "0 SUI" && (
                          <div className="text-sm font-medium text-green-600 mt-1">
                            Reward: {battle.reward}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3 justify-end">
                        <div className="text-right">
                          <div className="font-medium">{battle.modelB.name}</div>
                          <div className="text-sm text-neutral-600 dark:text-neutral-400">
                            Score: {battle.modelB.score}
                          </div>
                        </div>
                        <Avatar>
                          <AvatarFallback className={`${getAvatarColor(battle.modelB.name, index + 1)} text-white`}>
                            {battle.modelB.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    </div>

                    {/* Winner */}
                    {battle.winner && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Winner:</span>
                        <span className="font-medium text-green-600 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {battle.winner}
                        </span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedBattle(battle.id)}>
                        <Eye className="w-3 h-3 mr-1" />
                        View Replay
                      </Button>
                      <Button variant="ghost" size="sm">Export Data</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

          {/* Load More */}
          {filteredBattles.length > 0 && (
            <div className="text-center">
              <Button variant="outline">Load More Battles</Button>
            </div>
          )}
        </div>
      </LayoutWrapper>

      {/* Battle Replay Dialog */}
      <Dialog open={!!selectedBattle} onOpenChange={() => setSelectedBattle(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Battle Replay</DialogTitle>
            <DialogDescription>
              Detailed battle analysis and replay data
            </DialogDescription>
          </DialogHeader>
          {selectedBattle && (
            <div className="space-y-4 pt-4">
              {(() => {
                const battle = battles.find((b) => b.id === selectedBattle);
                if (!battle) return null;

                return (
                  <>
                    <div className="text-center">
                      <div className="text-2xl font-bold mb-2">{battle.modelA.name} vs {battle.modelB.name}</div>
                      <Badge className={getArenaColor(battle.arena)}>{battle.arena}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-neutral-600 dark:text-neutral-400">Winner</div>
                        <div className="font-medium">{battle.winner || "TBD"}</div>
                      </div>
                      <div>
                        <div className="text-neutral-600 dark:text-neutral-400">Duration</div>
                        <div className="font-medium">{formatDuration(battle.duration)}</div>
                      </div>
                      <div>
                        <div className="text-neutral-600 dark:text-neutral-400">Final Score A</div>
                        <div className="font-medium">{battle.modelA.score}</div>
                      </div>
                      <div>
                        <div className="text-neutral-600 dark:text-neutral-400">Final Score B</div>
                        <div className="font-medium">{battle.modelB.score}</div>
                      </div>
                    </div>
                    {battle.reward && battle.reward !== "0 SUI" && (
                      <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">Reward Earned</div>
                        <div className="text-2xl font-bold text-green-600">{battle.reward}</div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
