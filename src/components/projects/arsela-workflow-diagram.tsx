"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  CalendarCheck,
  Check,
  FileText,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
  Volume2,
  Webhook
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { siN8n } from "simple-icons";
import { ReflectiveCard } from "@/components/ui/reflective-card";

type NodeId =
  | "webhook"
  | "ai-agent"
  | "openai"
  | "calendar"
  | "docs"
  | "elevenlabs"
  | "respond";

type WorkflowNodeMeta = {
  id: NodeId;
  name: string;
  subtitle: string;
  category: string;
  timingMs: number;
  icon: LucideIcon;
  tone: "orange" | "teal" | "emerald" | "sky" | "violet";
  description: string;
  inputJson: string;
  outputJson: string;
};

const WORKFLOW_NODES: Record<NodeId, WorkflowNodeMeta> = {
  webhook: {
    id: "webhook",
    name: "Webhook Trigger",
    subtitle: "POST /reception-intake",
    category: "Trigger · Inbound Request",
    timingMs: 42,
    icon: Webhook,
    tone: "orange",
    description:
      "Receives incoming patient voice/text reception requests from the shared medical building front-desk terminal and kicks off the n8n execution.",
    inputJson: `{
  "channel": "front_desk_voice",
  "transcript": "Bonjour, je cherche un rendez-vous avec Dr. Ben Ali demain à 10h.",
  "caller_phone": "+216 5X XXX XXX"
}`,
    outputJson: `{
  "session_id": "rx_2025_0714",
  "raw_request": "RDV Dr. Ben Ali demain 10h",
  "received_at": "2025-07-14T09:12:04Z"
}`
  },
  "ai-agent": {
    id: "ai-agent",
    name: "AI Reception Agent",
    subtitle: "Tools Agent · Multi-Practice",
    category: "Orchestrator · n8n AI Agent",
    timingMs: 680,
    icon: Bot,
    tone: "teal",
    description:
      "Central n8n AI Agent coordinating natural-language understanding, tool selection across doctor calendars, structured patient logging, and final response drafting.",
    inputJson: `{
  "prompt": "Identify doctor, requested date/time, verify live slot, log patient contact.",
  "tools": ["google_calendar", "google_docs"]
}`,
    outputJson: `{
  "doctor": "Dr. Ben Ali (Cardiology)",
  "slot_status": "available",
  "reply_text": "Dr. Ben Ali est disponible demain à 10h00. Vos coordonnées ont été enregistrées."
}`
  },
  openai: {
    id: "openai",
    name: "OpenAI Chat Model",
    subtitle: "Intent & Entity Extraction",
    category: "Sub-node · Chat Model",
    timingMs: 310,
    icon: Sparkles,
    tone: "emerald",
    description:
      "Connected as the agent's LLM brain via OpenAI API to extract doctor specialty/name, normalize relative dates ('tomorrow at 10am'), and draft clear reception replies.",
    inputJson: `{
  "system": "Medical reception assistant for a multi-practice building.",
  "user": "RDV avec Dr. Ben Ali demain à 10h"
}`,
    outputJson: `{
  "intent": "check_availability",
  "doctor": "Dr. Ben Ali",
  "requested_iso": "2025-07-15T10:00:00+01:00"
}`
  },
  calendar: {
    id: "calendar",
    name: "Google Calendar",
    subtitle: "Live Availability Tool",
    category: "Sub-node · Agent Tool",
    timingMs: 190,
    icon: CalendarCheck,
    tone: "sky",
    description:
      "Queries the target practitioner's live calendar in real time to verify whether the requested slot is open or suggest the next free appointment window.",
    inputJson: `{
  "calendar_id": "dr.benali@clinic-building.tn",
  "timeMin": "2025-07-15T10:00:00+01:00",
  "timeMax": "2025-07-15T10:30:00+01:00"
}`,
    outputJson: `{
  "busy_events": 0,
  "available": true,
  "next_alternative": "2025-07-15T11:00:00+01:00"
}`
  },
  docs: {
    id: "docs",
    name: "Google Docs",
    subtitle: "Patient Intake Logger",
    category: "Sub-node · Agent Tool",
    timingMs: 165,
    icon: FileText,
    tone: "sky",
    description:
      "Appends structured patient contact details, requested doctor, timestamp, and availability status into the practice's shared reception log.",
    inputJson: `{
  "document": "Reception_Log_July_2025",
  "entry": {
    "doctor": "Dr. Ben Ali",
    "slot": "2025-07-15 10:00",
    "phone": "+216 5X XXX XXX"
  }
}`,
    outputJson: `{
  "appended": true,
  "record_id": "intake_084",
  "status": "logged_for_front_desk"
}`
  },
  elevenlabs: {
    id: "elevenlabs",
    name: "ElevenLabs",
    subtitle: "Voice Synthesis (TTS)",
    category: "Action · Audio Generation",
    timingMs: 420,
    icon: Volume2,
    tone: "violet",
    description:
      "Converts the agent's confirmed reception response into natural, human-like spoken audio using ElevenLabs Text-to-Speech API.",
    inputJson: `{
  "voice_profile": "reception_warm_fr",
  "text": "Dr. Ben Ali est disponible demain à 10h00. Vos coordonnées ont été enregistrées."
}`,
    outputJson: `{
  "audio_format": "audio/mpeg",
  "duration_sec": 4.2,
  "stream_ready": true
}`
  },
  respond: {
    id: "respond",
    name: "Respond",
    subtitle: "Voice & JSON Reply",
    category: "Output · Webhook Response",
    timingMs: 28,
    icon: Send,
    tone: "orange",
    description:
      "Returns the synthesized ElevenLabs audio reply and structured booking confirmation payload back to the medical building reception interface.",
    inputJson: `{
  "status": 200,
  "audio_stream": "binary(mp3)",
  "slot_confirmed": true
}`,
    outputJson: `{
  "delivered": true,
  "total_pipeline_ms": 1835,
  "workflow_state": "completed"
}`
  }
};

