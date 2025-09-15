// src/services/nodes.ts
import { api, withBasicAuth } from "../api";

export type CreatePageInput = {
  title: string;
  body?: string;
};

export async function createPageNode(input: CreatePageInput) {
  const payload = {
    data: {
      type: "node--article",
      attributes: {
        title: input.title,
        ...(input.body
          ? { body: { value: input.body, format: "plain_text" } }
          : {}),
      },
    },
  };

  const res = await api.post("/jsonapi/node/article", payload, {
    headers: { "Content-Type": "application/vnd.api+json" },
    ...withBasicAuth(), // DEV ONLY
    // If you switch to cookie session auth later, also send X-CSRF-Token
  });

  return res.data;
}




