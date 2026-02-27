
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Users, Zap, Pickaxe, Coins, Globe, Moon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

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
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-70">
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
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter uppercase italic">
            SLEEPY <span className="text-accent">Zzz</span> MC
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-10 max-w-2xl mx-auto font-bold drop-shadow-xl tracking-wide">
            THE ULTIMATE ECONOMY SURVIVAL EMPIRE. <br/>
            <span className="text-accent">GRIND. TRADE. DOMINATE.</span>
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
            <Button variant="outline" size="lg" className="rounded-full text-white border-white hover:bg-white/10 px-8 h-14 text-lg font-bold" asChild>
              <a href="https://discord.gg/U6SQPBFNUd" target="_blank">JOIN DISCORD</a>
            </Button>
          </div>
          
          <p className="mt-12 text-white/80 font-black drop-shadow-md flex items-center justify-center gap-3">
            <Moon className="w-5 h-5 text-accent" /> VERSION 1.12+ | ALL GAMEMODES INCLUDED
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
            <h2 className="text-4xl font-bold text-primary mb-4 italic uppercase">Why Play on Sleepy Zzz MC?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
              We offer a unique survival experience with deep economic mechanics and a friendly community.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-muted border-4 border-accent">
              {economyImage && (
                <Image 
                  src={economyImage.imageUrl} 
                  alt="Minecraft Economy"
                  fill
                  className="object-cover"
                  data-ai-hint="minecraft economy"
                />
              )}
            </div>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">1</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">Build Shops & Trade</h3>
                  <p className="text-muted-foreground">Every player has the chance to become a tycoon. Create your own shops and trade with others to increase your wealth.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">2</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">Ranks: Grind or Buy</h3>
                  <p className="text-muted-foreground">We believe in fairness. All ranks can be earned through gameplay or purchased to support the server.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">3</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">Active Community</h3>
                  <p className="text-muted-foreground">Join a community of builders, devs, and grinders. Our staff is always active and ready to help.</p>
                </div>
              </div>
              <Button size="lg" className="mt-4 bg-primary px-8 font-bold h-14 rounded-full" asChild>
                <Link href="/info">VIEW SERVER RULES</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="bg-primary text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-8 italic uppercase tracking-tighter">DON’T SLEEP ON SLEEPY MC — GET RICH OR STAY BROKE 💸</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto mt-12">
            <Card className="bg-white/10 border-white/20 text-white flex-1 hover:bg-white/20 transition-all cursor-pointer group" onClick={copyIp} asChild>
              <div className="p-8">
                <Globe className="w-16 h-16 mx-auto mb-6 text-accent group-hover:scale-110 transition-transform" />
                <CardTitle className="mb-2">SERVER IP</CardTitle>
                <p className="text-white/70 text-sm mb-4">Click to copy address</p>
                <div className="font-mono text-2xl font-black text-accent">{serverIp}</div>
              </div>
            </Card>
            
            <Card className="bg-white/10 border-white/20 text-white flex-1 hover:bg-white/20 transition-all cursor-pointer group" asChild>
              <a href="https://discord.gg/U6SQPBFNUd" target="_blank" className="p-8">
                <Users className="w-16 h-16 mx-auto mb-6 text-white group-hover:scale-110 transition-transform" />
                <CardTitle className="mb-2">DISCORD HUB</CardTitle>
                <p className="text-white/70 text-sm mb-4">Join our 24/7 community</p>
                <div className="text-2xl font-black">JOIN COMMUNITY</div>
              </a>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
