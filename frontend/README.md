# VectorShift Pipeline Builder

This project is a professional-grade visual workflow builder where users can design logical pipelines by connecting different functional blocks, called nodes.

Users can drag nodes onto a canvas, connect them visually, and submit the pipeline to a backend that validates whether the pipeline forms a valid Directed Acyclic Graph (DAG).

## Project Focus

- Clean architecture
- Strong reusability
- Modern, readable UI
- Correct backend validation

## Getting Started

### 1. Backend Setup (FastAPI)

Navigate to the `/backend` directory and start the server:

```bash
uvicorn main:app --reload
```

Or use:

```bash
python -m uvicorn main:app --reload
```

The backend runs at `http://localhost:8000`

It handles pipeline parsing and DAG validation.

### 2. Frontend Setup (React)

Navigate to the `/frontend` directory:

```bash
npm install
npm start
```

The application will open at `http://localhost:3000`

## How the Application Works

### Drag and Drop Nodes

- Nodes are dragged from the sidebar into the canvas
- Each node represents a logical step in a pipeline
- Nodes expose input/output handles for connections

### Connecting Nodes

- Connections are directional
- Multiple inputs are allowed where logically required
- Cycles are allowed visually but rejected during validation

### Submitting the Pipeline

Clicking **Submit Pipeline** sends the current graph to the backend.\
The backend returns:

- Total nodes
- Total edges
- Whether the graph is a valid DAG

Empty submissions and double submissions are safely blocked.

## Architecture & Core Implementation

The goal was to go beyond a basic demo and build something clean, scalable, and easy to reason about.

### 1. BaseNode Abstraction (Part 1)

Instead of duplicating UI and logic for every node, all nodes are built on top of a shared `BaseNode`.

**Problem**

Duplicating node UI quickly leads to repeated code and inconsistent behavior.

**Solution**

`BaseNode.js` centralizes:

- Layout
- Header and icon rendering
- Selection vs dragging visuals
- Handle rendering
- Shared Tailwind styles

**Result**

New nodes can be created with minimal code and remain visually consistent.

### 2. Unified UI & Design System (Part 2)

The UI uses a dark, modern theme with subtle depth and motion.

- Backdrop blur and soft shadows for nodes
- Clear focus and drag states
- Minimal but readable typography
- Submit button fixed at the bottom for easy access

All styling is driven through Tailwind configuration and shared utility classes.

### 3. Advanced Text Node Logic (Part 3)

The Text node contains the most dynamic logic in the system.

**Variable Detection**

- User input is scanned for `{{variableName}}` patterns
- Each unique variable creates a new input handle automatically
- Handles update live as text changes

**Auto-Scaling**

- The node resizes both horizontally and vertically
- A hidden mirror element is used to measure text size
- This keeps content readable without manual resizing

### 4. Backend DAG Validation (Part 4)

When a pipeline is submitted:

- The frontend sends nodes and edges as JSON
- The backend builds an adjacency list
- Kahn's Algorithm (Topological Sort) is used to detect cycles

The response includes:

```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

This keeps validation logic simple, fast, and correct.

## File Structure Breakdown

### Frontend (`/frontend/src`)

```
src/
├── nodes/
│   ├── BaseNode.js        # Shared abstraction for all nodes
│   ├── inputNode.js       # Input node (name + type)
│   ├── outputNode.js      # Output node
│   ├── llmNode.js         # LLM node with multiple inputs
│   ├── textNode.js        # Text node with dynamic variables
│   ├── customNodes.js     # Database, API, Email, Logic, Auth nodes
│
├── draggableNode.js       # Sidebar draggable items
├── store.js               # Zustand global state (nodes, edges)
├── ui.js                  # ReactFlow canvas & drag-drop logic
├── submit.js              # Pipeline submission & API call
├── index.css              # Global styles & ReactFlow overrides
└── tailwind.config.js     # Theme tokens (colors, shadows, blur)
```

### Backend (`/backend`)

```
backend/
└── main.py                # FastAPI server with DAG validation logic
```

## Key Design Decisions

- Composition over duplication for node logic
- Minimal global state with predictable updates
- No unnecessary features beyond assignment scope
- Clear separation between UI, state, and validation
- Every piece exists for a reason

## Conclusion

This implementation focuses on clarity, correctness, and maintainability.\
By introducing a strong abstraction layer, a consistent design system, and a reliable backend validation flow, the project is easy to extend and safe to reason about.\
It is not just functional, it is structured to scale.
