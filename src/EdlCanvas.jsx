// Animated close-up of Curiosity's entry, descent and landing, drawn on a canvas.
// The camera follows the spacecraft: the sky darkens or brightens with height, the ground rises
// into view, and each stage animates its own event (plasma, masses, parachute, heat shield,
// backshell, rockets, sky crane, touchdown). With reduced motion, each stage is drawn as a still.
import { useEffect, useRef } from "react";

const W = 720;
const H = 360;
const CX = W * 0.46;
const TRANSITION_MS = 2400;

// Per-stage scene values, in the same order as edlEvents.
const SKY = [1, 0.9, 0.72, 0.56, 0.44, 0.3, 0.18, 0.06, 0]; // 1 = edge of space, 0 = ground
const GROUND = [0, 0, 0, 0, 12, 40, 92, 132, 140]; // ground height in px at the bottom of the scene
const STREAK = [10, 7, 5, 2.4, 1.6, 1.3, 0.7, 0.15, 0]; // speed of the passing air streaks

const SCENES = [
  "The capsule meets the top of the atmosphere, tilted slightly so it can steer, with the heat shield facing forward.",
  "Hot glowing gas wraps the heat shield as the air brakes the capsule.",
  "Six small masses fly off the capsule so it straightens up before the parachute opens.",
  "The parachute bursts open above the capsule and the air streaks slow down.",
  "The heat shield drops away below, uncovering the rover and its descent stage.",
  "The descent stage and rover fall out of the backshell, which drifts away with the parachute. The rockets light.",
  "Eight rockets slow the descent stage as the floor of Gale crater comes up from below.",
  "The descent stage hovers and lowers the rover on cables. The rocket blast stirs up dust.",
  "The rover's wheels touch the ground, the cables are cut and the descent stage flies away to crash at a safe distance.",
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeInOut = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const mix = (c1, c2, t) => c1.map((v, i) => Math.round(lerp(v, c2[i], t)));
const rgb = (c, a = 1) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
const stageValue = (list, stage, p) =>
  stage === 0 ? list[0] : lerp(list[stage - 1], list[stage], ease(p));

// Pseudo-random but fixed scatter so frames don't flicker.
const rand = (seed) => {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const STARS = Array.from({ length: 70 }, (_, i) => [
  rand(i + 1) * W,
  rand(i + 50) * H * 0.85,
  0.5 + rand(i + 99) * 1.2,
]);
const STREAKS = Array.from({ length: 34 }, (_, i) => [
  rand(i + 200) * W,
  rand(i + 300) * H,
  10 + rand(i + 400) * 30,
]);
const ROCKS = Array.from({ length: 26 }, (_, i) => [
  rand(i + 500),
  rand(i + 600),
  1.5 + rand(i + 700) * 4,
]);

function drawSky(ctx, sky, t, motion) {
  const top = mix([196, 128, 84], [8, 10, 26], sky);
  const bottom = mix([226, 170, 118], [26, 22, 48], sky);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgb(top));
  g.addColorStop(1, rgb(bottom));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const starAlpha = clamp((sky - 0.35) / 0.65);
  if (starAlpha > 0) {
    STARS.forEach(([x, y, r], i) => {
      const twinkle = motion ? 0.7 + 0.3 * Math.sin(t / 600 + i) : 1;
      ctx.fillStyle = `rgba(255, 255, 255, ${starAlpha * twinkle * 0.8})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

function drawStreaks(ctx, speed, t, sky, motion) {
  if (speed <= 0.05) return;
  ctx.strokeStyle =
    sky > 0.5 ? "rgba(255, 220, 190, 0.35)" : "rgba(255, 245, 230, 0.45)";
  ctx.lineWidth = 1.2;
  const shift = motion ? (t / 16) * speed : 0;
  STREAKS.forEach(([x, y, len]) => {
    const yy = (((y - shift) % H) + H) % H;
    const l = len * clamp(speed / 4, 0.3, 2.2);
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.lineTo(x - l * 0.12, yy + l);
    ctx.stroke();
  });
}

function drawGround(ctx, height, t) {
  if (height <= 0.5) return;
  const gy = H - height;
  // Mount Sharp on the horizon
  ctx.fillStyle = "rgba(150, 86, 52, 0.85)";
  ctx.beginPath();
  ctx.moveTo(W * 0.48, gy);
  ctx.quadraticCurveTo(W * 0.72, gy - height * 0.55, W * 0.98, gy);
  ctx.closePath();
  ctx.fill();
  // crater rim
  ctx.fillStyle = "rgba(128, 70, 40, 0.9)";
  ctx.beginPath();
  ctx.moveTo(0, gy);
  ctx.quadraticCurveTo(W * 0.12, gy - height * 0.22, W * 0.3, gy);
  ctx.closePath();
  ctx.fill();
  const g = ctx.createLinearGradient(0, gy, 0, H);
  g.addColorStop(0, "rgb(168, 92, 52)");
  g.addColorStop(1, "rgb(104, 52, 30)");
  ctx.fillStyle = g;
  ctx.fillRect(0, gy, W, height);
  ctx.fillStyle = "rgba(70, 34, 20, 0.55)";
  ROCKS.forEach(([rx, ry, r]) => {
    const y = gy + 4 + ry * (height - 6);
    if (y < H) {
      ctx.beginPath();
      ctx.ellipse(
        rx * W,
        y,
        r * (height / 140 + 0.4),
        r * 0.5 * (height / 140 + 0.4),
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  });
  return t;
}

function drawPlasma(ctx, x, y, rot, glow, t, motion) {
  if (glow <= 0.01) return;
  const flicker = motion
    ? 0.85 + 0.15 * Math.sin(t / 45) * Math.sin(t / 73)
    : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const r = 70 * glow * flicker;
  const g = ctx.createRadialGradient(0, 22, 4, 0, 22, r + 20);
  g.addColorStop(0, `rgba(255, 250, 225, ${0.95 * glow})`);
  g.addColorStop(0.3, `rgba(255, 190, 90, ${0.75 * glow})`);
  g.addColorStop(0.7, `rgba(240, 90, 40, ${0.35 * glow})`);
  g.addColorStop(1, "rgba(200, 40, 20, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 22, r + 20, r * 0.75 + 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // wake trailing up behind the capsule
  const trail = ctx.createLinearGradient(0, 0, 0, -200);
  trail.addColorStop(0, `rgba(255, 170, 90, ${0.45 * glow})`);
  trail.addColorStop(1, "rgba(255, 120, 60, 0)");
  ctx.fillStyle = trail;
  ctx.beginPath();
  ctx.moveTo(-40, 14);
  ctx.quadraticCurveTo(-30, -120, -14 * flicker, -210);
  ctx.lineTo(14 * flicker, -210);
  ctx.quadraticCurveTo(30, -120, 40, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBackshell(ctx, x, y, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = "rgb(226, 230, 236)";
  ctx.strokeStyle = "rgb(70, 78, 96)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-40, 14);
  ctx.lineTo(-14, -26);
  ctx.lineTo(14, -26);
  ctx.lineTo(40, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgb(190, 196, 206)";
  ctx.fillRect(-10, -34, 20, 9);
  ctx.strokeRect(-10, -34, 20, 9);
  ctx.restore();
}

function drawShield(ctx, x, y, rot, heat) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = rgb(mix([120, 80, 60], [255, 150, 70], heat));
  ctx.strokeStyle = "rgb(60, 40, 32)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-42, 14);
  ctx.quadraticCurveTo(0, 34, 42, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawChute(ctx, x, y, deploy, t, motion, tilt = 0) {
  if (deploy <= 0.01) return;
  const sway = motion ? Math.sin(t / 700) * 3 : 0;
  const cx = x + sway + tilt;
  const cy = y - 60 - 70 * deploy;
  const w = 26 + 70 * deploy;
  const h = 14 + 34 * deploy;
  ctx.strokeStyle = "rgba(230, 230, 230, 0.8)";
  ctx.lineWidth = 1;
  [-1, -0.5, 0, 0.5, 1].forEach((k) => {
    ctx.beginPath();
    ctx.moveTo(x + k * 8, y - 34);
    ctx.lineTo(cx + k * w * 0.95, cy);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(cx - w, cy);
  ctx.quadraticCurveTo(cx, cy - h * 2, cx + w, cy);
  ctx.quadraticCurveTo(cx, cy - h * 0.6, cx - w, cy);
  ctx.closePath();
  const g = ctx.createLinearGradient(cx - w, 0, cx + w, 0);
  for (let i = 0; i <= 8; i += 1)
    g.addColorStop(i / 8, i % 2 ? "rgb(240, 240, 240)" : "rgb(214, 92, 60)");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = "rgba(80, 40, 30, 0.6)";
  ctx.stroke();
  ctx.fillStyle = "rgba(20, 20, 30, 0.5)";
  ctx.beginPath();
  ctx.ellipse(
    cx,
    cy - h * 1.08,
    5 * deploy + 1,
    2.5 * deploy + 1,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();
}

function drawRover(ctx, x, y) {
  // y is the bottom of the wheels
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "rgb(60, 66, 80)";
  ctx.lineWidth = 1.5;
  ctx.fillStyle = "rgb(236, 238, 242)";
  ctx.fillRect(-24, -24, 48, 12);
  ctx.strokeRect(-24, -24, 48, 12);
  ctx.fillStyle = "rgb(200, 205, 214)";
  ctx.fillRect(10, -38, 4, 14); // mast
  ctx.fillRect(6, -42, 12, 5); // head
  ctx.beginPath();
  ctx.moveTo(-22, -12);
  ctx.lineTo(-20, -6);
  ctx.moveTo(0, -12);
  ctx.lineTo(0, -6);
  ctx.moveTo(22, -12);
  ctx.lineTo(20, -6);
  ctx.stroke();
  ctx.fillStyle = "rgb(50, 54, 66)";
  [-20, 0, 20].forEach((wx) => {
    ctx.beginPath();
    ctx.arc(wx, -5, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawDescentStage(ctx, x, y, flame, t, motion, tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  if (flame > 0.01) {
    [-30, -18, 18, 30].forEach((fx, i) => {
      const f = motion ? 0.8 + 0.2 * Math.sin(t / 30 + i * 2) : 1;
      const len = (20 + 18 * f) * flame;
      const g = ctx.createLinearGradient(0, 8, 0, 8 + len);
      g.addColorStop(0, "rgba(255, 255, 240, 0.95)");
      g.addColorStop(0.4, "rgba(255, 190, 90, 0.8)");
      g.addColorStop(1, "rgba(255, 110, 40, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(fx - 4, 8);
      ctx.lineTo(fx + 4, 8);
      ctx.lineTo(fx + (fx > 0 ? 6 : -6), 8 + len);
      ctx.closePath();
      ctx.fill();
    });
  }
  ctx.fillStyle = "rgb(214, 196, 120)";
  ctx.strokeStyle = "rgb(80, 70, 40)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-36, -4);
  ctx.lineTo(36, -4);
  ctx.lineTo(28, 6);
  ctx.lineTo(-28, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgb(160, 160, 170)";
  [-30, -18, 18, 30].forEach((fx) => ctx.fillRect(fx - 3, 5, 6, 4));
  ctx.fillStyle = "rgb(220, 220, 228)";
  ctx.beginPath();
  ctx.arc(-14, -8, 5, 0, Math.PI * 2);
  ctx.arc(14, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDust(ctx, x, gy, amount, t, motion) {
  if (amount <= 0.01) return;
  for (let i = 0; i < 18; i += 1) {
    const drift = motion ? ((t / 20 + i * 37) % 80) / 80 : 0.5;
    const side = i % 2 ? 1 : -1;
    const dx = side * (20 + drift * 120 * amount + rand(i + 900) * 20);
    const dy = -drift * 26 * amount - rand(i + 950) * 8;
    ctx.fillStyle = `rgba(190, 130, 90, ${0.35 * amount * (1 - drift * 0.7)})`;
    ctx.beginPath();
    ctx.arc(x + dx, gy + dy, 6 + drift * 14 * amount, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMasses(ctx, x, y, p) {
  if (p <= 0 || p >= 1) return;
  ctx.fillStyle = "rgb(120, 126, 140)";
  for (let i = 0; i < 6; i += 1) {
    const side = i < 3 ? -1 : 1;
    const k = (i % 3) - 1;
    const d = ease(p) * (60 + i * 10);
    const mx = x + side * (30 + d);
    const my = y - 6 + k * 8 - d * 0.35 - p * p * 40;
    ctx.fillRect(mx - 3, my - 3, 7, 6);
  }
}

function drawAltimeter(ctx, sky) {
  const x = W - 34;
  const top = 34;
  const bottom = H - 26;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, top);
  ctx.lineTo(x, bottom);
  ctx.stroke();
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "right";
  ctx.fillText("125 km", x - 8, top + 4);
  ctx.fillText("ground", x - 8, bottom + 4);
  const my = lerp(bottom, top, sky);
  ctx.fillStyle = "rgb(255, 196, 90)";
  ctx.beginPath();
  ctx.moveTo(x + 2, my);
  ctx.lineTo(x + 12, my - 6);
  ctx.lineTo(x + 12, my + 6);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.translate(x + 22, (top + bottom) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
  ctx.fillText("height, not to scale", 0, 0);
  ctx.restore();
}

function drawScene(ctx, stage, pRaw, t, motion) {
  const p = clamp(pRaw);
  const sky = stageValue(SKY, stage, p);
  const ground = stageValue(GROUND, stage, p);
  const streak = stageValue(STREAK, stage, p);
  const gy = H - ground;
  drawSky(ctx, sky, t, motion);
  drawStreaks(ctx, streak, t, sky, motion);
  drawGround(ctx, ground, t);

  const bob = motion ? Math.sin(t / 500) * 2 : 0;
  // drop the camera's subject lower while the parachute is out so the canopy fits
  const chuteDrop = stage === 3 ? ease(p) * 40 : stage === 4 ? 40 : stage === 5 ? 40 * (1 - ease(p)) : 0;
  const cy = 170 + chuteDrop + bob;
  const tilt = stage < 2 ? 0.32 : stage === 2 ? lerp(0.32, 0, easeInOut(p)) : 0;

  // Capsule stages 0 to 4
  if (stage <= 4) {
    const glow =
      stage === 0
        ? 0.35 * ease(p)
        : stage === 1
          ? 1
          : stage === 2
            ? 0.3 * (1 - ease(p))
            : 0;
    const heat = stage <= 1 ? 1 : stage === 2 ? 0.6 * (1 - p) : 0;
    drawChute(
      ctx,
      CX,
      cy,
      stage === 3 ? ease(p * 1.4) : stage === 4 ? 1 : 0,
      t,
      motion,
    );
    drawPlasma(ctx, CX, cy, tilt, glow, t, motion);
    if (stage === 4) {
      // the rover and descent stage now visible inside the open bottom
      drawDescentStage(ctx, CX, cy + 4, 0, t, motion);
      drawRover(ctx, CX, cy + 38);
    }
    drawBackshell(ctx, CX, cy, tilt);
    if (stage < 4) drawShield(ctx, CX, cy, tilt, heat);
    else
      drawShield(ctx, CX + p * 30, cy + ease(p) * 200 + p * p * 60, p * 0.9, 0);
    if (stage === 2) drawMasses(ctx, CX, cy, p);
  }

  // Backshell separation
  if (stage === 5) {
    const up = easeInOut(p);
    drawChute(ctx, CX + up * 90, cy - up * 170, 1, t, motion);
    drawBackshell(ctx, CX + up * 90, cy - up * 170, up * 0.25);
    const fall = ease(p) * 26;
    const flame = clamp((p - 0.45) / 0.3);
    drawDescentStage(ctx, CX, cy + 4 + fall, flame, t, motion);
    drawRover(ctx, CX, cy + 38 + fall);
  }

  // Powered descent, sky crane and touchdown
  if (stage >= 6) {
    const dsY = stage === 6 ? lerp(cy + 30, 150, ease(p)) : 150 + bob * 0.5;
    let bridle = 0;
    let flame = 1;
    let dsX = CX;
    let dsTilt = 0;
    let roverBottom;
    if (stage === 6) roverBottom = dsY + 34;
    if (stage === 7) {
      bridle = ease(p) * (gy - 6 - (dsY + 34));
      roverBottom = dsY + 34 + bridle;
    }
    if (stage === 8) {
      roverBottom = gy;
      const cut = clamp((p - 0.25) / 0.2);
      const fly = clamp((p - 0.35) / 0.65);
      dsX = CX - easeInOut(fly) * 260;
      const dsYFly = dsY - easeInOut(fly) * 120;
      dsTilt = -0.5 * clamp(fly * 3);
      flame = 1 - fly * 0.2;
      if (cut < 1) {
        ctx.strokeStyle = "rgba(240, 240, 240, 0.85)";
        ctx.lineWidth = 1;
        [-12, 0, 12].forEach((k) => {
          ctx.beginPath();
          ctx.moveTo(CX + k * 0.5, dsY + 6);
          ctx.lineTo(CX + k, roverBottom - 24);
          ctx.stroke();
        });
      }
      drawDust(ctx, CX, gy, clamp(0.9 - p), t, motion);
      drawRover(ctx, CX, roverBottom);
      drawDescentStage(ctx, dsX, dsYFly, flame, t, motion, dsTilt);
      drawAltimeter(ctx, sky);
      return;
    }
    if (bridle > 1) {
      ctx.strokeStyle = "rgba(240, 240, 240, 0.85)";
      ctx.lineWidth = 1;
      [-12, 0, 12].forEach((k) => {
        ctx.beginPath();
        ctx.moveTo(CX + k * 0.5, dsY + 6);
        ctx.lineTo(CX + k, roverBottom - 24);
        ctx.stroke();
      });
    }
    const dustAmount =
      stage === 6 ? clamp((ground - 70) / 60) * 0.5 : 0.5 + 0.5 * ease(p);
    drawDust(ctx, CX, gy, dustAmount, t, motion);
    drawRover(ctx, CX, roverBottom);
    drawDescentStage(ctx, dsX, dsY, flame, t, motion, dsTilt);
  }

  drawAltimeter(ctx, sky);
}

export default function EdlCanvas({ active, label }) {
  const canvasRef = useRef(null);
  const state = useRef({
    stage: active,
    start: 0,
    visible: true,
    motion: true,
    frame: 0,
    ctx: null,
  });

  // Restart the stage animation when the stage changes.
  useEffect(() => {
    state.current.stage = active;
    state.current.start = performance.now();
    if (!state.current.motion && state.current.ctx)
      drawScene(state.current.ctx, active, 1, 0, false);
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const s = state.current;
    s.ctx = ctx;
    const media = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    s.motion = !(media && media.matches);

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || W;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round((width * H * ratio) / W);
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    };

    const tick = (now) => {
      s.frame = 0;
      const p = s.motion ? (now - s.start) / TRANSITION_MS : 1;
      drawScene(ctx, s.stage, p, now, s.motion);
      if (s.motion && s.visible) s.frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!s.frame) s.frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (s.frame) cancelAnimationFrame(s.frame);
      s.frame = 0;
    };
    const redraw = () => {
      size();
      if (s.motion && s.visible) start();
      else drawScene(ctx, s.stage, 1, 0, false);
    };

    s.start = performance.now() - TRANSITION_MS; // first view shows the stage settled
    size();
    redraw();

    const onMotion = () => {
      s.motion = !media.matches;
      stop();
      redraw();
    };
    media?.addEventListener?.("change", onMotion);

    const resize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => redraw())
        : null;
    resize?.observe(canvas);

    // Only animate while the scene is on screen, to keep the page light.
    const seen =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            s.visible = entry.isIntersecting;
            if (s.visible && s.motion) start();
            else stop();
          })
        : null;
    seen?.observe(canvas);

    return () => {
      stop();
      resize?.disconnect();
      seen?.disconnect();
      media?.removeEventListener?.("change", onMotion);
    };
  }, []);

  return (
    <figure className="space-edl-scene">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        role="img"
        aria-label={`Animated view, ${label}: ${SCENES[active] || ""}`}
      >
        {SCENES[active]}
      </canvas>
      <figcaption>
        Animated close-up: the camera rides with the spacecraft. Drawn for
        explanation, not to scale.
      </figcaption>
    </figure>
  );
}
