import * as THREE from "three";

export type CodeSurface = {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
};

/** High-DPI logical canvas for razor-sharp BenCode UI rendering on both studio monitors. */
export const CODE_SURFACE = { width: 1280, height: 800, scale: 0.9 } as const;

const THREADS = [
  { name: "Upgrade 3D studio & avatar", meta: "1m", color: "#e3a857", active: true },
  { name: "Add BenCode to portfolio", meta: "Done", color: "#4ade80", active: false },
  { name: "Fix IPC symlink fallback", meta: "14m", color: "#60a5fa", active: false },
  { name: "Optimize Metal blur pass", meta: "1h", color: "#c084fc", active: false },
];

const AGENT_TASKS = [
  { title: "Run pnpm test & build", repo: "portfolio", status: "waiting", color: "#f59e0b" },
  { title: "Edit HumanDeveloper.tsx", repo: "portfolio", status: "working", color: "#60a5fa" },
  { title: "Verify GLSL shaders", repo: "bencode", status: "done", color: "#4ade80" },
];

const STREAM_LINES = [
  "Updated the 3D workstation with studio IBL and live BenCode UI:",
  "• HeroScene.tsx — baked Environment Lightformers for PBR metal & glass",
  "• Lamps.tsx — Fresnel volumetric beam + warm walnut desk bias strip",
  "• HumanDeveloper.tsx — Avaturn 52-bone rig with seated gestures",
  "All checks green: vitest 25/25 passed, eslint 0 warnings.",
];

const COMPOSER_PROMPT = "Polish the secondary diff view and verify 60 FPS...";

const DIFF_LINES = [
  { type: "ctx", num: "41", text: "export function HeroScene() {" },
  { type: "del", num: "42", text: "-  <ambientLight intensity={0.46} />" },
  { type: "add", num: "42", text: "+  <Environment resolution={256} frames={1}>" },
  { type: "add", num: "43", text: "+    <Lightformer color=\"#ffe0ad\" intensity={2.6} />" },
  { type: "add", num: "44", text: "+  </Environment>" },
  { type: "ctx", num: "45", text: "   <DeveloperRoom pointer={pointer} />" },
  { type: "del", num: "46", text: "-  <ContactShadows resolution={256} />" },
  { type: "add", num: "46", text: "+  <ContactShadows frames={1} resolution={512} />" },
];

const CHANGED_FILES = [
  { name: "HeroScene.tsx", dir: "three/", tag: "M", color: "#e3a857" },
  { name: "HumanDeveloper.tsx", dir: "three/", tag: "M", color: "#e3a857" },
  { name: "Lamps.tsx", dir: "hero/", tag: "M", color: "#e3a857" },
  { name: "benit-avatar.glb", dir: "models/", tag: "A", color: "#4ade80" },
];

function fillRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke?: string,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function drawPrimaryBenCode(ctx: CanvasRenderingContext2D, phase: number, caretVisible: boolean) {
  const W = CODE_SURFACE.width;
  const H = CODE_SURFACE.height;

  // Base BenCode obsidian surface
  ctx.fillStyle = "#111113";
  ctx.fillRect(0, 0, W, H);

  // Subtle warm top-center ambient glow
  const glow = ctx.createRadialGradient(W * 0.52, H * 0.35, 30, W * 0.52, H * 0.35, 580);
  glow.addColorStop(0, "rgba(227,168,87,0.065)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // === TOP TITLE BAR ===
  const topH = 54;
  ctx.fillStyle = "#151518";
  ctx.fillRect(0, 0, W, topH);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(0, topH, W, 1.5);

  // macOS traffic lights
  ["#e56b5e", "#e3a857", "#48b86b"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + i * 22, 27, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active BenCode thread tab
  fillRoundedRect(ctx, 272, 10, 290, 34, 8, "#221e1a", "rgba(227,168,87,0.35)");
  ctx.fillStyle = "#e3a857";
  ctx.beginPath();
  ctx.arc(292, 27, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 17px ui-sans-serif, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#f2ece4";
  ctx.fillText("Upgrade 3D studio & avatar", 308, 33);

  // Second inactive tab
  fillRoundedRect(ctx, 574, 10, 224, 34, 8, "rgba(255,255,255,0.03)");
  ctx.fillStyle = "#4ade80";
  ctx.beginPath();
  ctx.arc(592, 27, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "500 16px ui-sans-serif, -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillStyle = "#9c9892";
  ctx.fillText("Add BenCode project", 607, 33);

  // Top-right diff stat pill (+184 -42)
  fillRoundedRect(ctx, W - 134, 12, 114, 30, 7, "#1d1d21", "rgba(255,255,255,0.09)");
  ctx.font = "600 15px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillStyle = "#4ade80";
  ctx.fillText("+184", W - 120, 32);
  ctx.fillStyle = "#f87171";
  ctx.fillText("-42", W - 64, 32);

  // === LEFT NAVIGATOR SIDEBAR ===
  const sideW = 262;
  ctx.fillStyle = "#131316";
  ctx.fillRect(0, topH + 1, sideW, H - topH);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(sideW, topH, 1.5, H - topH);

  // Search box
  fillRoundedRect(ctx, 14, topH + 14, sideW - 28, 34, 7, "#1a1a1f", "rgba(255,255,255,0.08)");
  ctx.font = "15px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#7a7772";
  ctx.fillText("Search", 30, topH + 36);
  ctx.font = "13px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#615e59";
  ctx.fillText("⌘K", sideW - 46, topH + 36);

  // Projects header & active project row
  ctx.font = "600 13px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#77736e";
  ctx.fillText("PROJECTS", 18, topH + 76);

  fillRoundedRect(ctx, 14, topH + 86, sideW - 28, 34, 7, "rgba(227,168,87,0.1)");
  ctx.fillStyle = "#e3a857";
  ctx.beginPath();
  ctx.arc(29, topH + 103, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 15px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#f1ece4";
  ctx.fillText("benit-portfolio", 44, topH + 108);
  ctx.font = "13px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#4ade80";
  ctx.fillText("+184", sideW - 60, topH + 108);

  // Threads list
  ctx.font = "600 13px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#77736e";
  ctx.fillText("THREADS", 18, topH + 146);

  THREADS.forEach((th, idx) => {
    const y = topH + 158 + idx * 46;
    if (th.active) {
      fillRoundedRect(ctx, 12, y, sideW - 24, 38, 7, "#201e1c", "rgba(227,168,87,0.28)");
      ctx.fillStyle = "#e3a857";
      ctx.fillRect(12, y + 6, 3.5, 26);
    }
    ctx.fillStyle = th.color;
    ctx.beginPath();
    ctx.arc(28, y + 19, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = th.active
      ? "600 14.5px ui-sans-serif, -apple-system, sans-serif"
      : "14.5px ui-sans-serif, -apple-system, sans-serif";
    ctx.fillStyle = th.active ? "#f4efe8" : "#9d9891";
    ctx.fillText(th.name.slice(0, 21), 42, y + 24);
  });

  // Bottom Agents live panel in sidebar
  const agentsTop = H - 246;
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(12, agentsTop - 12, sideW - 24, 1.5);
  ctx.font = "600 13px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#8a857e";
  ctx.fillText("AGENTS", 18, agentsTop + 8);
  fillRoundedRect(ctx, sideW - 96, agentsTop - 7, 82, 22, 5, "rgba(227,168,87,0.18)");
  ctx.font = "600 12px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#f2bf74";
  ctx.fillText("1 waiting", sideW - 88, agentsTop + 8);

  // Waiting permission card (signature BenCode UI!)
  fillRoundedRect(ctx, 12, agentsTop + 22, sideW - 24, 86, 8, "#1b1815", "rgba(227,168,87,0.34)");
  ctx.font = "600 14px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#f2ece4";
  ctx.fillText("Run pnpm test & build", 24, agentsTop + 44);
  ctx.font = "12.5px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#d4a35d";
  ctx.fillText("Bash: pnpm test && build", 24, agentsTop + 64);

  const allowPulse = 0.85 + 0.15 * Math.sin(phase * 3.5);
  fillRoundedRect(ctx, 24, agentsTop + 74, 68, 24, 5, `rgba(227,145,58,${allowPulse.toFixed(2)})`);
  ctx.font = "600 13px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#160f07";
  ctx.fillText("Allow", 40, agentsTop + 90);
  fillRoundedRect(ctx, 100, agentsTop + 74, 62, 24, 5, "#252429");
  ctx.fillStyle = "#b8b3ac";
  ctx.fillText("Deny", 114, agentsTop + 90);

  // Other running agents
  AGENT_TASKS.slice(1).forEach((task, idx) => {
    const y = agentsTop + 124 + idx * 46;
    ctx.fillStyle = task.color;
    ctx.beginPath();
    ctx.arc(24, y + 8, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "500 14px ui-sans-serif, -apple-system, sans-serif";
    ctx.fillStyle = "#d4cfc8";
    ctx.fillText(task.title, 38, y + 13);
    ctx.font = "12.5px ui-monospace, Menlo, monospace";
    ctx.fillStyle = task.status === "done" ? "#4ade80" : "#8b8780";
    ctx.fillText(task.status === "done" ? "✓ Done" : "● Working...", 38, y + 31);
  });

  // === RIGHT INSPECTOR PANEL (Changes + Commit Graph) ===
  const inspW = 248;
  const inspX = W - inspW;
  ctx.fillStyle = "#131316";
  ctx.fillRect(inspX, topH + 1, inspW, H - topH);
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(inspX, topH, 1.5, H - topH);

  ctx.font = "600 15px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#ede8e1";
  ctx.fillText("Changes", inspX + 16, topH + 30);
  ctx.font = "13px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#8a857e";
  ctx.fillText("main", W - 54, topH + 30);

  // Commit button
  fillRoundedRect(ctx, inspX + 14, topH + 46, inspW - 28, 32, 7, "#28272c", "rgba(255,255,255,0.08)");
  ctx.font = "600 14px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#ded9d2";
  ctx.fillText("✓ Commit", inspX + 86, topH + 67);

  CHANGED_FILES.forEach((f, idx) => {
    const y = topH + 104 + idx * 36;
    ctx.font = "500 14px ui-monospace, Menlo, monospace";
    ctx.fillStyle = "#d4cfc8";
    ctx.fillText(f.name, inspX + 16, y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.tag, W - 26, y);
  });

  // Mini Git Graph at bottom right of inspector
  const graphTop = H - 220;
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(inspX + 14, graphTop - 16, inspW - 28, 1.5);
  ctx.font = "600 12.5px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#7a756f";
  ctx.fillText("GRAPH", inspX + 16, graphTop + 4);

  ctx.strokeStyle = "#5b8bd9";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(inspX + 24, graphTop + 26);
  ctx.lineTo(inspX + 24, H - 30);
  ctx.stroke();

  const commits = [
    "feat(3d): BenCode live UI",
    "feat(3d): realistic avatar",
    "feat(3d): IBL + GLSL beam",
    "feat: add BenCode project",
  ];
  commits.forEach((msg, idx) => {
    const y = graphTop + 32 + idx * 40;
    ctx.fillStyle = idx === 0 ? "#e3a857" : "#60a5fa";
    ctx.beginPath();
    ctx.arc(inspX + 24, y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "13px ui-sans-serif, -apple-system, sans-serif";
    ctx.fillStyle = idx === 0 ? "#f2ece4" : "#9c9790";
    ctx.fillText(msg, inspX + 40, y + 4);
  });

  // === CENTER CHAT CONVERSATION ===
  const chatX = sideW + 28;
  const chatW = inspX - sideW - 56;

  // User bubble (warm BenCode amber-brown pill aligned right)
  const bubbleW = Math.min(chatW * 0.78, 520);
  fillRoundedRect(ctx, chatX + chatW - bubbleW, topH + 28, bubbleW, 56, 16, "#4d2c15", "rgba(227,168,87,0.3)");
  ctx.font = "500 18px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#f7eee3";
  ctx.fillText("Upgrade the 3D scene & show BenCode live", chatX + chatW - bubbleW + 22, topH + 62);

  // Tool activity line with pulsing amber star/dot
  const actY = topH + 116;
  const pulseR = 5.5 + Math.sin(phase * 4.2) * 1.4;
  ctx.fillStyle = "#e3a857";
  ctx.beginPath();
  ctx.arc(chatX + 8, actY - 5, pulseR, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "500 16px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#b0a89f";
  ctx.fillText("Read 4 files · Edited 4 files · Ran pnpm test", chatX + 24, actY);

  // Streaming agent markdown reply
  const totalStreamChars = STREAM_LINES.join("\n").length;
  const streamCycle = phase % 11;
  const streamBudget =
    streamCycle > 7.5 ? totalStreamChars : Math.min(totalStreamChars, 55 + Math.floor(streamCycle * 42));

  let rem = streamBudget;
  let caretX = chatX;
  let caretY = actY + 42;
  ctx.font = "18px ui-sans-serif, -apple-system, sans-serif";

  STREAM_LINES.forEach((line, idx) => {
    if (rem <= 0) return;
    const y = actY + 44 + idx * 40;
    const visible = line.slice(0, rem);
    const isBullet = visible.startsWith("•");
    ctx.fillStyle = isBullet ? "#e8dec8" : "#ded9d1";
    if (idx === STREAM_LINES.length - 1) ctx.fillStyle = "#6ee7b7";
    ctx.fillText(visible, chatX + (isBullet ? 10 : 0), y);
    caretX = chatX + (isBullet ? 10 : 0) + ctx.measureText(visible).width;
    caretY = y;
    rem -= line.length + 1;
  });

  if (caretVisible && streamBudget < totalStreamChars) {
    ctx.fillStyle = "#ffd89b";
    ctx.fillRect(caretX + 4, caretY - 17, 4, 22);
  }

  // Signature BenCode "Changed 4 files" review card
  const cardY = actY + 266;
  fillRoundedRect(ctx, chatX, cardY, chatW, 64, 10, "#18181c", "rgba(227,168,87,0.28)");
  ctx.fillStyle = "#4ade80";
  ctx.beginPath();
  ctx.arc(chatX + 22, cardY + 32, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 17px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#f2ede6";
  ctx.fillText("Changed 4 files", chatX + 38, cardY + 38);
  ctx.font = "15px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#4ade80";
  ctx.fillText("+184", chatX + 188, cardY + 38);
  ctx.fillStyle = "#f87171";
  ctx.fillText("-42", chatX + 240, cardY + 38);

  // Card action buttons (Review / Keep)
  fillRoundedRect(ctx, chatX + chatW - 196, cardY + 15, 88, 34, 7, "rgba(227,168,87,0.16)", "rgba(227,168,87,0.45)");
  ctx.font = "600 14.5px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#f2c47d";
  ctx.fillText("Review", chatX + chatW - 177, cardY + 37);

  fillRoundedRect(ctx, chatX + chatW - 96, cardY + 15, 78, 34, 7, "#242429");
  ctx.fillStyle = "#d5d0c9";
  ctx.fillText("Keep", chatX + chatW - 75, cardY + 37);

  // === BOTTOM BENCODE COMPOSER ===
  const compY = H - 146;
  fillRoundedRect(ctx, chatX, compY, chatW, 122, 12, "#17171b", "rgba(255,255,255,0.12)");
  ctx.font = "14px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#8c8780";
  ctx.fillText("Current checkout   main", chatX + 18, compY + 26);

  // Typing follow-up prompt inside BenCode composer
  const promptChars = Math.min(COMPOSER_PROMPT.length, Math.floor(((phase + 3.2) % 9) * 9));
  const promptText = COMPOSER_PROMPT.slice(0, promptChars);
  ctx.font = "17px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#ece7e0";
  ctx.fillText(promptText || "Ask, build, / for commands, @ for references...", chatX + 18, compY + 62);
  if (caretVisible && promptText.length > 0) {
    const pw = ctx.measureText(promptText).width;
    ctx.fillStyle = "#e3a857";
    ctx.fillRect(chatX + 20 + pw, compY + 46, 3, 21);
  }

  // Composer footer pills (model + supervised mode + send arrow)
  fillRoundedRect(ctx, chatX + 16, compY + 82, 174, 28, 6, "#211f1d", "rgba(227,168,87,0.28)");
  ctx.fillStyle = "#e3a857";
  ctx.beginPath();
  ctx.arc(chatX + 32, compY + 96, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 13.5px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#e5dfd6";
  ctx.fillText("claude-opus-4-6", chatX + 45, compY + 101);

  fillRoundedRect(ctx, chatX + 200, compY + 82, 112, 28, 6, "#202025");
  ctx.fillStyle = "#b5b0a8";
  ctx.fillText("Supervised", chatX + 214, compY + 101);

  fillRoundedRect(ctx, chatX + chatW - 44, compY + 80, 30, 30, 7, "#b86b2a");
  ctx.font = "700 18px ui-sans-serif, sans-serif";
  ctx.fillStyle = "#fff5e6";
  ctx.fillText("↑", chatX + chatW - 34, compY + 101);
}

function drawSecondaryBenCodeReview(ctx: CanvasRenderingContext2D, phase: number) {
  const W = CODE_SURFACE.width;
  const H = CODE_SURFACE.height;

  ctx.fillStyle = "#101013";
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.68, H * 0.4, 30, W * 0.68, H * 0.4, 580);
  glow.addColorStop(0, "rgba(137,168,219,0.08)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Header bar: BenCode Turn Review
  ctx.fillStyle = "#151519";
  ctx.fillRect(0, 0, W, 60);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(0, 60, W, 1.5);

  ctx.fillStyle = "#e3a857";
  ctx.beginPath();
  ctx.arc(32, 30, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 20px ui-sans-serif, -apple-system, sans-serif";
  ctx.fillStyle = "#f0ebe3";
  ctx.fillText("BenCode Review — HeroScene.tsx", 52, 37);

  ctx.font = "600 18px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#4ade80";
  ctx.fillText("+4", W - 118, 37);
  ctx.fillStyle = "#f87171";
  ctx.fillText("-2", W - 64, 37);

  // Diff viewer lines
  const diffTop = 86;
  const rowH = 48;
  DIFF_LINES.forEach((line, idx) => {
    const y = diffTop + idx * rowH;
    if (line.type === "add") {
      ctx.fillStyle = "rgba(74,222,128,0.12)";
      ctx.fillRect(20, y - 30, W - 40, rowH - 4);
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(20, y - 30, 4, rowH - 4);
    } else if (line.type === "del") {
      ctx.fillStyle = "rgba(248,113,113,0.12)";
      ctx.fillRect(20, y - 30, W - 40, rowH - 4);
      ctx.fillStyle = "#f87171";
      ctx.fillRect(20, y - 30, 4, rowH - 4);
    }
    ctx.font = "20px ui-monospace, Menlo, monospace";
    ctx.fillStyle = "#5c5853";
    ctx.fillText(line.num, 36, y);

    ctx.font = "23px ui-monospace, Menlo, monospace";
    ctx.fillStyle = line.type === "add" ? "#bbf7d0" : line.type === "del" ? "#fecaca" : "#c7c2ba";
    ctx.fillText(line.text, 84, y);
  });

  // Integrated BenCode Terminal + Live GPU Meter at bottom
  const termTop = 492;
  ctx.fillStyle = "#0b0b0e";
  ctx.fillRect(0, termTop, W, H - termTop);
  ctx.fillStyle = "rgba(255,255,255,0.09)";
  ctx.fillRect(0, termTop, W, 2);

  ctx.font = "600 17px ui-monospace, Menlo, monospace";
  ctx.fillStyle = "#e3a857";
  ctx.fillText("TERMINAL · bencode-pty", 28, termTop + 34);
  ctx.fillStyle = "#6ee7b7";
  ctx.fillText("● 60 FPS · Metal", W - 210, termTop + 34);

  const termLines = [
    { text: "$ pnpm test && pnpm build", color: "#d4cfc8" },
    { text: "✓ 3 test files · 25 passed (310ms)", color: "#4ade80" },
    { text: "✓ Next.js 16.5 Turbopack · 19 static pages", color: "#93c5fd" },
    { text: "✓ BenCode agent turn verified · 0 errors", color: "#f0c283" },
  ];
  termLines.forEach((line, idx) => {
    ctx.font = "21px ui-monospace, Menlo, monospace";
    ctx.fillStyle = line.color;
    ctx.fillText(line.text, 28, termTop + 80 + idx * 44);
  });

  // Live GPU throughput bars on bottom right
  const barBaseX = W - 320;
  const barBaseY = H - 36;
  for (let i = 0; i < 10; i++) {
    const val = 0.28 + 0.66 * (0.5 + 0.5 * Math.sin(phase * 2.4 + i * 0.7));
    const bh = Math.round(val * 145);
    ctx.fillStyle = i > 6 ? "#e3a857" : "#4b6a96";
    ctx.fillRect(barBaseX + i * 28, barBaseY - bh, 18, bh);
  }
}

export function drawCodeSurface(
  surface: CodeSurface,
  compact: boolean,
  _charBudget: number,
  caretVisible: boolean,
  phase = 0,
) {
  const { context } = surface;
  context.clearRect(0, 0, CODE_SURFACE.width, CODE_SURFACE.height);
  if (compact) {
    drawSecondaryBenCodeReview(context, phase);
  } else {
    drawPrimaryBenCode(context, phase, caretVisible);
  }
  surface.texture.needsUpdate = true;
}

export function createCodeTexture(compact: boolean): CodeSurface | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(CODE_SURFACE.width * CODE_SURFACE.scale);
  canvas.height = Math.round(CODE_SURFACE.height * CODE_SURFACE.scale);
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.scale(CODE_SURFACE.scale, CODE_SURFACE.scale);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 4;

  const surface = { canvas, context, texture };
  drawCodeSurface(surface, compact, 0, true, 0);
  return surface;
}
