import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Box, CheckCircle2, Database, Filter, Lock, ShieldAlert, Sparkles } from "lucide-react";

export default function Pipelines() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-mono tracking-tight text-foreground">PIPELINE_BUILDER</h1>
          <p className="text-muted-foreground mt-2 font-mono text-sm">Visual orchestration of LLM chains</p>
        </div>

        <div className="relative h-[600px] border border-white/10 rounded-lg bg-black/20 overflow-hidden grid-bg">
          <div className="absolute inset-0 flex items-center justify-center">
            
            {/* Visual Pipeline Flow */}
            <div className="flex items-center gap-4">
              
              {/* INPUT NODE */}
              <div className="relative group">
                <Card className="w-48 bg-card border-white/10 hover:border-primary/50 transition-all cursor-pointer shadow-lg hover:shadow-primary/20">
                  <CardContent className="p-4 flex flex-col items-center gap-3">
                    <div className="h-10 w-10 rounded bg-muted flex items-center justify-center">
                      <Box className="text-muted-foreground" />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm font-bold text-foreground">Client Input</div>
                      <div className="text-[10px] text-muted-foreground mt-1">REST / WebSocket</div>
                    </div>
                  </CardContent>
                </Card>
                <div className="absolute top-1/2 -right-6 w-6 h-px bg-white/20"></div>
                <ArrowRight className="absolute top-1/2 -right-8 w-4 h-4 text-muted-foreground -translate-y-1/2" />
              </div>

              {/* GUARDRAILS NODE */}
              <div className="relative group">
                <Card className="w-48 bg-card border-white/10 hover:border-red-500/50 transition-all cursor-pointer shadow-lg hover:shadow-red-500/20">
                   <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-900/80 text-red-200 text-[10px] px-2 py-0.5 rounded border border-red-500/30 font-mono">
                     BLOCKING
                   </div>
                  <CardContent className="p-4 flex flex-col items-center gap-3">
                    <div className="h-10 w-10 rounded bg-red-950/30 border border-red-500/20 flex items-center justify-center">
                      <ShieldAlert className="text-red-500" />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm font-bold text-foreground">Guardrails</div>
                      <div className="text-[10px] text-muted-foreground mt-1">PII • Toxicity • Injection</div>
                    </div>
                  </CardContent>
                </Card>
                <div className="absolute top-1/2 -right-6 w-6 h-px bg-white/20"></div>
                 <ArrowRight className="absolute top-1/2 -right-8 w-4 h-4 text-muted-foreground -translate-y-1/2" />
              </div>

              {/* RAG NODE */}
              <div className="relative group">
                <Card className="w-48 bg-card border-white/10 hover:border-blue-500/50 transition-all cursor-pointer shadow-lg hover:shadow-blue-500/20">
                  <CardContent className="p-4 flex flex-col items-center gap-3">
                    <div className="h-10 w-10 rounded bg-blue-950/30 border border-blue-500/20 flex items-center justify-center">
                      <Database className="text-blue-500" />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm font-bold text-foreground">Context Retrieval</div>
                      <div className="text-[10px] text-muted-foreground mt-1">Vector Store: Docs</div>
                    </div>
                  </CardContent>
                </Card>
                <div className="absolute top-1/2 -right-6 w-6 h-px bg-white/20"></div>
                 <ArrowRight className="absolute top-1/2 -right-8 w-4 h-4 text-muted-foreground -translate-y-1/2" />
              </div>

              {/* LLM NODE */}
              <div className="relative group">
                <Card className="w-48 bg-card border-primary/30 hover:border-primary transition-all cursor-pointer shadow-lg hover:shadow-primary/40 scale-105">
                  <CardContent className="p-4 flex flex-col items-center gap-3">
                    <div className="h-10 w-10 rounded bg-primary/10 border border-primary/30 flex items-center justify-center">
                      <Sparkles className="text-primary" />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm font-bold text-primary">GPT-4 Turbo</div>
                      <div className="text-[10px] text-muted-foreground mt-1">Temperature: 0.7</div>
                    </div>
                  </CardContent>
                </Card>
                <div className="absolute top-1/2 -right-6 w-6 h-px bg-white/20"></div>
                 <ArrowRight className="absolute top-1/2 -right-8 w-4 h-4 text-muted-foreground -translate-y-1/2" />
              </div>

              {/* OUTPUT NODE */}
              <div className="relative group">
                <Card className="w-48 bg-card border-white/10 hover:border-green-500/50 transition-all cursor-pointer shadow-lg hover:shadow-green-500/20">
                  <CardContent className="p-4 flex flex-col items-center gap-3">
                    <div className="h-10 w-10 rounded bg-green-950/30 border border-green-500/20 flex items-center justify-center">
                      <Filter className="text-green-500" />
                    </div>
                    <div className="text-center">
                      <div className="font-mono text-sm font-bold text-foreground">Output Filter</div>
                      <div className="text-[10px] text-muted-foreground mt-1">Regex • Format Check</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>

          <div className="absolute bottom-4 right-4 bg-card/80 backdrop-blur border border-white/10 p-4 rounded text-xs font-mono">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-3 w-3 text-green-500" />
              <span className="text-muted-foreground">Pipeline Valid</span>
            </div>
            <div className="text-muted-foreground">Est. Latency: <span className="text-foreground">~450ms</span></div>
            <div className="text-muted-foreground">Cost/1k: <span className="text-foreground">$0.03</span></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
