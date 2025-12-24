
import { Activity, Shield, Database, Terminal, Cpu, Settings, Lock, FileText, BarChart3, Layers, Search } from "lucide-react";

export const models = [
  { id: "gpt-4-turbo", name: "GPT-4 Turbo", provider: "OpenAI", context: "128k", latency: "240ms" },
  { id: "claude-3-opus", name: "Claude 3 Opus", provider: "Anthropic", context: "200k", latency: "650ms" },
  { id: "llama-3-70b", name: "Llama 3 70B", provider: "Meta", context: "8k", latency: "120ms" },
  { id: "mistral-large", name: "Mistral Large", provider: "Mistral", context: "32k", latency: "180ms" },
];

export const recentLogs = [
  { id: "req_8x92", timestamp: "10:42:05", model: "gpt-4-turbo", type: "chat.completion", status: 200, latency: 450, tokens: 1240, pii: false },
  { id: "req_8x93", timestamp: "10:42:12", model: "claude-3-opus", type: "chat.completion", status: 200, latency: 1200, tokens: 4050, pii: true },
  { id: "req_8x94", timestamp: "10:42:15", model: "llama-3-70b", type: "embedding", status: 200, latency: 80, tokens: 150, pii: false },
  { id: "req_8x95", timestamp: "10:42:18", model: "gpt-4-turbo", type: "chat.completion", status: 429, latency: 50, tokens: 0, pii: false },
  { id: "req_8x96", timestamp: "10:42:22", model: "mistral-large", type: "chat.completion", status: 200, latency: 210, tokens: 600, pii: false },
];

export const vectorStores = [
  { id: "vs_docs", name: "Documentation", documents: 1450, size: "2.4GB", lastUpdated: "2m ago", status: "active" },
  { id: "vs_tickets", name: "Support Tickets", documents: 8900, size: "12GB", lastUpdated: "1h ago", status: "indexing" },
  { id: "vs_code", name: "Codebase", documents: 45000, size: "850MB", lastUpdated: "5h ago", status: "active" },
];

export const complianceRules = [
  { id: "rule_pii", name: "PII Redaction", description: "Detect and redact emails, phone numbers, SSNs", active: true, level: "high" },
  { id: "rule_tox", name: "Toxicity Filter", description: "Block harmful or offensive content", active: true, level: "critical" },
  { id: "rule_jail", name: "Jailbreak Detection", description: "Prevent prompt injection attacks", active: true, level: "critical" },
  { id: "rule_reg", name: "GDPR Compliance", description: "Ensure data residency and deletion rights", active: false, level: "medium" },
];

export const chartData = [
  { time: "10:00", requests: 120, latency: 240, errors: 2 },
  { time: "10:05", requests: 145, latency: 260, errors: 1 },
  { time: "10:10", requests: 130, latency: 220, errors: 0 },
  { time: "10:15", requests: 180, latency: 350, errors: 5 },
  { time: "10:20", requests: 160, latency: 310, errors: 2 },
  { time: "10:25", requests: 210, latency: 450, errors: 8 },
  { time: "10:30", requests: 190, latency: 280, errors: 3 },
  { time: "10:35", requests: 150, latency: 250, errors: 1 },
  { time: "10:40", requests: 170, latency: 270, errors: 0 },
];
