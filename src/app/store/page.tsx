
"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { Award, Pickaxe, Coins, Cloud, Shield, Bed, ShoppingCart, Zap, Star, Trash2, ExternalLink, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

interface StoreItem {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  features: string[];
  highlight: boolean;
}

interface CartItem extends StoreItem {
  cartId: string;
}

export default function StorePage() {
  const { toast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("sleepy_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("sleepy_cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (item: StoreItem) => {
    const newItem: CartItem = {
      ...item,
      cartId: Math.random().toString(36).substr(2, 9),
    };
    setCart((prev) => [...prev, newItem]);
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your shopping cart.`,
    });
    // Open the cart automatically when an item is added to show feedback
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.numericPrice, 0).toFixed(2);
  };

  const storeCategories = [
    {
      id: "ranks",
      name: "Ranks",
      icon: <Award className="w-4 h-4" />,
      items: [
        { id: "vip", name: "VIP Rank", price: "$3.99", numericPrice: 3.99, features: ["Green Name Tag", "/fly in lobbies", "1.5x Multiplier"], highlight: false },
        { id: "epic", name: "Epic Rank", price: "$8.99", numericPrice: 8.99, features: ["Cyan Name Tag", "All VIP Perks", "2x Multiplier", "Weekly Crate Key"], highlight: true },
        { id: "legend", name: "Legend Rank", price: "$14.99", numericPrice: 14.99, features: ["Blue Name Tag", "All Epic Perks", "3x Multiplier", "Monthly Lootbox"], highlight: false },
        { id: "sleeper", name: "Sleeper Rank", price: "$20.00", numericPrice: 20.00, features: ["Gold Name Tag", "All Legend Perks", "5x Multiplier", "Custom Join Message"], highlight: false },
        { id: "sleeper-plus", name: "Sleeper+ Subscription", price: "$4.00/mo", numericPrice: 4.00, features: ["Dark Blue Tag", "Daily Rewards", "Infinite Multiplier", "Priority Queue"], highlight: true },
      ]
    },
    {
      id: "survival",
      name: "Survival",
      icon: <Pickaxe className="w-4 h-4" />,
      items: [
        { id: "elytra", name: "Elytra", price: "$7.00", numericPrice: 7.00, features: ["Fastest travel", "Unbreaking III", "Mending included"], highlight: false },
        { id: "netherite-ingot", name: "Netherite Ingot", price: "$12.00", numericPrice: 12.00, features: ["Upgrade your gear", "Fire resistant", "Maximum durability"], highlight: false },
        { id: "mystery-box", name: "Mystery Box", price: "$20.00", numericPrice: 20.00, features: ["Random Rare Loot", "Tradable in-game", "Exclusive Cosmetics"], highlight: true },
      ]
    },
    {
      id: "economy",
      name: "Economy",
      icon: <Coins className="w-4 h-4" />,
      items: [
        { id: "crate-common", name: "Common Crate Key", price: "$2.00", numericPrice: 2.00, features: ["Basic supplies", "Easy starting gear", "Small shard boost"], highlight: false },
        { id: "crate-gold", name: "Gold Crate Key", price: "$4.00", numericPrice: 4.00, features: ["Advanced resources", "Golden tools", "Medium shard boost"], highlight: false },
        { id: "crate-amethyst", name: "Amethyst Crate Key", price: "$8.00", numericPrice: 8.00, features: ["Rare materials", "Enchanted books", "Large shard boost"], highlight: false },
        { id: "crate-crimson", name: "Crimson Crate Key", price: "$12.99", numericPrice: 12.99, features: ["Epic weapons", "Netherite scraps", "Huge shard boost"], highlight: false },
        { id: "crate-prime", name: "Prime Crate Key", price: "$16.99", numericPrice: 16.99, features: ["Legendary Loot", "Custom Spawners", "Max Shard Boost"], highlight: true },
      ]
    },
    {
      id: "skyblock",
      name: "Skyblock",
      icon: <Cloud className="w-4 h-4" />,
      items: [
        { id: "island-fly", name: "Island Fly Bypass", price: "$14.99", numericPrice: 14.99, features: ["Fly on your island", "Permanent access"], highlight: false },
        { id: "minion-slot", name: "Minion Expansion", price: "$7.99", numericPrice: 7.99, features: ["+1 Max Minion Slot", "Permanent"], highlight: true },
        { id: "cobble-gen", name: "Custom Cobble Gen", price: "$9.99", numericPrice: 9.99, features: ["Ore generation boost", "Better drops"], highlight: false },
      ]
    },
    {
      id: "faction",
      name: "Faction",
      icon: <Shield className="w-4 h-4" />,
      items: [
        { id: "power-boost", name: "Power Boost (Perm)", price: "$19.99", numericPrice: 19.99, features: ["Permanent Power limit +20", "Unraidable"], highlight: true },
        { id: "faction-shield", name: "Faction Shield (24h)", price: "$5.99", numericPrice: 5.99, features: ["Immune to TNT", "Protect base"], highlight: false },
        { id: "base-kit", name: "Obsidian Base Kit", price: "$12.99", numericPrice: 12.99, features: ["512x Obsidian", "Anti-explosion"], highlight: false },
      ]
    },
    {
      id: "bedwars",
      name: "Bedwars",
      icon: <Bed className="w-4 h-4" />,
      items: [
        { id: "lightning-kill", name: "Lightning Kill Effect", price: "$4.99", numericPrice: 4.99, features: ["Strike foes down", "Custom animation"], highlight: false },
        { id: "dragon-bed", name: "Dragon Bed Skin", price: "$9.99", numericPrice: 9.99, features: ["Epic dragon statue", "Animated skin"], highlight: true },
        { id: "victory-dance", name: "Victory Dance: Fire", price: "$7.99", numericPrice: 7.99, features: ["Firework finale", "All modes"], highlight: false },
      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 relative">
      {/* Cart Hover Trigger Area - Sticky right side */}
      <div 
        className="fixed right-0 top-0 bottom-0 w-8 z-40 group cursor-pointer"
        onMouseEnter={() => setIsCartOpen(true)}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground p-3 rounded-l-2xl shadow-2xl transition-transform group-hover:-translate-x-2 border-l-2 border-accent">
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cart.length > 0 && (
              <Badge className="absolute -top-3 -right-3 bg-accent text-white h-5 w-5 flex items-center justify-center p-0 text-[10px] font-bold ring-2 ring-primary">
                {cart.length}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-accent/10 rounded-full text-accent mb-6">
          <ShoppingCart className="w-12 h-12" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">Sleepy MC Store</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          Unlock exclusive ranks, survival perks, and crate keys. All purchases directly support the Sleepy MC community!
        </p>
      </div>

      <Tabs defaultValue="ranks" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 mb-12 h-auto p-1 gap-1 bg-secondary/50 border">
          {storeCategories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id} className="py-4 flex flex-col gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <span className="shrink-0">{cat.icon}</span>
              <span className="text-xs font-bold uppercase tracking-wider">{cat.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {storeCategories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item) => (
                <Card key={item.id} className={`relative flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${item.highlight ? 'border-accent shadow-accent/10 bg-accent/[0.02]' : 'border-primary/10'}`}>
                  {item.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <Badge className="bg-accent text-white px-4 py-1 gap-1 font-bold">
                        <Star className="w-3 h-3 fill-white" /> POPULAR
                      </Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center text-xl">
                      {item.name}
                      <span className="text-accent font-extrabold">{item.price}</span>
                    </CardTitle>
                    <CardDescription className="text-sm">Official Sleepy MC {category.name} Perk</CardDescription>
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
                      onClick={() => handleAddToCart(item)}
                      className={`w-full h-12 text-lg font-bold gap-2 transition-transform active:scale-95 ${item.highlight ? 'bg-accent hover:bg-accent/90' : 'bg-primary hover:bg-primary/90'}`}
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

      {/* Cart Drawer (Sheet) */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="w-full sm:max-w-md flex flex-col border-l-4 border-l-primary shadow-2xl">
          <SheetHeader className="pb-6 border-b">
            <SheetTitle className="flex items-center gap-3 text-2xl text-primary font-bold">
              <ShoppingCart className="w-7 h-7" />
              Your Cart
            </SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-hidden mt-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-40 space-y-6">
                <ShoppingCart className="w-24 h-24 stroke-1" />
                <div className="text-center">
                  <p className="text-2xl font-bold">Your cart is empty</p>
                  <p className="text-sm">Explore the store and add some perks!</p>
                </div>
              </div>
            ) : (
              <ScrollArea className="h-full pr-4">
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div key={item.cartId} className="flex justify-between items-center group p-4 bg-secondary/30 rounded-xl border border-transparent hover:border-primary/20 transition-all">
                      <div className="space-y-1">
                        <h4 className="font-bold text-primary text-lg">{item.name}</h4>
                        <p className="text-sm font-semibold text-accent">{item.price}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() => removeFromCart(item.cartId)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </div>

          <div className="pt-8 border-t space-y-6">
            <div className="flex justify-between items-center text-2xl font-black px-2">
              <span>Total:</span>
              <span className="text-accent">${calculateTotal()}</span>
            </div>
            
            <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-800 flex gap-3">
              <Zap className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
              <div className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed italic">
                <strong>Important:</strong> Please include your <strong>Minecraft Username</strong> in the CashApp "For" or "Note" section so we can deliver your items instantly!
              </div>
            </div>

            <Button 
              className="w-full h-16 text-2xl font-black bg-accent hover:bg-accent/90 shadow-xl shadow-accent/20 gap-3 group"
              disabled={cart.length === 0}
              asChild
            >
              <a href="https://cash.app/$RohithMenikonda" target="_blank">
                <CreditCard className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Checkout via CashApp
                <ExternalLink className="w-5 h-5 opacity-50" />
              </a>
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full h-12 text-muted-foreground border-dashed"
              onClick={() => setIsCartOpen(false)}
            >
              Continue Shopping
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <div className="mt-24 p-10 bg-secondary/30 rounded-[2.5rem] border border-dashed border-primary/30 text-center shadow-inner">
        <h3 className="text-3xl font-bold text-primary mb-3 italic">Need a Custom Package?</h3>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Looking for bulk orders or specialized items not listed here? Our staff team is ready to help you create a custom bundle.
        </p>
        <Button variant="default" className="bg-primary hover:bg-primary/90 px-10 h-14 text-lg font-bold rounded-full" asChild>
          <a href="https://discord.gg/U6SQPBFNUd" target="_blank">Open a Discord Ticket</a>
        </Button>
      </div>
    </div>
  );
}
