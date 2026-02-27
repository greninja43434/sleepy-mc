"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Mail, Lock, LogIn, UserPlus, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [user, setUser] = useState<any>(null);
  
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("sleepy_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      toast({
        title: "Passwords do not match",
        description: "Please ensure both password fields are identical.",
        variant: "destructive",
      });
      return;
    }

    if (!username || !password || (!isLogin && !email)) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const userData = { username, email: email || "user@sleepymc.zyvior.com", loggedInAt: new Date().toISOString() };
    localStorage.setItem("sleepy_user", JSON.stringify(userData));
    setUser(userData);

    toast({
      title: isLogin ? "Welcome back!" : "Account Created!",
      description: `Successfully ${isLogin ? "logged in" : "registered"} as ${username}.`,
    });
    
    router.push("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("sleepy_user");
    setUser(null);
    toast({
      title: "Logged out",
      description: "You have been signed out of Sleepy MC.",
    });
  };

  if (user) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-md">
        <Card className="border-t-4 border-t-primary shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
              <User className="w-8 h-8" />
            </div>
            <CardTitle>Welcome, {user.username}!</CardTitle>
            <CardDescription>You are currently logged into Sleepy MC.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-secondary/50 rounded-lg border text-sm space-y-2">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Session Started:</strong> {new Date(user.loggedInAt).toLocaleString()}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleLogout} variant="destructive" className="w-full gap-2">
              <LogOut className="w-4 h-4" /> Sign Out
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20 max-w-md">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary">Sleepy MC Account</h1>
        <p className="text-muted-foreground">Manage your player profile and trading activity.</p>
      </div>

      <Tabs defaultValue="login" className="w-full" onValueChange={(v) => setIsLogin(v === "login")}>
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="login" className="gap-2">
            <LogIn className="w-4 h-4" /> Login
          </TabsTrigger>
          <TabsTrigger value="register" className="gap-2">
            <UserPlus className="w-4 h-4" /> Register
          </TabsTrigger>
        </TabsList>

        <Card className="border-t-4 border-t-primary shadow-2xl">
          <form onSubmit={handleAuth}>
            <CardHeader>
              <CardTitle>{isLogin ? "Welcome Back" : "Create Account"}</CardTitle>
              <CardDescription>
                {isLogin 
                  ? "Enter your credentials to access your Sleepy MC account." 
                  : "Join the community and start trading on Sleepy MC."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="username" 
                    placeholder="In-game Name" 
                    className="pl-10"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="confirmPassword" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 gap-2">
                {isLogin ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                {isLogin ? "Sign In" : "Register Now"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </Tabs>
    </div>
  );
}
