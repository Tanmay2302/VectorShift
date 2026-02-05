import { useState } from "react";
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";
import { LogOut } from "lucide-react";
import { useStore } from "../store";

export const OutputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useState(data.outputType || "Text");

  // Persist output metadata so it’s included in the pipeline payload
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, "outputName", e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
    updateNodeField(id, "outputType", e.target.value);
  };

  const nodeHandles = [
    { type: "target", position: Position.Left, id: `${id}-value` },
  ];

  return (
    <BaseNode
      id={id}
      label="Output"
      icon={LogOut}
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
              focus:border-accent/40
              focus:bg-white/10
              transition-colors
              duration-150
            "
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase">
            Type
          </span>
          <select
            value={outputType}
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
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
