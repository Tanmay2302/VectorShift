import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";
import { Settings2 } from "lucide-react";
import { useStore } from "../store";

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");

  // Persist input metadata so it’s available during pipeline submission
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, "inputName", e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
    updateNodeField(id, "inputType", e.target.value);
  };

  const nodeHandles = [
    { type: "source", position: Position.Right, id: `${id}-value` },
  ];

  return (
    <BaseNode
      id={id}
      label="Input"
      icon={Settings2}
      handles={nodeHandles}
      selected={selected}
    >
      <div className="flex flex-col gap-2">
        <label className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase">
            Name
          </span>
          <input
            type="text"
            value={currName}
            onChange={handleNameChange}
            className="
              px-3
              py-2
              text-xs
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
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase">
            Type
          </span>
          <select
            value={inputType}
            onChange={handleTypeChange}
            className="
              px-3
              py-2
              text-xs
              rounded-lg
              bg-white/5
              text-text-primary
              border
              border-white/10
              backdrop-blur-sm
              focus:outline-none
              focus:border-accent/40
              focus:bg-white/10
              transition-colors
              duration-150
            "
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
