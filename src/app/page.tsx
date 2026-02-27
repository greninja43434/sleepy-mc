"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Users, Zap, Pickaxe, Coins, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const { toast } = useToast();
  const serverIp = "sleepymc.zyvior.com";

  const copyIp = () => {
    navigator.clipboard.writeText(serverIp);
    toast({
      title: "IP Copied!",
      description: "Paste it in your Minecraft client to join.",
    });
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const economyImage = PlaceHolderImages.find(i => i.id === 'economy-card');

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-40">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent text-white py-1 px-4 text-sm animate-bounce">
            SERVER IS ONLINE 🟢
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg tracking-tight">
            WELCOME TO <span className="text-accent">SLEEPY MC</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-medium drop-shadow-md">
            The Ultimate Economy Survival Experience. Grind, Trade, and Become the Richest.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div 
              onClick={copyIp}
              className="group cursor-pointer flex items-center gap-4 bg-white p-2 pl-6 rounded-full shadow-2xl border-2 border-accent transition-all hover:scale-105 active:scale-95"
            >
              <span className="text-primary font-bold text-lg md:text-xl tracking-wide">{serverIp}</span>
              <div className="bg-accent p-3 rounded-full text-white">
                <Copy className="w-5 h-5" />
              </div>
            </div>
            <Button variant="outline" size="lg" className="rounded-full text-white border-white hover:bg-white/10 px-8 h-14 text-lg" asChild>
              <a href="https://discord.gg/U6SQPBFNUd" target="_blank">Join Discord</a>
            </Button>
          </div>
          
          <p className="mt-8 text-white/70 font-medium">
            Version: <span className="text-white">1.12+</span> | Gamemode: <span className="text-white">Economy SMP</span>
          </p>
        </div>
      </section>

      {/* Stats/Quick Features */}
      <section className="bg-secondary py-20 border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg bg-white/80 dark:bg-black/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Coins className="w-8 h-8" />
                </div>
                <CardTitle>Player Economy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Earn balance by grinding and trading. Build your empire, set up shops, and dominate the market.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg bg-white/80 dark:bg-black/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-xl text-accent">
                  <Pickaxe className="w-8 h-8" />
                </div>
                <CardTitle>Special Spawners</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Utilize custom spawners and loot systems to build high-efficiency farms and gather rare resources.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-white/80 dark:bg-black/80 backdrop-blur">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Zap className="w-8 h-8" />
                </div>
                <CardTitle>24/7 Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Experience lag-free gameplay with our optimized hardware and dedicated network infrastructure.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Features Detail */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Why Play on Sleepy MC?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer a unique survival experience with deep economic mechanics and a friendly community.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-muted">
              {economyImage ? (
                <Image 
                  src={economyImage.imageUrl} 
                  alt="Minecraft Economy"
                  fill
                  className="object-cover"
                  data-ai-hint="minecraft economy"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground italic">
                  Image Loading...
                </div>
              )}
            </div>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Build Shops & Trade</h3>
                  <p className="text-muted-foreground">Every player has the chance to become a tycoon. Create your own shops and trade with others to increase your wealth.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Ranks: Grind or Buy</h3>
                  <p className="text-muted-foreground">We believe in fairness. All ranks can be earned through gameplay or purchased to support the server.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Friendly Community</h3>
                  <p className="text-muted-foreground">Join a community of builders, devs, and grinders. Our staff is always active and ready to help.</p>
                </div>
              </div>
              <Button size="lg" className="mt-4 bg-primary px-8" asChild>
                <a href="/info">View All Rules & Features</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 italic">DON’T SLEEP ON SLEEPY MC — GET RICH OR STAY BROKE 💸</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 border-white/20 text-white flex-1 hover:bg-white/20 transition-all cursor-pointer" onClick={copyIp}>
              <CardHeader>
                <Globe className="w-12 h-12 mx-auto mb-4 text-accent" />
                <CardTitle>Join the Server</CardTitle>
                <p className="text-white/70 text-sm">Copy IP and join today</p>
              </CardHeader>
              <CardContent className="font-mono text-xl">{serverIp}</CardContent>
            </Card>
            
            <Card className="bg-white/10 border-white/20 text-white flex-1 hover:bg-white/20 transition-all cursor-pointer" asChild>
              <a href="https://discord.gg/U6SQPBFNUd" target="_blank">
                <CardHeader>
                  <Users className="w-12 h-12 mx-auto mb-4 text-white" />
                  <CardTitle>Join Discord</CardTitle>
                  <p className="text-white/70 text-sm">Join our 24/7 community hub</p>
                </CardHeader>
                <CardContent className="text-xl">discord.gg/U6SQPBFNUd</CardContent>
              </a>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}