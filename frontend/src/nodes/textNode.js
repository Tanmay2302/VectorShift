import { useState, useEffect, useRef, useMemo } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";
import { Type } from "lucide-react";
import { useStore } from "../store";

// Matches variables written as {{variableName}}
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data, selected }) => {
  const initialText = data?.text || "{{input}}";
  const [currText, setCurrText] = useState(initialText);

  const updateNodeField = useStore((state) => state.updateNodeField);

  const textAreaRef = useRef(null);
  const mirrorRef = useRef(null);

  // Extract unique variables from text content
  const variables = useMemo(() => {
    const matches = [...currText.matchAll(VARIABLE_REGEX)];
    return [...new Set(matches.map((m) => m[1]))];
  }, [currText]);

  // Auto-adjust textarea size based on content
  useEffect(() => {
    if (!textAreaRef.current || !mirrorRef.current) return;

    textAreaRef.current.style.height = "auto";
    textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;

    const mirrorWidth = mirrorRef.current.offsetWidth;
    textAreaRef.current.style.width = `${Math.max(
      150,
      Math.min(mirrorWidth + 40, 400),
    )}px`;
  }, [currText]);

  const handleTextChange = (e) => {
    const value = e.target.value;
    setCurrText(value);
    updateNodeField(id, "text", value);
  };

  // One output handle + dynamic input handles for each variable
  const nodeHandles = [
    { type: "source", position: Position.Right, id: `${id}-output` },
    ...variables.map((variable, index) => ({
      type: "target",
      position: Position.Left,
      id: `${id}-var-${variable}`,
      style: {
        top: `${((index + 1) * 100) / (variables.length + 1)}%`,
      },
    })),
  ];

  return (
    <BaseNode
      id={id}
      label="Text"
      icon={Type}
      handles={nodeHandles}
      selected={selected}
    >
      <div className="flex flex-col gap-1 relative">
        <span className="text-[10px] font-semibold text-slate-400 uppercase">
          Content
        </span>

        {/* Hidden element used only for width measurement */}
        <span
          ref={mirrorRef}
          className="absolute invisible whitespace-pre text-xs px-2 pointer-events-none"
        >
          {currText || " "}
        </span>

        <textarea
          ref={textAreaRef}
          value={currText}
          onChange={handleTextChange}
          rows={1}
          placeholder="Type {{variable}}…"
          className="
            resize-none
            overflow-hidden
            text-xs
            leading-relaxed
            px-3
            py-2
            rounded-lg
            bg-white/5
            text-text-primary
            placeholder:text-text-secondary/60
            border
            border-white/10
            focus:outline-none
            focus:border-accent/50
            focus:bg-white/10
            transition-all
            duration-150
          "
        />
      </div>
    </BaseNode>
  );
};