const EXECUTION_ORDER: NodeId[] = [
  "webhook",
  "ai-agent",
  "openai",
  "calendar",
  "docs",
  "elevenlabs",
  "respond"
];

const toneStyles: Record<
  WorkflowNodeMeta["tone"],
  { iconBg: string; inspectorIconBg: string; borderActive: string }
> = {
  orange: {
    iconBg: "border-orange-400/40 bg-orange-500/20 text-orange-300",
    inspectorIconBg: "border-orange-400/45 bg-[#1b1f2b] text-orange-300",
    borderActive: "border-orange-400/80 shadow-[0_0_0_2px_rgba(251,146,60,0.28)]"
  },
  teal: {
    iconBg: "border-teal-300/40 bg-teal-500/20 text-teal-200",
    inspectorIconBg: "border-teal-300/45 bg-[#0f2431] text-teal-200",
    borderActive: "border-teal-300/85 shadow-[0_0_0_2px_rgba(94,234,212,0.28)]"
  },
  emerald: {
    iconBg: "border-emerald-400/40 bg-emerald-500/20 text-emerald-300",
    inspectorIconBg: "border-emerald-400/45 bg-[#0f2626] text-emerald-300",
    borderActive: "border-emerald-400/85 shadow-[0_0_0_2px_rgba(52,211,153,0.28)]"
  },
  sky: {
    iconBg: "border-sky-400/40 bg-sky-500/20 text-sky-300",
    inspectorIconBg: "border-sky-400/45 bg-[#0f2235] text-sky-300",
    borderActive: "border-sky-400/85 shadow-[0_0_0_2px_rgba(56,189,248,0.28)]"
  },
  violet: {
    iconBg: "border-violet-400/40 bg-violet-500/20 text-violet-300",
    inspectorIconBg: "border-violet-400/45 bg-[#1a1c33] text-violet-300",
    borderActive: "border-violet-400/85 shadow-[0_0_0_2px_rgba(167,139,250,0.28)]"
  }
};

function N8nLogoMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
      <path d={siN8n.path} />
    </svg>
  );
}

