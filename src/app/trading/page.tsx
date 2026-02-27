"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, ArrowRightLeft, User, Calendar, Trash2, MessageCircle, Lock, Unlock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface TradePost {
  id: string;
  title: string;
  offering: string;
  requesting: string;
  author: string;
  date: string;
  isLocked: boolean;
  lockedBy?: string;
}

export default function TradingCenter() {
  const [posts, setPosts] = useState<TradePost[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();

  // Form states
  const [title, setTitle] = useState("");
  const [offering, setOffering] = useState("");
  const [requesting, setRequesting] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("sleepy_user");
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedPosts = localStorage.getItem("sleepy_trades");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      const initialPosts: TradePost[] = [
        {
          id: "1",
          title: "Selling Diamond Ore",
          offering: "32x Diamond Ore",
          requesting: "15,000 Shards",
          author: "SleepyKing",
          date: new Date().toLocaleDateString(),
          isLocked: false
        },
        {
          id: "2",
          title: "Netherite Scrap Wanted",
          offering: "Stacks of Iron and Gold",
          requesting: "Netherite Scraps (any amount)",
          author: "DreamWalker",
          date: new Date().toLocaleDateString(),
          isLocked: false
        }
      ];
      setPosts(initialPosts);
      localStorage.setItem("sleepy_trades", JSON.stringify(initialPosts));
    }
  }, []);

  const savePosts = (newPosts: TradePost[]) => {
    setPosts(newPosts);
    localStorage.setItem("sleepy_trades", JSON.stringify(newPosts));
  };

  const handleAddPost = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "You must be logged in to post trades.",
        variant: "destructive",
      });
      return;
    }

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
      author: user.username,
      date: new Date().toLocaleDateString(),
      isLocked: false
    };

    const updatedPosts = [newPost, ...posts];
    savePosts(updatedPosts);
    
    setTitle("");
    setOffering("");
    setRequesting("");
    setIsDialogOpen(false);

    toast({
      title: "Post Created!",
      description: "Your trade offer is now visible on Sleepy MC.",
    });
  };

  const deletePost = (id: string) => {
    const postToDelete = posts.find(p => p.id === id);
    if (postToDelete?.author !== user?.username) {
      toast({
        title: "Permission Denied",
        description: "You can only delete your own posts.",
        variant: "destructive",
      });
      return;
    }

    const updatedPosts = posts.filter(p => p.id !== id);
    savePosts(updatedPosts);
    toast({
      title: "Post Removed",
      description: "Trade offer has been deleted.",
    });
  };

  const toggleLockTrade = (id: string) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to interact with trades.",
        variant: "destructive",
      });
      return;
    }

    const updatedPosts = posts.map(post => {
      if (post.id === id) {
        if (post.isLocked && post.lockedBy !== user.username) {
          toast({
            title: "Trade is Busy",
            description: "Another player is currently discussing this trade.",
            variant: "destructive",
          });
          return post;
        }

        const newLockState = !post.isLocked;
        
        toast({
          title: newLockState ? "Trade Locked" : "Trade Unlocked",
          description: newLockState 
            ? `You have locked this trade. Message ${post.author} in-game to finalize!` 
            : "The trade is now open for others.",
        });

        return { 
          ...post, 
          isLocked: newLockState, 
          lockedBy: newLockState ? user.username : undefined 
        };
      }
      return post;
    });

    savePosts(updatedPosts);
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

      {!user && (
        <Card className="mb-12 border-accent/20 bg-accent/5 max-w-2xl mx-auto text-center p-6">
          <CardHeader>
            <CardTitle className="text-accent flex items-center justify-center gap-2">
              <User className="w-6 h-6" /> Ready to Trade?
            </CardTitle>
            <CardDescription>
              Login with your Sleepy MC account to post your own trades and lock offers from other players.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="bg-accent hover:bg-accent/90">
              <Link href="/login">Go to Login</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {posts.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-3xl opacity-50">
          <ArrowRightLeft className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold">No active trades</h2>
          <p>Click the + button to start the market!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.id} className={`group hover:shadow-xl transition-all duration-300 shadow-md flex flex-col ${post.isLocked ? 'border-amber-500 opacity-90' : 'border-t-4 border-t-accent'}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <Badge variant={post.isLocked ? "secondary" : "outline"} className={`mb-2 ${post.isLocked ? 'bg-amber-100 text-amber-800' : 'text-accent border-accent/30'}`}>
                    {post.isLocked ? "Trade Locked" : "Active Trade"}
                  </Badge>
                  {user?.username === post.author && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-destructive h-8 w-8"
                      onClick={() => deletePost(post.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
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

                {post.isLocked && (
                  <div className="flex items-center gap-2 p-2 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800">
                    <Lock className="w-3 h-3" /> Locked by: <strong>{post.lockedBy}</strong>
                  </div>
                )}
              </CardContent>
              <CardFooter className="gap-2">
                <Button 
                  onClick={() => toggleLockTrade(post.id)} 
                  variant={post.isLocked ? "outline" : "default"}
                  className={`flex-1 gap-2 ${!post.isLocked ? 'bg-primary hover:bg-primary/90' : ''}`}
                  disabled={post.isLocked && post.lockedBy !== user?.username}
                >
                  {post.isLocked && post.lockedBy === user?.username ? (
                    <><Unlock className="w-4 h-4" /> Unlock Trade</>
                  ) : post.isLocked ? (
                    <><Lock className="w-4 h-4" /> Locked</>
                  ) : (
                    <><MessageCircle className="w-4 h-4" /> Message & Lock</>
                  )}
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
            onClick={() => {
              if (!user) {
                toast({
                  title: "Login Required",
                  description: "Please login to post a trade.",
                  variant: "destructive"
                });
                return;
              }
            }}
          >
            <Plus className="w-8 h-8 text-white" />
          </Button>
        </DialogTrigger>
        {user && (
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create Trading Post</DialogTitle>
              <DialogDescription>
                List your items and what you're looking for. Other players will see this in the center.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Your In-Game Name</Label>
                <div className="p-2 bg-secondary/50 rounded-md border text-sm font-medium">
                  {user.username}
                </div>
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
        )}
      </Dialog>
    </div>
  );
}
