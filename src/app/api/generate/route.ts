import { NextResponse } from "next/server";

import type { GameFiles } from "@/types/project.types";

function buildTemplateFromPrompt(prompt: string): GameFiles {
  const title = prompt.slice(0, 48) || "AI Arcade";

  return {
    html: `<main class="game-shell"><h1>${title}</h1><p class="hint">Use Arrow keys to move and avoid the orbs.</p><canvas id="game" width="720" height="420"></canvas><p id="status"></p></main>`,
    css: `
      :root { color-scheme: dark; }
      body {
        margin: 0;
        background: #0b0d10;
        color: #f8fafc;
      }
      .game-shell {
        min-height: 100vh;
        display: grid;
        place-items: center;
        gap: 12px;
        padding: 20px;
      }
      h1 {
        margin: 0;
        font: 700 30px/1.2 "Space Grotesk", system-ui;
      }
      .hint {
        margin: 0;
        font: 500 14px/1.2 ui-sans-serif;
        color: #a1a1aa;
      }
      canvas {
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 20px;
        background: #11161c;
      }
      #status { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #67e8f9; }
    `,
    js: `
      const canvas = document.getElementById("game");
      const ctx = canvas.getContext("2d");
      const status = document.getElementById("status");

      const player = { x: 360, y: 210, radius: 14, speed: 4 };
      const keys = new Set();
      const enemies = Array.from({ length: 8 }, (_, index) => ({
        x: 50 + index * 80,
        y: 40 + (index % 3) * 120,
        vx: (Math.random() > 0.5 ? 1 : -1) * (1.5 + Math.random() * 1.4),
        vy: (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.3),
        radius: 9,
      }));

      window.addEventListener("keydown", (event) => keys.add(event.key));
      window.addEventListener("keyup", (event) => keys.delete(event.key));

      let score = 0;
      let gameOver = false;

      function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

      function drawCircle(x, y, radius, color) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      function tick() {
        if (gameOver) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (keys.has("ArrowLeft")) player.x -= player.speed;
        if (keys.has("ArrowRight")) player.x += player.speed;
        if (keys.has("ArrowUp")) player.y -= player.speed;
        if (keys.has("ArrowDown")) player.y += player.speed;

        player.x = clamp(player.x, player.radius, canvas.width - player.radius);
        player.y = clamp(player.y, player.radius, canvas.height - player.radius);

        enemies.forEach((enemy) => {
          enemy.x += enemy.vx;
          enemy.y += enemy.vy;

          if (enemy.x < enemy.radius || enemy.x > canvas.width - enemy.radius) enemy.vx *= -1;
          if (enemy.y < enemy.radius || enemy.y > canvas.height - enemy.radius) enemy.vy *= -1;

          drawCircle(enemy.x, enemy.y, enemy.radius, "#fb923c");

          const dx = enemy.x - player.x;
          const dy = enemy.y - player.y;
          const distance = Math.hypot(dx, dy);

          if (distance < enemy.radius + player.radius) {
            gameOver = true;
            status.textContent = "Game over. Score: " + score + ". Reload preview or regenerate.";
          }
        });

        drawCircle(player.x, player.y, player.radius, "#22d3ee");

        score += 1;
        if (!gameOver) {
          status.textContent = "Score: " + score;
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    `,
  };
}

async function streamJson(value: unknown): Promise<ReadableStream<Uint8Array>> {
  const text = JSON.stringify(value);
  const encoder = new TextEncoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const chunks = text.match(/.{1,28}/g) ?? [text];

      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
        await new Promise((resolve) => setTimeout(resolve, 22));
      }

      controller.close();
    },
  });
}

export async function POST(req: Request) {
  try {
    const payload: unknown = await req.json();

    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const prompt = (payload as { prompt?: unknown; model?: unknown }).prompt;
    const model = (payload as { prompt?: unknown; model?: unknown }).model;

    if (typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    if (model !== undefined && typeof model !== "string") {
      return NextResponse.json({ error: "Invalid model identifier" }, { status: 400 });
    }

    const result = buildTemplateFromPrompt(prompt);
    const stream = await streamJson(result);

    return new Response(stream, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
