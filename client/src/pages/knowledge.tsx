import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { vectorStores } from "@/lib/mockData";
import { Database, FileText, HardDrive, RefreshCw, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function Knowledge() {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold font-mono tracking-tight text-foreground">VECTOR_STORES</h1>
            <p className="text-muted-foreground mt-2 font-mono text-sm">Manage embeddings and grounding data</p>
          </div>
          <Button className="font-mono gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" /> NEW STORE
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
           {vectorStores.map((store) => (
             <Card key={store.id} className="glass-panel border-white/10 group hover:border-primary/50 transition-all">
               <CardHeader className="flex flex-row items-start justify-between pb-2">
                 <div className="h-10 w-10 rounded bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:text-primary transition-colors">
                   <Database className="h-5 w-5" />
                 </div>
                 <Badge variant="outline" className={store.status === 'active' ? "border-green-500/30 text-green-500" : "border-yellow-500/30 text-yellow-500"}>
                   {store.status}
                 </Badge>
               </CardHeader>
               <CardContent className="space-y-4">
                 <div>
                   <h3 className="font-bold text-lg font-mono">{store.name}</h3>
                   <p className="text-xs text-muted-foreground font-mono">{store.id}</p>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 py-2">
                   <div>
                     <div className="text-[10px] text-muted-foreground uppercase font-mono">Documents</div>
                     <div className="text-xl font-bold font-mono">{store.documents.toLocaleString()}</div>
                   </div>
                   <div>
                     <div className="text-[10px] text-muted-foreground uppercase font-mono">Size</div>
                     <div className="text-xl font-bold font-mono">{store.size}</div>
                   </div>
                 </div>

                 <div className="flex items-center gap-2 text-xs text-muted-foreground border-t border-white/5 pt-4">
                   <ClockIcon />
                   <span>Updated {store.lastUpdated}</span>
                 </div>
               </CardContent>
             </Card>
           ))}
        </div>

        <Card className="glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Similarity Search Test</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex gap-4">
               <div className="flex-1 relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                 <Input className="pl-9 bg-background/50 border-white/10 font-mono" placeholder="Query vector store..." />
               </div>
               <Button variant="secondary" className="font-mono">SEARCH</Button>
             </div>
             
             <div className="mt-6 space-y-3">
               <div className="p-4 bg-white/5 rounded border border-white/5 hover:border-primary/30 transition-colors cursor-pointer">
                 <div className="flex justify-between items-start mb-2">
                   <div className="font-mono text-xs text-primary">0.89 similarity</div>
                   <Badge variant="outline" className="text-[10px] border-white/10">doc_829.md</Badge>
                 </div>
                 <p className="text-sm text-muted-foreground line-clamp-2">
                   ...policy regarding data retention states that all PII must be encrypted at rest and rotated every 90 days according to GDPR compliance...
                 </p>
               </div>
               <div className="p-4 bg-white/5 rounded border border-white/5 hover:border-primary/30 transition-colors cursor-pointer">
                 <div className="flex justify-between items-start mb-2">
                   <div className="font-mono text-xs text-primary">0.76 similarity</div>
                   <Badge variant="outline" className="text-[10px] border-white/10">ticket_442.txt</Badge>
                 </div>
                 <p className="text-sm text-muted-foreground line-clamp-2">
                   ...user requested deletion of their account data. Process initiated via the admin console on 2024-02-15...
                 </p>
               </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
