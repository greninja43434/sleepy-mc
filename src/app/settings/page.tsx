
"use client";

import { useTheme } from "next-themes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Moon, Sun, Monitor, Palette } from "lucide-react";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-primary mb-2">Settings</h1>
        <p className="text-muted-foreground">Customize your viewing experience on the Sleepy MC portal.</p>
      </div>

      <div className="space-y-6">
        <Card className="border-t-4 border-t-primary shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-2 text-primary mb-1">
              <Palette className="w-5 h-5" />
              <CardTitle>Appearance</CardTitle>
            </div>
            <CardDescription>
              Toggle between light and dark modes. Dark mode uses a black background for maximum focus.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border">
              <div className="flex items-center gap-3">
                {theme === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                <div className="space-y-0.5">
                  <Label htmlFor="dark-mode" className="text-base font-semibold">Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">Enjoy a darker interface</p>
                </div>
              </div>
              <Switch
                id="dark-mode"
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                className="w-full flex-col h-20 gap-2"
                onClick={() => setTheme('light')}
              >
                <Sun className="w-4 h-4" />
                <span className="text-xs">Light</span>
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                className="w-full flex-col h-20 gap-2"
                onClick={() => setTheme('dark')}
              >
                <Moon className="w-4 h-4" />
                <span className="text-xs">Dark</span>
              </Button>
              <Button
                variant={theme === 'system' ? 'default' : 'outline'}
                className="w-full flex-col h-20 gap-2"
                onClick={() => setTheme('system')}
              >
                <Monitor className="w-4 h-4" />
                <span className="text-xs">System</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Minimal Button internal usage for the settings page to avoid import bloat
function Button({ children, className, variant, onClick }: any) {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
  const variantClasses = variant === 'default' 
    ? "bg-primary text-primary-foreground hover:bg-primary/90" 
    : "border border-input bg-background hover:bg-accent hover:text-accent-foreground";
  
  return (
    <button onClick={onClick} className={`${baseClasses} ${variantClasses} ${className}`}>
      {children}
    </button>
  );
}
