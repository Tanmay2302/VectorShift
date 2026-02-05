import { Handle, useStore } from "reactflow";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const BaseNode = ({
  id,
  label,
  icon: Icon,
  handles = [],
  children,
  selected,
}) => {
  // React Flow marks a node as `dragging` only during active drag interactions
  const isDragging = useStore((state) => state.nodeInternals.get(id)?.dragging);

  return (
    <div
      className={cn(
        // overflow-visible is required so connection handles can render outside rounded edges
        "relative min-w-[200px] rounded-xl border transition-all duration-200 overflow-visible backdrop-blur-xs",
        isDragging
          ? "bg-surface-elevated border-accent shadow-glow"
          : selected
            ? "bg-surface border border-white/15 shadow-soft"
            : "bg-surface border border-white/5 hover:border-white/10 hover:shadow-soft",
      )}
    >
      <div
        className={cn(
          "px-3 py-2 border-b flex items-center justify-between transition-colors",
          isDragging
            ? "bg-accent/10 border-accent/30"
            : "bg-white/5 border-white/5",
        )}
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon size={14} className="text-text-secondary" />}
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
            {label}
          </span>
        </div>
      </div>

      <div className="p-3 flex flex-col gap-3 text-text-primary">
        {children}
      </div>

      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}
    </div>
  );
};
