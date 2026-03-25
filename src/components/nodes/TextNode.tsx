"use client";

import { Handle, Position } from "reactflow";

export default function TextNode({ data }: any) {
  return (
    <div className="bg-white p-3 rounded-xl shadow-md w-48">
      <p className="text-sm font-bold mb-2">Text Node</p>

      <textarea
        className="w-full border rounded p-1 text-sm"
        placeholder="Enter text..."
        onChange={(e) => data.text = e.target.value}
      />

      {/* Output handle */}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
