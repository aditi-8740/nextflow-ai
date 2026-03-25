"use client";
import { useState } from "react";
import { Handle, Position } from "reactflow";

export default function ImageNode() {
  const [image, setImage] = useState<string | null>(null);

  return (
    <div className="bg-white p-3 rounded-xl shadow-md w-60">
      <p className="font-bold text-sm mb-2">Image Node</p>

      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            setImage(URL.createObjectURL(file));
          }
        }}
      />

      {image && (
        <img src={image} className="mt-2 w-full h-24 object-cover rounded" />
      )}

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}