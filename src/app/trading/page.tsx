"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, ArrowRightLeft, User, Calendar, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface TradePost {
  id: string;
  title: string;
  offering: string;
  requesting: string;
  author: string;
  date: string;
}

export default function TradingCenter() {
  const [posts, setPosts] = useState<TradePost[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  // Form states
  const [title, setTitle] = useState("");
  const [offering, setOffering] = useState("");
  const [requesting, setRequesting] = useState("");
  const [author, setAuthor] = useState("Guest Player");

  useEffect(() => {
    const savedPosts = localStorage.getItem("sleepymc_trades");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Mock initial data
      const initialPosts: TradePost[] = [
        {
          id: "1",
          title: "Selling Diamond Ore",
          offering: "32x Diamond Ore",
          requesting: "15,000 Shards",
          author: "SleepyKing",
          date: new Date().toLocaleDateString()
        },
        {
          id: "2",
          title: "Netherite Scrap Wanted",
          offering: "Stacks of Iron and Gold",
          requesting: "Netherite Scraps (any amount)",
          author: "DreamWalker",
          date: new Date().toLocaleDateString()
        }
      ];
      setPosts(initialPosts);
      localStorage.setItem("sleepymc_trades", JSON.stringify(initialPosts));
    }
  }, []);

  const savePosts = (newPosts: TradePost[]) => {
    setPosts(newPosts);
    localStorage.setItem("sleepymc_trades", JSON.stringify(newPosts));
  };

  const handleAddPost = () => {
    if (!title || !offering || !requesting) {
      toast({
        title: "Missing fields",
        description: "Please fill out all fields before posting.",
        variant: "destructive",
      });
      return;
    }

    const newPost: TradePost = {
      id: Date.now().toString(),
      title,
      offering,
      requesting,
      author: author || "Guest Player",
      date: new Date().toLocaleDateString()
    };

    const updatedPosts = [newPost, ...posts];
    savePosts(updatedPosts);
    
    // Reset form
    setTitle("");
    setOffering("");
    setRequesting("");
    setIsDialogOpen(false);

    toast({
      title: "Post Created!",
      description: "Your trade offer is now visible in the center.",
    });
  };

  const deletePost = (id: string) => {
    const updatedPosts = posts.filter(p => p.id !== id);
    savePosts(updatedPosts);
    toast({
      title: "Post Removed",
      description: "Trade offer has been deleted.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-16 relative min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-primary mb-4">Trading Center</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          The hub for all Sleepy MC players to barter, trade, and build wealth. 
          Post what you have and find what you need.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-3xl opacity-50">
          <ArrowRightLeft className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold">No active trades</h2>
          <p>Click the + button to start the market!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 border-t-4 border-t-accent shadow-md flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="mb-2 text-accent border-accent/30">Active Trade</Badge>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive h-8 w-8"
                    onClick={() => deletePost(post.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <User className="w-3 h-3" /> {post.author} • <Calendar className="w-3 h-3" /> {post.date}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-1">
                <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <p className="text-xs font-bold uppercase text-primary/60 mb-1">Offering</p>
                  <p className="font-medium text-foreground">{post.offering}</p>
                </div>
                <div className="flex justify-center">
                  <ArrowRightLeft className="w-5 h-5 text-accent" />
                </div>
                <div className="p-3 bg-accent/5 rounded-lg border border-accent/10">
                  <p className="text-xs font-bold uppercase text-accent/60 mb-1">Requesting</p>
                  <p className="font-medium text-foreground">{post.requesting}</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
                  Message Player
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Floating Action Button */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button 
            className="fixed bottom-8 right-8 w-16 h-16 rounded-full shadow-2xl bg-accent hover:bg-accent/90 hover:scale-110 transition-transform z-50"
            size="icon"
          >
            <Plus className="w-8 h-8 text-white" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create Trading Post</DialogTitle>
            <DialogDescription>
              List your items and what you're looking for. Other players will see this in the center.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="author">Your In-Game Name</Label>
              <Input 
                id="author" 
                value={author} 
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="SleepyPlayer"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="title">Trade Heading</Label>
              <Input 
                id="title" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Selling Maxed Sword"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="offering">What do you have?</Label>
              <Textarea 
                id="offering" 
                value={offering} 
                onChange={(e) => setOffering(e.target.value)}
                placeholder="e.g., Sharpness VI Netherite Sword"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="requesting">What do you want for it?</Label>
              <Textarea 
                id="requesting" 
                value={requesting} 
                onChange={(e) => setRequesting(e.target.value)}
                placeholder="e.g., 50,000 Shards or 5 Beacons"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleAddPost} className="bg-accent hover:bg-accent/90 w-full">Post Offer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
