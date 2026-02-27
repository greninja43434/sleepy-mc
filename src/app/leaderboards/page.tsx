"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Coins, Sword, Castle, Cloud, Heart } from "lucide-react";

export default function Leaderboards() {
  const mockWealth = [
    { rank: 1, name: "SleepyKing", value: "12,500,000" },
    { rank: 2, name: "DreamWalker", value: "9,200,450" },
    { rank: 3, name: "NightmareDev", value: "7,800,000" },
    { rank: 4, name: "LullabyPro", value: "6,450,120" },
    { rank: 5, name: "InsomniaGrinder", value: "5,100,000" },
  ];

  const mockHearts = [
    { rank: 1, name: "VampireLord", value: "40" },
    { rank: 2, name: "BloodHunter", value: "35" },
    { rank: 3, name: "SoulEater", value: "32" },
    { rank: 4, name: "HeartStealer", value: "28" },
    { rank: 5, name: "MidnightReaper", value: "25" },
  ];

  const mockKills = [
    { rank: 1, name: "WarriorX", value: "1,240" },
    { rank: 2, name: "SlayerPro", value: "980" },
    { rank: 3, name: "CombatKing", value: "850" },
    { rank: 4, name: "Gladiator", value: "720" },
    { rank: 5, name: "BladeMaster", value: "610" },
  ];

  const mockSkyblock = [
    { rank: 1, name: "SkyGod", value: "5,000" },
    { rank: 2, name: "CloudWalker", value: "4,200" },
    { rank: 3, name: "AeroTycoon", value: "3,800" },
    { rank: 4, name: "IsleBuilder", value: "3,100" },
    { rank: 5, name: "WindRider", value: "2,900" },
  ];

  const renderLeaderboard = (title: string, icon: React.ReactNode, unit: string, players: any[]) => (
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
            {players.map((player) => (
              <TableRow key={player.rank} className={player.rank === 1 ? "bg-accent/5 font-bold" : ""}>
                <TableCell>
                  {player.rank === 1 ? <Badge className="bg-accent text-white">#1</Badge> : `#${player.rank}`}
                </TableCell>
                <TableCell>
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
            <Heart className="w-4 h-4" /> Lifesteal
          </TabsTrigger>
          <TabsTrigger value="survival" className="py-3 gap-2">
            <Sword className="w-4 h-4" /> Survival
          </TabsTrigger>
          <TabsTrigger value="skyblock" className="py-3 gap-2">
            <Cloud className="w-4 h-4" /> Skyblock
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="global">
          {renderLeaderboard("Global Wealth", <Coins className="w-5 h-5 text-primary" />, "Balance", mockWealth)}
        </TabsContent>
        <TabsContent value="lifesteal">
          {renderLeaderboard("Top Heart Holders", <Heart className="w-5 h-5 text-primary" />, "Hearts", mockHearts)}
        </TabsContent>
        <TabsContent value="survival">
          {renderLeaderboard("Survival Killers", <Sword className="w-5 h-5 text-primary" />, "Kills", mockKills)}
        </TabsContent>
        <TabsContent value="skyblock">
          {renderLeaderboard("Skyblock Sky-Kings", <Cloud className="w-5 h-5 text-primary" />, "Level", mockSkyblock)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
