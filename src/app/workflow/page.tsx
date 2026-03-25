"use client";

import React, { useCallback } from "react";
import ReactFlow, {
  addEdge,
  Controls,
  MiniMap,
  Background,
  useNodesState,
  useEdgesState,
  Edge,
  Node,
  Connection,
} from "reactflow";
import "reactflow/dist/style.css";
import TextNode from "@/components/nodes/TextNode";
import LLMNode from "@/components/nodes/LLMNode";
import OutputNode from "@/components/nodes/OutputNode";
import ImageNode from "@/components/nodes/ImageNode";

const nodeTypes = {
  textNode: TextNode,
  llmNode: LLMNode,
  outputNode: OutputNode,
  imagenode: ImageNode,
};

export default function WorkflowPage() {
  const initialNodes: Node[] = [
  {
    id: "1",
    type: "textNode",
    position: { x: 100, y: 100 },
    data: {
      onChange: (value: string) => console.log(value),
    },
  },
  {
    id: "2",
    type: "llmNode",
    position: { x: 400, y: 100 },
    data: {
      text: "",
      onChange: (value: string) => {
        setNodes((nds) =>
          nds.map((node) => {
            // update LLM node
            if (node.id === "2") {
              return {
                ...node,
                data: { ...node.data, text: value },
              };
            }
          
            // update connected Output node
            if (node.id === "3") {
              return {
                ...node,
                data: { ...node.data, text: value },
              };
            }
          
            return node;
          })
        );
      },
}
  },
  {
    id: "3",
    type: "outputNode",
    position: { x: 600, y: 100 },
    data: { text: "" },
  },
];

const initialEdges: Edge[] = [];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [history, setHistory] = React.useState<string[]>([]);

  const onConnect = useCallback(
  (params: Connection) => {
    setEdges((eds) => addEdge(params, eds));

    // find source node
    const sourceNode = nodes.find((n) => n.id === params.source);

    // update target node data
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === params.target) {
          return {
            ...node,
            data: {
              ...node.data,
              text: sourceNode?.data?.text || "",
            },
          };
        }
        return node;
      })
    );
  },
  [nodes, setNodes]
);

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}