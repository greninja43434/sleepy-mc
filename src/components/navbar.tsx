
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, Gamepad2, Trophy, Info, BrainCircuit, Store, Settings, ArrowLeftRight, User as UserIcon, Moon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkUser = () => {
      const saved = localStorage.getItem("sleepy_user");
      setUser(saved ? JSON.parse(saved) : null);
    };
    checkUser();
    window.addEventListener("storage", checkUser);
    const interval = setInterval(checkUser, 1000);
    return () => {
      window.removeEventListener("storage", checkUser);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { name: "Overview", href: "/", icon: <Gamepad2 className="w-4 h-4" /> },
    { name: "Leaderboards", href: "/leaderboards", icon: <Trophy className="w-4 h-4" /> },
    { name: "Info Hub", href: "/info", icon: <Info className="w-4 h-4" /> },
    { name: "Trading Center", href: "/trading", icon: <ArrowLeftRight className="w-4 h-4" /> },
    { name: "Economy Advisor", href: "/advisor", icon: <BrainCircuit className="w-4 h-4" /> },
    { name: "Settings", href: "/settings", icon: <Settings className="w-4 h-4" /> },
  ];

  const tebexStoreUrl = "https://sleepy-smp.tebex.io/";

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity">
            <span className="p-1.5 bg-primary text-primary-foreground rounded-lg flex items-center gap-1">
              💤 <Moon className="w-4 h-4" />
            </span>
            <span className="tracking-tight">Sleepy <span className="text-accent">Zzz</span> MC</span>
          </Link>
          <div className="hidden md:flex ml-8 gap-1">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild className="gap-2">
                <Link href={link.href}>
                  {link.icon}
                  {link.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" asChild className="gap-2 text-primary font-semibold">
              <Link href="/login">
                <UserIcon className="w-4 h-4" />
                {user ? user.username : "Login"}
              </Link>
            </Button>
            <Button variant="default" className="gap-2 bg-accent hover:bg-accent/90" asChild>
              <a href={tebexStoreUrl} target="_blank" rel="noopener noreferrer">
                <Store className="w-4 h-4" />
                Store
              </a>
            </Button>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-lg font-medium hover:text-primary transition-colors"
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-border my-4" />
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2 text-lg font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  <UserIcon className="w-5 h-5" />
                  {user ? user.username : "Account Login"}
                </Link>
                <Button className="w-full justify-start gap-3 bg-accent hover:bg-accent/90 mt-4" asChild>
                  <a href={tebexStoreUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                    <Store className="w-4 h-4" /> Store
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
