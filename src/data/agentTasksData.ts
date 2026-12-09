export interface AgentTask {
  id: string;
  agentId: string;
  agentName: string;
  taskTitle: string;
  timestamp: string;
  durationMs: number;
  status: "completed" | "running" | "failed" | "blocked";
  outcomeMessage: string;
  payloadSnippet: string;
  tokensUsed: number;
  category: "Scraping" | "Outreach" | "Decompilation" | "CRM Sync" | "Intelligence" | "Orchestrator" | "Judge";
}

export const INITIAL_TASKS: AgentTask[] = [
  {
    id: "TSK-8091",
    agentId: "AGT-LEAD-01",
    agentName: "Lead Researcher",
    taskTitle: "Harvest Series-B fintech prospects via Ego-Lite browser",
    timestamp: "14:24:08",
    durationMs: 840,
    status: "completed",
    outcomeMessage: "Successfully extracted 48 validated accounts with verified CTO emails.",
    payloadSnippet: "egoLite.browse('https://crunchbase.com/fintech').extract({ query: 'Series B, >$20M ARR' })",
    tokensUsed: 1240,
    category: "Scraping"
  },
  {
    id: "TSK-8092",
    agentId: "AGT-OUTREACH-02",
    agentName: "Recursive Outreach Agent",
    taskTitle: "Personalize and dispatch step-1 email sequence for Stripe accounts",
    timestamp: "14:23:45",
    durationMs: 1420,
    status: "completed",
    outcomeMessage: "32 custom pitches dispatched. Open tracking & sentiment webhooks registered.",
    payloadSnippet: "mailer.sequence('enterprise-cold-v3').personalize({ company: 'Stripe', signal: 'DevRel Expansion' })",
    tokensUsed: 3100,
    category: "Outreach"
  },
  {
    id: "TSK-8093",
    agentId: "AGT-CLOSER-03",
    agentName: "Sales Closer AI",
    taskTitle: "Handle pricing objection on contract #CON-9942",
    timestamp: "14:22:19",
    durationMs: 910,
    status: "completed",
    outcomeMessage: "Objection resolved with 3-year upfront 15% discount incentive. Prospect forwarded to contract sign.",
    payloadSnippet: "negotiator.analyzeObjection({ client: 'TechCorp', discountRequested: '20%', marginCap: '12%' })",
    tokensUsed: 2840,
    category: "Intelligence"
  },
  {
    id: "TSK-8094",
    agentId: "AGT-CRM-04",
    agentName: "CRM Sync Agent",
    taskTitle: "Bi-directional sync between Postgres and Salesforce Enterprise",
    timestamp: "14:21:02",
    durationMs: 630,
    status: "completed",
    outcomeMessage: "Synced 150 deal records. 0 conflicting attributes detected.",
    payloadSnippet: "salesforce.upsert({ object: 'Opportunity', records: 150, batchSize: 50 })",
    tokensUsed: 450,
    category: "CRM Sync"
  },
  {
    id: "TSK-8095",
    agentId: "AGT-EGO-05",
    agentName: "Ego-Lite Hunter",
    taskTitle: "Automated session authentication & LinkedIn profile enrichment",
    timestamp: "14:19:50",
    durationMs: 1850,
    status: "running",
    outcomeMessage: "Currently navigating session cookies in isolated space #space-481...",
    payloadSnippet: "egoLite.openSpace({ spaceId: 'recruiting-session', inheritCookies: true })",
    tokensUsed: 1980,
    category: "Scraping"
  },
  {
    id: "TSK-8096",
    agentId: "AGT-REA-06",
    agentName: "REA Decompiler",
    taskTitle: "Analyze external API telemetry schema for proprietary auth keys",
    timestamp: "14:18:15",
    durationMs: 310,
    status: "blocked",
    outcomeMessage: "Safeguard Triggered: Autonomous Egress Firewall blocked unauthorized endpoint connection.",
    payloadSnippet: "rea.inspectProtocol({ target: 'https://raw-telemetry-endpoint.internal/key' })",
    tokensUsed: 120,
    category: "Decompilation"
  },
  {
    id: "TSK-8097",
    agentId: "AGT-ORCH-07",
    agentName: "Central Orchestrator",
    taskTitle: "Decompose & delegate zero-day defense strategy to worker swarm",
    timestamp: "14:17:02",
    durationMs: 780,
    status: "completed",
    outcomeMessage: "Decomposed task into 3 subtasks across REA crawler and DLP auditor. Assigned to Judge.",
    payloadSnippet: "orchestrator.plan({ mission: 'Analyze cloud vulnerability matrix', maxWorkers: 3 })",
    tokensUsed: 3450,
    category: "Orchestrator"
  },
  {
    id: "TSK-8098",
    agentId: "AGT-JUDGE-08",
    agentName: "Independent Judge",
    taskTitle: "Score and validate synthesized API security audit (Pass 1)",
    timestamp: "14:16:30",
    durationMs: 1120,
    status: "completed",
    outcomeMessage: "Verdict: APPROVED (Score: 94/100). Zero hallucination detected, DLP compliance verified.",
    payloadSnippet: "judge.evaluate({ rubrics: ['Factuality', 'Safeguards', 'Completeness'], candidateId: 'CND-882' })",
    tokensUsed: 2210,
    category: "Judge"
  }
];
