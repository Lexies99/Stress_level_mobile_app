import React, { useEffect, useRef } from 'react';

/**
 * Animated Canvas Audio Waveform Visualizer
 * Reacts to active voice input / AI speech output with smooth neon frequencies
 */
export default function VoiceVisualizer({ isActive, isAI = false, audioLevels = [] }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;
      const barCount = audioLevels.length || 16;
      const barWidth = 4;
      const gap = (width - barCount * barWidth) / (barCount + 1);

      // Draw horizontal baseline glow
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();

      for (let i = 0; i < barCount; i++) {
        const level = audioLevels[i] || 0.1;
        const activeMultiplier = isActive ? 1.0 : 0.2;
        const barHeight = Math.max(4, level * (height * 0.7) * activeMultiplier);

        const x = gap + i * (barWidth + gap);
        const topY = centerY - barHeight / 2;

        const gradient = ctx.createLinearGradient(0, topY, 0, topY + barHeight);
        if (isAI) {
          gradient.addColorStop(0, '#a855f7');
          gradient.addColorStop(1, '#6366f1');
        } else {
          gradient.addColorStop(0, '#06b6d4');
          gradient.addColorStop(1, '#3b82f6');
        }

        ctx.fillStyle = gradient;
        ctx.shadowColor = isAI ? 'rgba(168, 85, 247, 0.5)' : 'rgba(6, 182, 212, 0.5)';
        ctx.shadowBlur = isActive ? 8 : 2;

        // Rounded rect bar
        ctx.beginPath();
        ctx.roundRect(x, topY, barWidth, barHeight, 3);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive, isAI, audioLevels]);

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <canvas
        ref={canvasRef}
        width={280}
        height={50}
        className="w-full max-w-[280px] h-[50px] rounded-xl bg-slate-900/40 border border-indigo-500/20 backdrop-blur-md"
      />
    </div>
  );
}
