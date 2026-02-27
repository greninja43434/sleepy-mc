"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Coins, Sword, Castle, Cloud } from "lucide-react";

export default function Leaderboards() {
  const mockPlayers = [
    { rank: 1, name: "SleepyKing", value: "12,500,000", suffix: "Shards" },
    { rank: 2, name: "DreamWalker", value: "9,200,450", suffix: "Shards" },
    { rank: 3, name: "NightmareDev", value: "7,800,000", suffix: "Shards" },
    { rank: 4, name: "LullabyPro", value: "6,450,120", suffix: "Shards" },
    { rank: 5, name: "InsomniaGrinder", value: "5,100,000", suffix: "Shards" },
  ];

  const renderLeaderboard = (title: string, icon: React.ReactNode, unit: string) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            {icon}
            {title}
          </CardTitle>
          <CardDescription>Top performers across the server network.</CardDescription>
        </div>
        <Trophy className="w-8 h-8 text-accent" />
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Rank</TableHead>
              <TableHead>Player Name</TableHead>
              <TableHead className="text-right">{unit}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPlayers.map((player) => (
              <TableRow key={player.rank} className={player.rank === 1 ? "bg-accent/5 font-bold" : ""}>
                <TableCell>
                  {player.rank === 1 ? <Badge className="bg-accent text-white">#1</Badge> : `#${player.rank}`}
                </TableCell>
                <TableCell className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center text-xs font-mono">
                    {player.name.substring(0, 2)}
                  </div>
                  {player.name}
                </TableCell>
                <TableCell className="text-right text-primary font-bold">
                  {player.value}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-primary mb-4">Server Leaderboards</h1>
        <p className="text-muted-foreground">See who is dominating the SleepySMP empire across all gamemodes.</p>
      </div>

      <Tabs defaultValue="global" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 h-auto p-1 gap-1">
          <TabsTrigger value="global" className="py-3 gap-2">
            <Coins className="w-4 h-4" /> Global Wealth
          </TabsTrigger>
          <TabsTrigger value="lifesteal" className="py-3 gap-2">
            <Sword className="w-4 h-4" /> Lifesteal
          </TabsTrigger>
          <TabsTrigger value="survival" className="py-3 gap-2">
            <Castle className="w-4 h-4" /> Survival
          </TabsTrigger>
          <TabsTrigger value="skyblock" className="py-3 gap-2">
            <Cloud className="w-4 h-4" /> Skyblock
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="global">
          {renderLeaderboard("Wealthiest Players", <Coins className="w-5 h-5 text-primary" />, "Shards")}
        </TabsContent>
        <TabsContent value="lifesteal">
          {renderLeaderboard("Lifesteal Champions", <Sword className="w-5 h-5 text-primary" />, "Kills")}
        </TabsContent>
        <TabsContent value="survival">
          {renderLeaderboard("Survival Elites", <Castle className="w-5 h-5 text-primary" />, "Time Played")}
        </TabsContent>
        <TabsContent value="skyblock">
          {renderLeaderboard("Skyblock Sky-Kings", <Cloud className="w-5 h-5 text-primary" />, "Island Level")}
        </TabsContent>
      </Tabs>
    </div>
  );
}