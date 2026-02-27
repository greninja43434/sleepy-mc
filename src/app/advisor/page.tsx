
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { BrainCircuit, Loader2, TrendingUp, CheckCircle2, Lightbulb, AlertCircle } from "lucide-react";
import { economyStrategyAdvisor, EconomyStrategyAdvisorOutput } from "@/ai/flows/economy-strategy-advisor-flow";

export default function EconomyAdvisor() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EconomyStrategyAdvisorOutput | null>(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await economyStrategyAdvisor({ playerSituation: input });
      setResult(res);
    } catch (error) {
      console.error("AI Advisor Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-primary/10 rounded-full text-primary mb-6">
          <BrainCircuit className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-bold text-primary mb-4">AI Economy Advisor</h1>
        <p className="text-muted-foreground text-lg">
          Describe your current resources, items, and goals to get a personalized strategy for dominating the Sleepy MC economy.
        </p>
      </div>

      <div className="grid gap-8">
        <Card className="shadow-xl border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle>Describe your situation</CardTitle>
            <CardDescription>
              E.g., "I have 3 iron spawners, 50,000 shards, and I want to start a shop. What should I sell first?"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell our AI about your current setup..."
              className="min-h-[150px] text-lg p-4"
            />
          </CardContent>
          <CardFooter>
            <Button 
              onClick={handleSubmit} 
              disabled={loading || !input.trim()} 
              className="w-full h-12 text-lg gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <TrendingUp className="w-5 h-5" />}
              Generate Strategy
            </Button>
          </CardFooter>
        </Card>

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-accent/20 bg-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent">
                  <TrendingUp className="w-6 h-6" />
                  Strategy Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">{result.strategySummary}</p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <CheckCircle2 className="w-5 h-5" />
                    Actionable Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.actionableSteps.map((step, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <span className="shrink-0 text-primary font-bold">{i + 1}.</span>
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-600">
                    <Lightbulb className="w-5 h-5" />
                    General Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.generalTips.map((tip, i) => (
                      <li key={i} className="flex gap-2 items-start italic">
                        <span className="shrink-0 text-amber-500">•</span>
                        <span className="text-muted-foreground">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center p-4">
              <AlertCircle className="w-4 h-4" />
              {result.disclaimer}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
