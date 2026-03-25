"use client";

import { Handle, Position } from "reactflow";

export default function OutputNode({ data }: { data: any }) {
  return (
    <div className="bg-green-100 p-3 rounded-xl shadow-md w-60">
      <p className="font-bold text-sm mb-2">Output Node</p>

      <p className="text-xs">
        {data?.text || "No output yet"}
      </p>

      <Handle type="target" position={Position.Left} />
    </div>
  );
}