import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";
import { Database, Globe, Mail, ShieldCheck, Zap } from "lucide-react";

/*
 * Lightweight, config-only nodes built on top of BaseNode.
 * These nodes intentionally keep logic minimal and declarative.
 */

export const DatabaseNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    label="Database"
    icon={Database}
    selected={selected}
    handles={[
      { type: "target", position: Position.Left, id: `${id}-query` },
      { type: "source", position: Position.Right, id: `${id}-data` },
    ]}
  >
    <span className="text-[10px] text-slate-400">Neon PostgreSQL Instance</span>
  </BaseNode>
);

export const APINode = ({ id, selected }) => (
  <BaseNode
    id={id}
    label="API Request"
    icon={Globe}
    selected={selected}
    handles={[
      { type: "target", position: Position.Left, id: `${id}-req` },
      { type: "source", position: Position.Right, id: `${id}-res` },
    ]}
  >
    <span className="text-[10px] text-slate-400">External Endpoint</span>
  </BaseNode>
);

export const EmailNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    label="Email"
    icon={Mail}
    selected={selected}
    handles={[{ type: "target", position: Position.Left, id: `${id}-in` }]}
  >
    <span className="text-[10px] text-slate-400">Send Notification</span>
  </BaseNode>
);

export const LogicNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    label="Logic"
    icon={Zap}
    selected={selected}
    handles={[
      { type: "target", position: Position.Left, id: `${id}-condition` },
      { type: "source", position: Position.Right, id: `${id}-true` },
    ]}
  >
    <span className="text-[10px] text-slate-400">Conditional Routing</span>
  </BaseNode>
);

export const AuthNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    label="Auth"
    icon={ShieldCheck}
    selected={selected}
    handles={[
      { type: "target", position: Position.Left, id: `${id}-user` },
      { type: "source", position: Position.Right, id: `${id}-token` },
    ]}
  >
    <span className="text-[10px] text-slate-400">User Verification</span>
  </BaseNode>
);
