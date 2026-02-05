import { useState } from "react";
import { useStore } from "./store";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs) => twMerge(clsx(inputs));

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      alert("Please add at least one node before submitting.");
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      alert(
        `Pipeline Analysis Results:\n\n` +
          `• Total Nodes: ${data.num_nodes}\n` +
          `• Total Edges: ${data.num_edges}\n` +
          `• Valid DAG: ${data.is_dag ? "✅ Yes" : "❌ No (Cycle Detected)"}`,
      );
    } catch (error) {
      console.error("Pipeline submission failed:", error);
      alert("Unable to reach backend. Please ensure the server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-canvas-soft border-t border-white/10">
      <div className="h-20 flex items-center justify-center">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={cn(
            "px-12 py-3 rounded-full font-semibold tracking-wide text-text-primary bg-accent shadow-soft transition-all duration-150 ease-out active:scale-[0.98]",
            isSubmitting
              ? "opacity-60 cursor-not-allowed"
              : "hover:shadow-glow",
          )}
        >
          {isSubmitting ? "Submitting…" : "Submit Pipeline"}
        </button>
      </div>
    </div>
  );
};
