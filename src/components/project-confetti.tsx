"use client";

import { useEffect, useRef } from "react";

const colors = ["#ffca61", "#f68175", "#68cfad", "#83aaff", "#c096f4"];
const airDrag = 1.45;
const terminalVelocity = 285;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function createParticles(width: number) {
  const horizontalSpread = Math.min(1, width / 450) * 1.15;
  return Array.from({ length: 48 }, (_, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const angle = randomBetween(0.38, 1.76);
    const speed = randomBetween(235, 455);

    return {
      x: width * (direction === 1 ? 0.19 : 0.81) + randomBetween(-7, 7),
      y: randomBetween(143, 164),
      velocityX: direction * Math.cos(angle) * speed * horizontalSpread,
      velocityY: -Math.sin(angle) * speed,
      width: randomBetween(4, 8),
      height: randomBetween(5, 10),
      color: colors[index % colors.length],
      delay: randomBetween(0, 0.12),
      lifetime: randomBetween(1.7, 2.25),
      rotation: randomBetween(0, Math.PI * 2),
      spin: randomBetween(-7, 7),
      flutter: randomBetween(5, 11),
    };
  });
}

export function ProjectConfetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    if (!canvas || !motionPreference.matches) return;

    const context = canvas.getContext("2d");
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!context || !width || !height) return;

    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.scale(pixelRatio, pixelRatio);

    const particles = createParticles(width);
    let startedAt: number | undefined;
    let frame: number;

    const draw = (now: number) => {
      startedAt ??= now;
      const elapsed = (now - startedAt) / 1000;
      let active = false;
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        const age = elapsed - particle.delay;
        if (age >= particle.lifetime) continue;
        active = true;
        if (age < 0) continue;

        // Air drag gradually slows the launch before gravity takes over.
        const travel = -Math.expm1(-airDrag * age) / airDrag;
        const sway = Math.sin(age * particle.flutter + particle.rotation);
        const x =
          particle.x +
          particle.velocityX * travel +
          sway * Math.min(age * 10, 12);
        const y =
          particle.y +
          particle.velocityY * travel +
          terminalVelocity * (age - travel);
        const opacity = Math.min(
          1,
          age / 0.06,
          (particle.lifetime - age) / 0.35,
          (height - y) / 32,
        );
        if (opacity <= 0) continue;

        context.save();
        context.globalAlpha = opacity;
        context.fillStyle = particle.color;
        context.translate(x, y);
        context.rotate(particle.rotation + particle.spin * age + sway * 0.24);
        context.scale(Math.cos(age * particle.flutter + particle.rotation), 1);
        context.fillRect(
          -particle.width / 2,
          -particle.height / 2,
          particle.width,
          particle.height,
        );
        context.restore();
      }

      if (active) frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
    };

    frame = requestAnimationFrame(draw);
    motionPreference.addEventListener("change", stop);
    return () => {
      motionPreference.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return <canvas ref={canvasRef} className="project-confetti" inert />;
}
