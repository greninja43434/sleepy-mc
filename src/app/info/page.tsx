"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert, BookOpen, Info, MessageSquare } from "lucide-react";

export default function InfoHub() {
  const rules = [
    {
      q: "No Hacking or Cheating",
      a: "The use of hacked clients, X-ray texture packs, or any third-party software that provides an unfair advantage is strictly prohibited. We want a fair experience for everyone."
    },
    {
      q: "Respect the Community",
      a: "Be kind and respectful to all players and staff members. Harassment, hate speech, and toxicity will not be tolerated."
    },
    {
      q: "No Advertising",
      a: "Do not promote other servers, websites, or services in our chat or Discord. Keep the focus on SleepySMP!"
    },
    {
      q: "No Griefing in Protected Areas",
      a: "While survival involves some conflict, griefing spawns, shops, or designated protected player builds is against the rules."
    }
  ];

  const tutorials = [
    {
      q: "How to earn Shards?",
      a: "Shards are the primary currency. You can earn them by mining blocks, killing mobs, completing daily quests, or selling items to the server shop (/shop) and other players."
    },
    {
      q: "How to claim land?",
      a: "Protect your base using our land claiming system. Use a golden shovel to select corners of your claim. Check /tutorial in-game for a visual guide."
    },
    {
      q: "How to use Custom Spawners?",
      a: "Custom spawners can be upgraded using Shards. Right-click a spawner to see the upgrade menu. You can increase spawn speed, quantity, and drop quality!"
    },
    {
      q: "What is the Lifesteal mechanic?",
      a: "In the Lifesteal world, killing a player grants you one of their hearts. If you lose all your hearts, you'll be temporarily banned until a teammate revives you or a timer expires."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-primary mb-4">Information Hub</h1>
        <p className="text-muted-foreground">Everything you need to know about playing on SleepySMP.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Rules Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-destructive/10 rounded-lg text-destructive">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Server Rules</h2>
          </div>
          <Card>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {rules.map((rule, idx) => (
                  <AccordionItem key={idx} value={`rule-${idx}`}>
                    <AccordionTrigger className="text-left font-semibold">{rule.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {rule.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
          
          <Card className="bg-secondary/30 border-dashed">
            <CardContent className="pt-6 flex gap-4 items-start">
              <Info className="w-6 h-6 text-primary shrink-0" />
              <div className="text-sm">
                <p className="font-bold mb-1">Found a bug?</p>
                <p className="text-muted-foreground">Please report it immediately on our Discord server. Helping us find bugs keeps the economy stable!</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tutorials Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <BookOpen className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Gameplay Tutorials</h2>
          </div>
          <Card>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {tutorials.map((tutorial, idx) => (
                  <AccordionItem key={idx} value={`tutorial-${idx}`}>
                    <AccordionTrigger className="text-left font-semibold">{tutorial.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {tutorial.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card className="bg-accent/10 border-accent/20">
            <CardContent className="pt-6 flex gap-4 items-start">
              <MessageSquare className="w-6 h-6 text-accent shrink-0" />
              <div className="text-sm">
                <p className="font-bold mb-1 text-accent">Need Help?</p>
                <p className="text-muted-foreground">Our active staff members are available 24/7 on Discord to answer any specific gameplay questions.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}