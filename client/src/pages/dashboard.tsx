import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { chartData, models, recentLogs } from "@/lib/mockData";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, AlertTriangle, CheckCircle, Clock, Cpu, Server, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-mono tracking-tight text-foreground">SYSTEM_OVERVIEW</h1>
          <p className="text-muted-foreground mt-2 font-mono text-sm">Real-time telemetry and orchestration status</p>
        </div>

        {/* Status Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="glass-panel tech-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono text-muted-foreground">TOTAL REQUESTS</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">24,592</div>
              <p className="text-xs text-muted-foreground mt-1 text-green-500 flex items-center gap-1">
                +12% from last hour
              </p>
            </CardContent>
          </Card>
          <Card className="glass-panel tech-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono text-muted-foreground">AVG LATENCY</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">245ms</div>
              <p className="text-xs text-muted-foreground mt-1 text-yellow-500">
                +15ms spike detected
              </p>
            </CardContent>
          </Card>
          <Card className="glass-panel tech-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono text-muted-foreground">ACTIVE MODELS</CardTitle>
              <Cpu className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">8</div>
              <p className="text-xs text-muted-foreground mt-1">
                All systems nominal
              </p>
            </CardContent>
          </Card>
          <Card className="glass-panel tech-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono text-muted-foreground">THREATS BLOCKED</CardTitle>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">142</div>
              <p className="text-xs text-muted-foreground mt-1 text-green-500">
                99.9% compliance rate
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-7">
          {/* Main Chart */}
          <Card className="col-span-4 glass-panel border-white/5">
            <CardHeader>
              <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Traffic & Latency</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(186, 100%, 50%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(186, 100%, 50%)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(280, 100%, 70%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(280, 100%, 70%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(222 47% 11%)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}
                      itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
                    />
                    <Area type="monotone" dataKey="requests" stroke="hsl(186, 100%, 50%)" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" />
                    <Area type="monotone" dataKey="latency" stroke="hsl(280, 100%, 70%)" strokeWidth={2} fillOpacity={1} fill="url(#colorLatency)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Model Health */}
          <Card className="col-span-3 glass-panel border-white/5">
            <CardHeader>
              <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Model Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {models.map((model) => (
                  <div key={model.id} className="flex items-center justify-between p-2 rounded hover:bg-white/5 transition-colors border border-transparent hover:border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                      <div>
                        <div className="font-medium font-mono text-sm">{model.name}</div>
                        <div className="text-xs text-muted-foreground">{model.provider}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono text-primary">{model.latency}</div>
                      <div className="text-[10px] text-muted-foreground">{model.context} ctx</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Logs Table */}
        <Card className="glass-panel border-white/5">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Recent Telemetry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-white/5 font-mono">
                  <tr>
                    <th className="px-4 py-3">Request ID</th>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Model</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Latency</th>
                    <th className="px-4 py-3">PII</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {recentLogs.map((log) => (
                    <tr key={log.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-primary">{log.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{log.timestamp}</td>
                      <td className="px-4 py-3">{log.model}</td>
                      <td className="px-4 py-3 text-muted-foreground">{log.type}</td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={log.status === 200 ? "border-green-500/50 text-green-500 bg-green-500/10" : "border-red-500/50 text-red-500 bg-red-500/10"}>
                          {log.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">{log.latency}ms</td>
                      <td className="px-4 py-3">
                        {log.pii ? (
                          <span className="text-red-400 flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> DETECTED</span>
                        ) : (
                          <span className="text-muted-foreground opacity-30">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
