"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutWrapper, Grid } from "@/components/layout-wrapper";
import { useStore } from "@/lib/store";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";

export default function Leaderboard() {
  const { battles, models } = useStore();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Calculate model rankings based on win rate and battles
  const modelLeaderboard = models
    .map((model) => {
      const modelBattles = battles.filter(
        (b) =>
          (b.modelA.name === model.name || b.modelB.name === model.name) &&
          b.status === "Completed"
      );
      const wins = modelBattles.filter(
        (b) =>
          (b.winner === model.name && b.winner !== "Draw") ||
          (b.winner === "Draw" ? 0 : b.winner === model.name ? 1 : 0)
      ).length;

      return {
        rank: 0, // Will be calculated after sorting
        name: model.name,
        category: model.category,
        battles: model.battles,
        wins: wins,
        winRate: model.winRate,
        score: model.battles * 10 + model.winRate * 5, // Simple scoring formula
        avatar: model.name.charAt(0),
      };
    })
    .sort((a, b) => b.score - a.score)
    .map((model, index) => ({ ...model, rank: index + 1 }));

  // Calculate user rankings
  const userStats = new Map<string, { battles: number; wins: number; earnings: number }>();
  models.forEach((model) => {
    const stats = userStats.get(model.author) || { battles: 0, wins: 0, earnings: 0 };
    stats.battles += model.battles;
    stats.wins += model.wins;
    stats.earnings += model.battles * 0.5; // Simplified earning calculation
    userStats.set(model.author, stats);
  });

  const userLeaderboard = Array.from(userStats.entries())
    .map(([address, stats], index) => ({
      rank: index + 1,
      name: address,
      models: models.filter((m) => m.author === address).length,
      totalBattles: stats.battles,
      winRate: stats.battles > 0 ? ((stats.wins / stats.battles) * 100).toFixed(0) : "0",
      earnings: `${stats.earnings.toFixed(1)} SUI`,
      avatar: String(index + 1),
    }))
    .sort((a, b) => b.totalBattles - a.totalBattles)
    .map((user, index) => ({ ...user, rank: index + 1 }));

  const totalBattles = battles.length;
  const activeModels = models.length;
  const activeUsers = userLeaderboard.length;
  const totalRewards = battles
    .filter((b) => b.reward)
    .reduce((sum, b) => sum + (parseFloat(b.reward || "0") || 0), 0)
    .toFixed(1);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-neutral-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center font-bold">#{rank}</span>;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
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

  if (!isHydrated) {
    return (
      <div className="w-full py-8">
        <LayoutWrapper>
          <div className="flex flex-col gap-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
            </div>
          </div>
        </LayoutWrapper>
      </div>
    );
  }

  return (
    <div className="w-full py-8">
      <LayoutWrapper>
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
            <p className="text-neutral-600 dark:text-neutral-400">
              Top performing models and users
            </p>
          </div>

        {/* Tabs */}
        <Tabs defaultValue="models" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="models">Models</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="models" className="space-y-4">
            <Grid cols={1} gap={4}>
              {modelLeaderboard.map((model) => (
                <Card key={model.rank} className={model.rank <= 3 ? "border-primary" : ""}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12">
                        {getRankIcon(model.rank)}
                      </div>

                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                          {model.avatar}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{model.name}</h3>
                          <Badge variant="outline" className={getCategoryColor(model.category)}>
                            {model.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                          <span>{model.battles} battles</span>
                          <span>{model.wins} wins</span>
                          <span className="text-green-600">Win Rate: {model.winRate}%</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-bold">{model.score}</div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">Score</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <Grid cols={1} gap={4}>
              {userLeaderboard.map((user) => (
                <Card key={user.rank} className={user.rank <= 3 ? "border-primary" : ""}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12">
                        {getRankIcon(user.rank)}
                      </div>

                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-500 text-white">
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{user.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                          <span>{user.models} models</span>
                          <span>{user.totalBattles} total battles</span>
                          <span className="text-green-600">Win Rate: {user.winRate}%</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-1 text-lg font-bold text-green-600">
                          <TrendingUp className="w-4 h-4" />
                          {user.earnings}
                        </div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">Earnings</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </TabsContent>
        </Tabs>

        {/* Stats */}
        <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-primary/20">
          <CardHeader>
            <CardTitle className="text-center">Current Season Stats</CardTitle>
            <CardDescription className="text-center">
              Updated in real-time as battles progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Grid cols={4} gap={4} className="text-center">
              <div>
                <div className="text-2xl font-bold mb-1">{activeModels}</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Active Models</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">{totalBattles}</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Battles</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">{activeUsers}</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Active Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">{totalRewards} SUI</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Rewards</div>
              </div>
            </Grid>
          </CardContent>
        </Card>
        </div>
      </LayoutWrapper>
    </div>
  );
}
