
from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any
from collections import deque

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/pipelines/parse")
async def parse_pipeline(pipeline: Dict[str, Any] = Body(...)):
    nodes = pipeline.get("nodes", [])
    edges = pipeline.get("edges", [])

    # Build adjacency list and in-degree map
    adj = {node["id"]: [] for node in nodes}
    in_degree = {node["id"]: 0 for node in nodes}

    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")

        if source in adj and target in in_degree:
            adj[source].append(target)
            in_degree[target] += 1

    # Kahn's algorithm for cycle detection
    queue = deque([node_id for node_id, deg in in_degree.items() if deg == 0])
    visited = 0

    while queue:
        current = queue.popleft()
        visited += 1

        for neighbor in adj[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return {
        "num_nodes": len(nodes),
        "num_edges": len(edges),
        "is_dag": visited == len(nodes),
    }
