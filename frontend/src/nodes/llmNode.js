import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";
import { Brain } from "lucide-react";

export const LLMNode = ({ id, selected }) => {
  // Two separate inputs (system + prompt) are vertically spaced on the left
  const nodeHandles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-system`,
      style: { top: `${100 / 3}%` },
    },
    {
      type: "target",
      position: Position.Left,
      id: `${id}-prompt`,
      style: { top: `${200 / 3}%` },
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-response`,
    },
  ];

  return (
    <BaseNode
      id={id}
      label="LLM"
      icon={Brain}
      handles={nodeHandles}
      selected={selected}
    >
      <div className="py-2">
        <p className="text-xs text-slate-500 italic">
          This is a high-performance LLM node for processing complex
          instructions.
        </p>
      </div>
    </BaseNode>
  );
};
