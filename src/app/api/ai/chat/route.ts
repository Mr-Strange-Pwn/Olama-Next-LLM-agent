
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1).max(8000)
    })
  ).min(1).max(20)
});

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const parsed = schema.safeParse(await request.json());
console.log(parsed)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid messages" },
      { status: 400 }
    );
  }

  const baseUrl =
    process.env.OLLAMA_BASE_URL ??
    "http://127.0.0.1:11434/v1";

  const model = process.env.OLLAMA_MODEL;

  if (!model) {
    return NextResponse.json(
      { error: "OLLAMA_MODEL is not configured" },
      { status: 503 }
    );
  }

  let upstream: Response;

  try {
    upstream = await fetch(
      `${baseUrl.replace(/\/$/, "")}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer ollama"
        },
        body: JSON.stringify({
          model,
          stream: true,
          messages: [
            {
              role: "system",
              content:
                "You are PulseBoard's business support copilot. Be concise, practical, and never claim access to workspace data unless explicitly provided."
            },
            ...parsed.data.messages
          ]
        }),
        signal: AbortSignal.timeout(120000)
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Cannot connect to local Ollama. Check that Ollama is running." },
      { status: 503 }
    );
  }

  if (!upstream.ok || !upstream.body) {
    return NextResponse.json(
      { error: "Ollama model request failed" },
      { status: 502 }
    );
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();

          if (done) break;

          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;

            const payload = line.slice(6).trim();

            if (payload === "[DONE]") continue;

            try {
              const chunk = JSON.parse(payload);
              const token = chunk.choices?.[0]?.delta?.content;

              if (typeof token === "string") {
                controller.enqueue(encoder.encode(token));
              }
            } catch {
              // Ignore malformed streaming chunks.
            }
          }
        }

        if (buffer.startsWith("data: ")) {
          const payload = buffer.slice(6).trim();

          if (payload && payload !== "[DONE]") {
            try {
              const chunk = JSON.parse(payload);
              const token = chunk.choices?.[0]?.delta?.content;

              if (typeof token === "string") {
                controller.enqueue(encoder.encode(token));
              }
            } catch {
              // Ignore incomplete final chunk.
            }
          }
        }
      } catch (error) {
        controller.error(error);
        return;
      }

      controller.close();
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform"
    }
  });
}
