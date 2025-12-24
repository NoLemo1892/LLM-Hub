import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { models, complianceRules } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Play, RotateCcw, Shield, Eye, Code, FileJson, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function Playground() {
  const [input, setInput] = useState("Explain the concept of quantum entanglement to a 5 year old.");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState(models[0].id);

  const handleRun = () => {
    setLoading(true);
    // Mock response
    setTimeout(() => {
      setOutput(`Quantum entanglement is like having two magic dice. 

Imagine you have two dice that are "best friends" (entangled). Even if you take one die to the moon and leave the other one on Earth, they still "feel" each other.

If you roll the die on the moon and it shows a 6, the die on Earth will instantly know and might show a 1 (depending on how they are connected). It happens faster than you can blink, faster than light!

Scientists call this "spooky action at a distance" because it's so weird! But it's real and helps us build super powerful computers.`);
      setLoading(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="h-[calc(100vh-100px)] flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-mono tracking-tight text-foreground">PLAYGROUND</h1>
            <p className="text-muted-foreground mt-2 font-mono text-sm">Test and validate model chains</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="font-mono gap-2">
              <RotateCcw className="h-4 w-4" /> RESET
            </Button>
            <Button onClick={handleRun} disabled={loading} className="font-mono gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              {loading ? "PROCESSING..." : <><Play className="h-4 w-4" /> RUN REQUEST</>}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
          {/* Settings Column */}
          <div className="col-span-3 space-y-4 overflow-y-auto pr-2">
            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Model Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs font-mono">MODEL</Label>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger className="bg-background/50 border-white/10 font-mono text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {models.map(m => (
                        <SelectItem key={m.id} value={m.id} className="font-mono">
                          {m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-xs font-mono">TEMPERATURE</Label>
                  <div className="flex items-center justify-between bg-background/50 p-2 rounded border border-white/10">
                    <span className="font-mono text-xs">0.7</span>
                    <input type="range" className="w-2/3 accent-primary" min="0" max="1" step="0.1" defaultValue="0.7" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-mono">MAX TOKENS</Label>
                  <div className="bg-background/50 p-2 rounded border border-white/10 font-mono text-sm">
                    2048
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Guardrails</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {complianceRules.map(rule => (
                  <div key={rule.id} className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-xs font-mono flex items-center gap-2">
                        {rule.name}
                        {rule.level === 'critical' && <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>}
                      </Label>
                    </div>
                    <Switch checked={rule.active} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Input/Output Column */}
          <div className="col-span-9 flex flex-col gap-4 min-h-0">
            <Card className="flex-1 glass-panel border-white/5 flex flex-col min-h-0">
              <CardHeader className="py-3 border-b border-white/5 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-mono uppercase text-muted-foreground flex items-center gap-2">
                  <Terminal className="h-4 w-4" /> Input
                </CardTitle>
                <div className="flex gap-2">
                   <Badge variant="outline" className="font-mono text-[10px] border-white/10">TEXT</Badge>
                   <Badge variant="outline" className="font-mono text-[10px] border-white/10 text-muted-foreground">JSON</Badge>
                </div>
              </CardHeader>
              <div className="flex-1 p-0">
                <Textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full h-full resize-none bg-transparent border-0 focus-visible:ring-0 p-4 font-mono text-sm leading-relaxed" 
                  placeholder="Enter your prompt here..."
                />
              </div>
            </Card>

            <Card className="flex-1 glass-panel border-white/5 flex flex-col min-h-0 relative overflow-hidden">
               {loading && (
                 <div className="absolute inset-0 bg-background/50 backdrop-blur-sm z-10 flex items-center justify-center">
                   <div className="font-mono text-primary animate-pulse">GENERATING RESPONSE...</div>
                 </div>
               )}
              <CardHeader className="py-3 border-b border-white/5 flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-mono uppercase text-muted-foreground flex items-center gap-2">
                  <Code className="h-4 w-4" /> Output
                </CardTitle>
                <div className="flex gap-2 items-center">
                   <span className="text-[10px] font-mono text-muted-foreground mr-2">142ms • 86 tokens</span>
                   <Badge variant="outline" className="font-mono text-[10px] border-primary/30 text-primary bg-primary/5">RAW</Badge>
                </div>
              </CardHeader>
              <div className="flex-1 p-4 font-mono text-sm leading-relaxed overflow-y-auto whitespace-pre-wrap text-green-500/90">
                {output || <span className="text-muted-foreground/30 italic">// Response will appear here...</span>}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
