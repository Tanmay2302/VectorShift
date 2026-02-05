export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    // React Flow expects node metadata under this mime type
    const appData = { nodeType };

    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
    event.currentTarget.style.cursor = "grabbing";
  };

  return (
    <div
      draggable
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.currentTarget.style.cursor = "grab")}
      className="
        group
        cursor-grab
        select-none
        min-w-[90px]
        h-[60px]
        rounded-xl
        flex
        items-center
        justify-center
        bg-surface
        border
        border-white/5
        backdrop-blur-xs
        transition-all
        duration-150
        hover:border-accent/40
        hover:shadow-soft
        active:scale-95
      "
    >
      <span
        className="
          text-xs
          font-semibold
          tracking-wide
          text-text-secondary
          group-hover:text-text-primary
          transition-colors
        "
      >
        {label}
      </span>
    </div>
  );
};
