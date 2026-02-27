"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Pickaxe, Coins, Cloud, Shield, Bed, ShoppingCart, Zap, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function StorePage() {
  const { toast } = useToast();

  const handleAddToCart = (itemName: string) => {
    toast({
      title: "Added to Cart",
      description: `${itemName} has been added to your shopping cart.`,
    });
  };

  const storeCategories = [
    {
      id: "ranks",
      name: "Ranks",
      icon: <Award className="w-4 h-4" />,
      items: [
        { id: "vip", name: "VIP Rank", price: "$3.99", features: ["Green Name Tag", "/fly in lobbies", "1.5x Multiplier"], highlight: false },
        { id: "epic", name: "Epic Rank", price: "$8.99", features: ["Cyan Name Tag", "All VIP Perks", "2x Multiplier", "Weekly Crate Key"], highlight: true },
        { id: "legend", name: "Legend Rank", price: "$14.99", features: ["Blue Name Tag", "All Epic Perks", "3x Multiplier", "Monthly Lootbox"], highlight: false },
        { id: "sleeper", name: "Sleeper Rank", price: "$20.00", features: ["Gold Name Tag", "All Legend Perks", "5x Multiplier", "Custom Join Message"], highlight: false },
        { id: "sleeper-plus", name: "Sleeper+ Subscription", price: "$4.00/mo", features: ["Dark Blue Tag", "Daily Rewards", "Infinite Multiplier", "Priority Queue"], highlight: true },
      ]
    },
    {
      id: "survival",
      name: "Survival",
      icon: <Pickaxe className="w-4 h-4" />,
      items: [
        { id: "elytra", name: "Elytra", price: "$7.00", features: ["Fastest travel", "Unbreaking III", "Mending included"], highlight: false },
        { id: "netherite-ingot", name: "Netherite Ingot", price: "$12.00", features: ["Upgrade your gear", "Fire resistant", "Maximum durability"], highlight: false },
        { id: "mystery-box", name: "Mystery Box", price: "$20.00", features: ["Random Rare Loot", "Tradable in-game", "Exclusive Cosmetics"], highlight: true },
      ]
    },
    {
      id: "economy",
      name: "Economy",
      icon: <Coins className="w-4 h-4" />,
      items: [
        { id: "crate-common", name: "Common Crate Key", price: "$2.00", features: ["Basic supplies", "Easy starting gear", "Small shard boost"], highlight: false },
        { id: "crate-gold", name: "Gold Crate Key", price: "$4.00", features: ["Advanced resources", "Golden tools", "Medium shard boost"], highlight: false },
        { id: "crate-amethyst", name: "Amethyst Crate Key", price: "$8.00", features: ["Rare materials", "Enchanted books", "Large shard boost"], highlight: false },
        { id: "crate-crimson", name: "Crimson Crate Key", price: "$12.99", features: ["Epic weapons", "Netherite scraps", "Huge shard boost"], highlight: false },
        { id: "crate-prime", name: "Prime Crate Key", price: "$16.99", features: ["Legendary Loot", "Custom Spawners", "Max Shard Boost"], highlight: true },
      ]
    },
    {
      id: "skyblock",
      name: "Skyblock",
      icon: <Cloud className="w-4 h-4" />,
      items: [
        { id: "island-fly", name: "Island Fly Bypass", price: "$14.99", features: ["Fly on your island", "Permanent access"], highlight: false },
        { id: "minion-slot", name: "Minion Expansion", price: "$7.99", features: ["+1 Max Minion Slot", "Permanent"], highlight: true },
        { id: "cobble-gen", name: "Custom Cobble Gen", price: "$9.99", features: ["Ore generation boost", "Better drops"], highlight: false },
      ]
    },
    {
      id: "faction",
      name: "Faction",
      icon: <Shield className="w-4 h-4" />,
      items: [
        { id: "power-boost", name: "Power Boost (Perm)", price: "$19.99", features: ["Permanent Power limit +20", "Unraidable"], highlight: true },
        { id: "faction-shield", name: "Faction Shield (24h)", price: "$5.99", features: ["Immune to TNT", "Protect base"], highlight: false },
        { id: "base-kit", name: "Obsidian Base Kit", price: "$12.99", features: ["512x Obsidian", "Anti-explosion"], highlight: false },
      ]
    },
    {
      id: "bedwars",
      name: "Bedwars",
      icon: <Bed className="w-4 h-4" />,
      items: [
        { id: "lightning-kill", name: "Lightning Kill Effect", price: "$4.99", features: ["Strike foes down", "Custom animation"], highlight: false },
        { id: "dragon-bed", name: "Dragon Bed Skin", price: "$9.99", features: ["Epic dragon statue", "Animated skin"], highlight: true },
        { id: "victory-dance", name: "Victory Dance: Fire", price: "$7.99", features: ["Firework finale", "All modes"], highlight: false },
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <div className="inline-block p-3 bg-accent/10 rounded-full text-accent mb-6">
          <ShoppingCart className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Sleepy MC Store</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Support the server and unlock exclusive perks, ranks, and in-game boosts. 
          Thank you for being part of our community!
        </p>
      </div>

      <Tabs defaultValue="ranks" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 mb-12 h-auto p-1 gap-1">
          {storeCategories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id} className="py-4 flex flex-col gap-2">
              {cat.icon}
              <span className="text-xs font-bold uppercase tracking-wider">{cat.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {storeCategories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item) => (
                <Card key={item.id} className={`relative flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${item.highlight ? 'border-accent shadow-accent/10 bg-accent/[0.02]' : ''}`}>
                  {item.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <Badge className="bg-accent text-white px-4 py-1 gap-1">
                        <Star className="w-3 h-3 fill-white" /> POPULAR
                      </Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center text-xl">
                      {item.name}
                      <span className="text-accent font-bold">{item.price}</span>
                    </CardTitle>
                    <CardDescription>Official Sleepy MC {category.name} Perk</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {item.features.map((feature, i) => (
                        <li key={i} className="flex gap-2 items-start text-sm text-muted-foreground">
                          <Zap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      onClick={() => handleAddToCart(item.name)}
                      className={`w-full h-11 text-lg font-bold gap-2 ${item.highlight ? 'bg-accent hover:bg-accent/90' : 'bg-primary hover:bg-primary/90'}`}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div className="mt-24 p-8 bg-secondary/30 rounded-3xl border border-dashed border-primary/20 text-center">
        <h3 className="text-2xl font-bold text-primary mb-2">Need a custom package?</h3>
        <p className="text-muted-foreground mb-6">Join our Discord and contact our staff team for bulk orders or custom rank inquiries.</p>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 h-12" asChild>
          <a href="https://discord.gg/U6SQPBFNUd" target="_blank">Open Discord Ticket</a>
        </Button>
      </div>
    </div>
  );
}
