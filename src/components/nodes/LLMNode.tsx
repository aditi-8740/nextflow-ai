"use client";

import { Handle, Position } from "reactflow";
import { useState } from "react";
import { useEffect } from "react";

export default function LLMNode({ data }: { data : any}) {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const prompt = data?.text || "";

  const runLLM = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        throw new Error("API failed");
      }

      const dataRes = await res.json();
      setOutput(dataRes.result);

      // update node data globally
      if (data.onChange) {
        data.onChange(dataRes.result);
      }
      data.text = dataRes.result;

    } catch (error) {
      console.error(error);
      setOutput("Error running AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-3 rounded-xl shadow-md w-60">
      <p className="font-bold text-sm mb-2">LLM Node</p>

      <p className="text-xs mb-2 text-gray-500">
        Input: {prompt || "No input connected"}
      </p>

      <button
        onClick={runLLM}
        disabled={!data?.text || loading}
        className="bg-black text-white px-2 py-1 text-sm rounded"
      >
        {loading ? "Running..." : "Run"}
      </button>

      {output && (
        <p className="text-xs mt-2 border-t pt-2">
            {output}
        </p>
      )}

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}