export function ArselaWorkflowDiagram({ compact = false }: { compact?: boolean }) {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<NodeId>("ai-agent");
  const [isRunning, setIsRunning] = useState(false);
  const [completedNodes, setCompletedNodes] = useState<NodeId[]>([]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  };

  const handleRunSimulation = () => {
    clearTimers();
    setIsRunning(true);
    setCompletedNodes([]);

    const stepDelay = reducedMotion ? 120 : 420;
    EXECUTION_ORDER.forEach((nodeId, idx) => {
      const t = window.setTimeout(() => {
        setSelectedId(nodeId);
        setCompletedNodes((prev) => (prev.includes(nodeId) ? prev : [...prev, nodeId]));
        if (idx === EXECUTION_ORDER.length - 1) {
          const finishTimer = window.setTimeout(() => setIsRunning(false), 380);
          timersRef.current.push(finishTimer);
        }
      }, idx * stepDelay);
      timersRef.current.push(t);
    });
  };

  const handleReset = () => {
    clearTimers();
    setIsRunning(false);
    setCompletedNodes([]);
    setSelectedId("ai-agent");
  };

  if (compact) {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#0a1826] p-3.5 text-slate-100">
        {/* Authentic n8n dotted canvas grid + subtle accent glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(148,197,224,0.18)_1px,transparent_1px)] bg-[size:16px_16px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_80%_0%,rgba(249,115,22,0.16),transparent_65%),radial-gradient(ellipse_75%_65%_at_15%_100%,rgba(20,184,166,0.18),transparent_65%)]"
        />

        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-500/15 px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold text-orange-200">
            <N8nLogoMark className="h-3 w-3 text-[#ff6d5a]" />
            n8n AI Agent Flow
          </span>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-teal-300">
            ● Voice AI
          </span>
        </div>

        {/* Miniature n8n graph with exact SVG connectors */}
        <div className="relative my-auto w-full">
          <svg
            viewBox="0 0 360 132"
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="n8n AI Medical Reception workflow preview connecting Webhook, AI Agent, OpenAI, Google Calendar, Google Docs, and ElevenLabs"
          >
            {/* Main horizontal connectors */}
            <path
              d="M 78 38 C 96 38, 102 38, 120 38"
              fill="none"
              stroke="rgba(251,146,60,0.75)"
              strokeWidth="2"
            />
            <path
              d="M 240 38 C 258 38, 264 38, 282 38"
              fill="none"
              stroke="rgba(94,234,212,0.8)"
              strokeWidth="2"
            />

            {/* Dashed AI Agent sub-node connectors */}
            <path
              d="M 148 62 C 148 82, 74 78, 74 96"
              fill="none"
              stroke="rgba(52,211,153,0.65)"
              strokeWidth="1.5"
              strokeDasharray="3.5 3"
            />
            <path
              d="M 180 62 L 180 96"
              fill="none"
              stroke="rgba(56,189,248,0.65)"
              strokeWidth="1.5"
              strokeDasharray="3.5 3"
            />
            <path
              d="M 212 62 C 212 82, 286 78, 286 96"
              fill="none"
              stroke="rgba(56,189,248,0.65)"
              strokeWidth="1.5"
              strokeDasharray="3.5 3"
            />

            {/* Node 1: Webhook Trigger */}
            <g>
              <rect
                x="6"
                y="16"
                width="72"
                height="44"
                rx="11"
                fill="#112437"
                stroke="rgba(251,146,60,0.6)"
                strokeWidth="1.2"
              />
              <circle cx="78" cy="38" r="3.2" fill="#fb923c" />
              <text
                x="42"
                y="35"
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                Webhook
              </text>
              <text
                x="42"
                y="48"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="6.8"
                fontFamily="monospace"
              >
                Inquiry
              </text>
            </g>

            {/* Node 2: AI Agent */}
            <g>
              <rect
                x="120"
                y="14"
                width="120"
                height="48"
                rx="11"
                fill="#132c42"
                stroke="rgba(94,234,212,0.75)"
                strokeWidth="1.4"
              />
              <circle cx="120" cy="38" r="3.2" fill="#5eead4" />
              <circle cx="240" cy="38" r="3.2" fill="#5eead4" />
              <rect
                x="145"
                y="59"
                width="6"
                height="6"
                transform="rotate(45 148 62)"
                fill="#34d399"
              />
              <rect
                x="177"
                y="59"
                width="6"
                height="6"
                transform="rotate(45 180 62)"
                fill="#38bdf8"
              />
              <rect
                x="209"
                y="59"
                width="6"
                height="6"
                transform="rotate(45 212 62)"
                fill="#38bdf8"
              />
              <text
                x="180"
                y="35"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                AI Agent
              </text>
              <text
                x="180"
                y="49"
                textAnchor="middle"
                fill="#5eead4"
                fontSize="6.8"
                fontFamily="monospace"
              >
                Receptionist
              </text>
            </g>

            {/* Node 3: ElevenLabs Voice */}
            <g>
              <rect
                x="282"
                y="16"
                width="72"
                height="44"
                rx="11"
                fill="#112437"
                stroke="rgba(167,139,250,0.65)"
                strokeWidth="1.2"
              />
              <circle cx="282" cy="38" r="3.2" fill="#a78bfa" />
              <text
                x="318"
                y="35"
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
              >
                ElevenLabs
              </text>
              <text
                x="318"
                y="48"
                textAnchor="middle"
                fill="#c4b5fd"
                fontSize="6.8"
                fontFamily="monospace"
              >
                Voice AI
              </text>
            </g>

            {/* Sub-node 1: OpenAI */}
            <g>
              <rect
                x="28"
                y="96"
                width="92"
                height="28"
                rx="9"
                fill="#0f2334"
                stroke="rgba(52,211,153,0.55)"
                strokeWidth="1.1"
              />
              <circle cx="74" cy="96" r="2.8" fill="#34d399" />
              <text
                x="74"
                y="113"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="7.6"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                OpenAI API
              </text>
            </g>

            {/* Sub-node 2: Google Calendar */}
            <g>
              <rect
                x="134"
                y="96"
                width="92"
                height="28"
                rx="9"
                fill="#0f2334"
                stroke="rgba(56,189,248,0.55)"
                strokeWidth="1.1"
              />
              <circle cx="180" cy="96" r="2.8" fill="#38bdf8" />
              <text
                x="180"
                y="113"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="7.6"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                Calendar
              </text>
            </g>

            {/* Sub-node 3: Google Docs */}
            <g>
              <rect
                x="240"
                y="96"
                width="92"
                height="28"
                rx="9"
                fill="#0f2334"
                stroke="rgba(56,189,248,0.55)"
                strokeWidth="1.1"
              />
              <circle cx="286" cy="96" r="2.8" fill="#38bdf8" />
              <text
                x="286"
                y="113"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="7.6"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
              >
                Google Docs
              </text>
            </g>
          </svg>
        </div>

        <div className="relative flex items-center justify-between font-mono text-[0.58rem] text-slate-400">
          <span>ARSELA Technologies</span>
          <span className="opacity-0" aria-hidden="true">
            spacer
          </span>
        </div>
      </div>
    );
  }

  const activeNode = WORKFLOW_NODES[selectedId];
  const ActiveIcon = activeNode.icon;

  const isEdgeHighlighted = (from: NodeId, to: NodeId) => {
    const selectedEdge = selectedId === from || selectedId === to;
    const executedEdge = completedNodes.includes(from) && completedNodes.includes(to);
    return selectedEdge || executedEdge;
  };

  const renderNodeButton = (
    id: NodeId,
    pos: { left: number; top: number; width: number; height: number },
    variant: "trigger" | "agent" | "action" | "subnode"
  ) => {
    const node = WORKFLOW_NODES[id];
    const Icon = node.icon;
    const tone = toneStyles[node.tone];
    const isSelected = selectedId === id;
    const isDone = completedNodes.includes(id);

    const shapeClass =
      variant === "trigger"
        ? "rounded-l-[26px] rounded-r-2xl"
        : variant === "subnode"
          ? "rounded-2xl"
          : "rounded-2xl";

    return (
      <button
        key={id}
        type="button"
        onClick={() => setSelectedId(id)}
        aria-pressed={isSelected}
        style={{
          left: `${pos.left}px`,
          top: `${pos.top}px`,
          width: `${pos.width}px`,
          height: `${pos.height}px`
        }}
        className={[
          "group absolute z-10 flex flex-col justify-center border bg-[#0f2234]/95 px-3.5 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft",
          shapeClass,
          isSelected
            ? tone.borderActive
            : isDone
              ? "border-emerald-400/55 hover:border-teal-300/75"
              : "border-sky-200/18 hover:-translate-y-0.5 hover:border-sky-200/45"
        ].join(" ")}
      >
        {/* Status check badge during/after simulation */}
        {isDone && (
          <span
            aria-label="Executed"
            className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full border border-emerald-300/60 bg-emerald-500 text-[#062016] shadow-md"
          >
            <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
          </span>
        )}

        {/* Left / Right / Top / Bottom n8n connection ports */}
        {variant !== "trigger" && variant !== "subnode" && (
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-[#0a1826] bg-teal-300"
          />
        )}
        {variant !== "subnode" && id !== "respond" && (
          <span
            aria-hidden="true"
            className="absolute -right-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-[#0a1826] bg-orange-400"
          />
        )}
        {variant === "subnode" && (
          <span
            aria-hidden="true"
            className="absolute -top-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[#0a1826] bg-sky-300"
          />
        )}

        {/* AI Agent bottom diamond ports */}
        {variant === "agent" && (
          <>
            <span
              aria-hidden="true"
              style={{ left: "52px" }}
              className="absolute -bottom-[6px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-[#0a1826] bg-emerald-400"
            />
            <span
              aria-hidden="true"
              style={{ left: "128px" }}
              className="absolute -bottom-[6px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-[#0a1826] bg-sky-400"
            />
            <span
              aria-hidden="true"
              style={{ left: "204px" }}
              className="absolute -bottom-[6px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-[#0a1826] bg-sky-400"
            />
          </>
        )}

        <div className="flex items-center gap-2.5">
          <span
            className={[
              "grid shrink-0 place-items-center rounded-xl border",
              variant === "agent" ? "h-10 w-10" : "h-8 w-8",
              tone.iconBg
            ].join(" ")}
          >
            <Icon className={variant === "agent" ? "h-5 w-5" : "h-4 w-4"} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-xs font-semibold text-white sm:text-[0.8rem]">
              {node.name}
            </p>
            <p className="truncate font-mono text-[0.64rem] text-slate-300/90">{node.subtitle}</p>
          </div>
        </div>

        {variant === "agent" && (
          <div className="mt-2.5 flex items-center justify-between border-t border-sky-200/12 pt-1.5 font-mono text-[0.58rem] text-slate-400">
            <span className="text-emerald-300/90">Model</span>
            <span className="text-sky-300/90">Calendar</span>
            <span className="text-sky-300/90">Docs</span>
          </div>
        )}
      </button>
    );
  };

  return (
    <ReflectiveCard interactive={false} className="overflow-hidden rounded-3xl">
      {/* n8n-style Editor Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/15 bg-surface px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#ff6d5a]/35 bg-[#ff6d5a]/15 text-[#ff6d5a]">
            <N8nLogoMark className="h-4 w-4" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-sm font-semibold text-ink">
                AI Medical Reception Workflow
              </p>
              <span className="rounded-full border border-tealx-soft/35 bg-tealx/15 px-2 py-0.5 font-mono text-[0.62rem] font-medium text-tealx-soft">
                Architecture Canvas · n8n
              </span>
            </div>
            <p className="font-mono text-[0.68rem] text-ink-muted">
              Click any node to inspect payloads or run a simulated patient inquiry
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-deep px-3.5 py-1.5 font-mono text-xs font-semibold text-white shadow-warm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {isRunning ? "Running..." : "Test workflow"}
          </button>
          {completedNodes.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset workflow run"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-hairline/25 bg-surface-elevated/80 px-3 py-1.5 font-mono text-xs text-ink-secondary transition hover:border-accent-soft/50 hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Interactive Dotted n8n Canvas */}
      <div className="relative overflow-x-auto bg-[#081523] px-4 py-6 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(148,197,224,0.16)_1px,transparent_1px)] bg-[size:20px_20px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_20%,rgba(20,184,166,0.12),transparent_68%),radial-gradient(ellipse_50%_50%_at_85%_15%,rgba(249,115,22,0.12),transparent_65%)]"
        />

        <div className="relative mx-auto h-[338px] w-[920px]">
          {/* Exact 1:1 SVG Bezier Connectors */}
          <svg
            width="920"
            height="338"
            viewBox="0 0 920 338"
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {/* Webhook -> AI Agent */}
            <path
              id="edge-webhook-agent"
              d="M 180 100 C 214 100, 214 100, 248 100"
              fill="none"
              stroke={
                isEdgeHighlighted("webhook", "ai-agent")
                  ? "rgba(251,146,60,0.95)"
                  : "rgba(148,197,224,0.38)"
              }
              strokeWidth={isEdgeHighlighted("webhook", "ai-agent") ? 2.6 : 2}
            />

            {/* AI Agent -> ElevenLabs */}
            <path
              id="edge-agent-eleven"
              d="M 504 100 C 538 100, 538 100, 572 100"
              fill="none"
              stroke={
                isEdgeHighlighted("ai-agent", "elevenlabs")
                  ? "rgba(94,234,212,0.95)"
                  : "rgba(148,197,224,0.38)"
              }
              strokeWidth={isEdgeHighlighted("ai-agent", "elevenlabs") ? 2.6 : 2}
            />

            {/* ElevenLabs -> Respond */}
            <path
              id="edge-eleven-respond"
              d="M 728 100 C 754 100, 754 100, 780 100"
              fill="none"
              stroke={
                isEdgeHighlighted("elevenlabs", "respond")
                  ? "rgba(167,139,250,0.95)"
                  : "rgba(148,197,224,0.38)"
              }
              strokeWidth={isEdgeHighlighted("elevenlabs", "respond") ? 2.6 : 2}
            />

            {/* AI Agent (Chat Model port 300,152) -> OpenAI (186,232) */}
            <path
              id="edge-agent-openai"
              d="M 300 152 C 300 198, 186 188, 186 232"
              fill="none"
              stroke={
                isEdgeHighlighted("ai-agent", "openai")
                  ? "rgba(52,211,153,0.95)"
                  : "rgba(52,211,153,0.42)"
              }
              strokeWidth={isEdgeHighlighted("ai-agent", "openai") ? 2.4 : 1.8}
              strokeDasharray="6 4"
            />

            {/* AI Agent (Tool port 376,152) -> Google Calendar (376,232) */}
            <path
              id="edge-agent-calendar"
              d="M 376 152 L 376 232"
              fill="none"
              stroke={
                isEdgeHighlighted("ai-agent", "calendar")
                  ? "rgba(56,189,248,0.95)"
                  : "rgba(56,189,248,0.42)"
              }
              strokeWidth={isEdgeHighlighted("ai-agent", "calendar") ? 2.4 : 1.8}
              strokeDasharray="6 4"
            />

            {/* AI Agent (Tool port 452,152) -> Google Docs (566,232) */}
            <path
              id="edge-agent-docs"
              d="M 452 152 C 452 198, 566 188, 566 232"
              fill="none"
              stroke={
                isEdgeHighlighted("ai-agent", "docs")
                  ? "rgba(56,189,248,0.95)"
                  : "rgba(56,189,248,0.42)"
              }
              strokeWidth={isEdgeHighlighted("ai-agent", "docs") ? 2.4 : 1.8}
              strokeDasharray="6 4"
            />

            {/* Animated signal pulses traveling along main edges */}
            {!reducedMotion && (
              <>
                <circle r="3.5" fill="#fb923c">
                  <animateMotion dur="2.4s" repeatCount="indefinite">
                    <mpath href="#edge-webhook-agent" />
                  </animateMotion>
                </circle>
                <circle r="3.5" fill="#5eead4">
                  <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite">
                    <mpath href="#edge-agent-eleven" />
                  </animateMotion>
                </circle>
                <circle r="3.5" fill="#a78bfa">
                  <animateMotion dur="2.4s" begin="1.5s" repeatCount="indefinite">
                    <mpath href="#edge-eleven-respond" />
                  </animateMotion>
                </circle>
              </>
            )}

            {/* Sub-node port role captions */}
            <text
              x="220"
              y="188"
              fill="#6ee7b7"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              Chat Model
            </text>
            <text
              x="396"
              y="196"
              fill="#7dd3fc"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="start"
            >
              Tool
            </text>
            <text
              x="530"
              y="188"
              fill="#7dd3fc"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              Tool
            </text>
          </svg>

          {/* Main Pipeline Nodes */}
          {renderNodeButton("webhook", { left: 24, top: 58, width: 156, height: 84 }, "trigger")}
          {renderNodeButton("ai-agent", { left: 248, top: 48, width: 256, height: 104 }, "agent")}
          {renderNodeButton("elevenlabs", { left: 572, top: 58, width: 156, height: 84 }, "action")}
          {renderNodeButton("respond", { left: 780, top: 58, width: 120, height: 84 }, "action")}

          {/* Sub-Nodes attached to AI Agent */}
          {renderNodeButton("openai", { left: 103, top: 232, width: 166, height: 78 }, "subnode")}
          {renderNodeButton("calendar", { left: 293, top: 232, width: 166, height: 78 }, "subnode")}
          {renderNodeButton("docs", { left: 483, top: 232, width: 166, height: 78 }, "subnode")}

          {/* Canvas HUD card bottom-right */}
          <div
            style={{ left: "686px", top: "238px", width: "214px" }}
            className="absolute rounded-2xl border border-sky-200/15 bg-[#0c1d2e]/90 px-3.5 py-3 text-slate-200"
          >
            <div className="flex items-center justify-between font-mono text-[0.64rem] text-teal-300">
              <span>● Multi-Practice Flow</span>
              <span>7 nodes</span>
            </div>
            <p className="mt-1.5 text-[0.7rem] leading-snug text-slate-300">
              Reconstructed architecture of the ARSELA Technologies voice reception assistant.
            </p>
          </div>
        </div>

        <p className="mt-2 text-center font-mono text-[0.65rem] text-slate-400 lg:hidden">
          ← Swipe horizontally to explore the full 7-node n8n canvas →
        </p>
      </div>

      {/* Node Inspector Panel */}
      <div className="border-t border-hairline/15 bg-surface/95 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className={[
                "grid h-10 w-10 shrink-0 place-items-center rounded-xl border",
                toneStyles[activeNode.tone].inspectorIconBg
              ].join(" ")}
            >
              <ActiveIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                  {activeNode.name}
                </h3>
                <span className="meta-pill">{activeNode.category}</span>
              </div>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                {activeNode.description}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline/20 bg-surface-elevated/80 px-3 py-1 font-mono text-[0.7rem] text-ink-muted">
            <Terminal className="h-3.5 w-3.5 text-tealx-soft" aria-hidden="true" />
            ~{activeNode.timingMs}ms step
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-hairline/15 bg-chrome/90">
            <div className="flex items-center justify-between border-b border-hairline/15 px-3.5 py-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-muted">
              <span>Sample Input</span>
              <span className="text-accent-soft">JSON</span>
            </div>
            <pre className="overflow-x-auto p-3.5 font-mono text-[0.72rem] leading-relaxed text-ink-secondary">
              <code>{activeNode.inputJson}</code>
            </pre>
          </div>

          <div className="overflow-hidden rounded-2xl border border-hairline/15 bg-chrome/90">
            <div className="flex items-center justify-between border-b border-hairline/15 px-3.5 py-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink-muted">
              <span>Sample Output</span>
              <span className="text-tealx-soft">JSON</span>
            </div>
            <pre className="overflow-x-auto p-3.5 font-mono text-[0.72rem] leading-relaxed text-ink-secondary">
              <code>{activeNode.outputJson}</code>
            </pre>
          </div>
        </div>
      </div>
    </ReflectiveCard>
  );
}
