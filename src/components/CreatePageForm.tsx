// src/components/CreatePageForm.tsx
import { useState } from "react";
import { createPageNode } from "../services/nodes";
import '../index.css'

export default function CreatePageForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle"|"saving"|"ok"|"err">("idle");
  const [msg, setMsg] = useState<string>("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("saving");
    setMsg("");
    try {
      const created = await createPageNode({ title, body });
      setStatus("ok");
      setMsg(`Created node id=${created?.data?.id}`);
      setTitle("");
      setBody("");
    } catch (e: any) {
      setStatus("err");
      const code = e?.response?.status;
      const detail =
        e?.response?.data?.errors?.[0]?.detail ||
        e?.message ||
        "Unknown error";
      setMsg(`Failed (${code ?? "?"}): ${detail}`);
      console.error("Create failed:", e?.response ?? e);
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 520, margin: "2rem auto" }}>
      <h2>Create Articles</h2>
      <label>
        Title
        <input
          className="border p-2 w-full"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </label>
      <label>
        Body
        <textarea
          className="border p-2 w-full"
          rows={6}
          value={body}
          onChange={e => setBody(e.target.value)}
        />
      </label>
      <button
        className="bg-black text-white px-4 py-2 rounded mt-3"
        disabled={status === "saving"}
      >
        {status === "saving" ? "Saving…" : "Create"}
      </button>
      {status !== "idle" && (
        <p style={{ marginTop: 12, color: status === "err" ? "crimson" : "green" }}>
          {msg}
        </p>
      )}
    </form>
  );
}
