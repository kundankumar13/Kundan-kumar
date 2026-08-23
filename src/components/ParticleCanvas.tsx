import React, { useEffect, useRef } from 'react';
import { ThemeColor, ThemeMode } from '../types';

interface ParticleCanvasProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

interface TechNode {
  x: number;
  y: number;
  z: number; // 3D depth coordinate
  vx: number;
  vy: number;
  vz: number;
  baseRadius: number;
  color: string;
  alpha: number;
  label?: string; // code snippet or binary/tech symbol
  isSymbol: boolean;
  pulseSpeed: number;
  pulseOffset: number;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ themeColor, themeMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; radius: number; isHovering: boolean }>({
    x: -1000,
    y: -1000,
    radius: 180,
    isHovering: false,
  });

  const getThemePalette = (color: ThemeColor, mode: ThemeMode) => {
    const isDark = mode === 'dark';
    switch (color) {
      case 'purple':
        return {
          particle: isDark ? '168, 85, 247' : '147, 51, 234',
          accent: isDark ? '236, 72, 153' : '192, 38, 211',
          line: isDark ? '168, 85, 247' : '147, 51, 234',
          blob1: isDark ? 'rgba(147, 51, 234, 0.16)' : 'rgba(168, 85, 247, 0.08)',
          blob2: isDark ? 'rgba(236, 72, 153, 0.12)' : 'rgba(236, 72, 153, 0.06)',
          grid: isDark ? 'rgba(168, 85, 247, 0.05)' : 'rgba(147, 51, 234, 0.04)',
        };
      case 'emerald':
        return {
          particle: isDark ? '16, 185, 129' : '5, 150, 105',
          accent: isDark ? '6, 182, 212' : '13, 148, 136',
          line: isDark ? '16, 185, 129' : '5, 150, 105',
          blob1: isDark ? 'rgba(16, 185, 129, 0.14)' : 'rgba(16, 185, 129, 0.07)',
          blob2: isDark ? 'rgba(6, 182, 212, 0.12)' : 'rgba(6, 182, 212, 0.05)',
          grid: isDark ? 'rgba(16, 185, 129, 0.05)' : 'rgba(5, 150, 105, 0.04)',
        };
      case 'amber':
        return {
          particle: isDark ? '245, 158, 11' : '217, 119, 6',
          accent: isDark ? '239, 68, 68' : '234, 88, 12',
          line: isDark ? '245, 158, 11' : '217, 119, 6',
          blob1: isDark ? 'rgba(245, 158, 11, 0.14)' : 'rgba(245, 158, 11, 0.07)',
          blob2: isDark ? 'rgba(239, 68, 68, 0.11)' : 'rgba(239, 68, 68, 0.05)',
          grid: isDark ? 'rgba(245, 158, 11, 0.05)' : 'rgba(217, 119, 6, 0.04)',
        };
      case 'blue':
        return {
          particle: isDark ? '59, 130, 246' : '37, 99, 235',
          accent: isDark ? '14, 165, 233' : '2, 132, 199',
          line: isDark ? '59, 130, 246' : '37, 99, 235',
          blob1: isDark ? 'rgba(59, 130, 246, 0.16)' : 'rgba(59, 130, 246, 0.08)',
          blob2: isDark ? 'rgba(14, 165, 233, 0.12)' : 'rgba(14, 165, 233, 0.06)',
          grid: isDark ? 'rgba(59, 130, 246, 0.05)' : 'rgba(37, 99, 235, 0.04)',
        };
      case 'cyan':
      default:
        return {
          particle: isDark ? '6, 182, 212' : '8, 145, 178',
          accent: isDark ? '99, 102, 241' : '79, 70, 229',
          line: isDark ? '6, 182, 212' : '8, 145, 178',
          blob1: isDark ? 'rgba(6, 182, 212, 0.16)' : 'rgba(6, 182, 212, 0.08)',
          blob2: isDark ? 'rgba(99, 102, 241, 0.13)' : 'rgba(99, 102, 241, 0.06)',
          grid: isDark ? 'rgba(6, 182, 212, 0.05)' : 'rgba(8, 145, 178, 0.04)',
        };
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = getThemePalette(themeColor, themeMode);

    // Code & Tech symbols for 3D system floating elements
    const techSymbols = [
      '0', '1', '{ }', '</>', 'const', 'def', 'AI', 'api()',
      'python', 'git', 'C++', 'async', '[]', '=>', 'func()',
      '0101', 'SQL', 'react', 'node', 'class', 'import'
    ];

    const nodeCount = prefersReducedMotion ? 30 : width < 768 ? 45 : 85;
    const nodes: TechNode[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const isSymbol = Math.random() < 0.35;
      const z = Math.random() * 800 + 100; // 3D depth from 100 to 900
      nodes.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        vz: (Math.random() - 0.5) * 1.5,
        baseRadius: Math.random() * 2.5 + 1.5,
        color: Math.random() > 0.7 ? palette.accent : palette.particle,
        alpha: Math.random() * 0.6 + 0.3,
        label: isSymbol ? techSymbols[Math.floor(Math.random() * techSymbols.length)] : undefined,
        isSymbol,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let blobAngle1 = 0;
    let blobAngle2 = Math.PI;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
        mouseRef.current.isHovering = true;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.isHovering = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    let time = 0;

    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = 500; // 3D camera focal length

      // 1. 3D Perspective Wireframe Grid (Technology & Coding System Matrix)
      const gridSize = 60;
      ctx.strokeStyle = palette.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();

      // Vertical 3D perspective lines
      for (let x = -width; x <= width * 2; x += gridSize) {
        const p1 = { x: x - centerX, y: -height * 0.5, z: 200 };
        const p2 = { x: (x - centerX) * 1.8, y: height * 1.2, z: 800 };
        
        const scale1 = focalLength / (focalLength + p1.z);
        const scale2 = focalLength / (focalLength + p2.z);
        
        const screenX1 = centerX + p1.x * scale1;
        const screenY1 = centerY + p1.y * scale1;
        const screenX2 = centerX + p2.x * scale2;
        const screenY2 = centerY + p2.y * scale2;

        ctx.moveTo(screenX1, screenY1);
        ctx.lineTo(screenX2, screenY2);
      }

      // Horizontal perspective rings / lines
      for (let zVal = 200; zVal <= 900; zVal += 120) {
        const scale = focalLength / (focalLength + zVal);
        const yPos = centerY + (zVal - 500) * 0.8 + Math.sin(time + zVal) * 10;
        ctx.moveTo(0, yPos);
        ctx.lineTo(width, yPos);
      }
      ctx.stroke();

      // 2. Ambient Glowing Blobs
      if (!prefersReducedMotion) {
        blobAngle1 += 0.0025;
        blobAngle2 += 0.002;

        const blob1X = width * 0.3 + Math.cos(blobAngle1) * (width * 0.2);
        const blob1Y = height * 0.4 + Math.sin(blobAngle1) * (height * 0.2);
        const grad1 = ctx.createRadialGradient(blob1X, blob1Y, 10, blob1X, blob1Y, Math.max(width, height) * 0.45);
        grad1.addColorStop(0, palette.blob1);
        grad1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, width, height);

        const blob2X = width * 0.7 + Math.sin(blobAngle2) * (width * 0.25);
        const blob2Y = height * 0.6 + Math.cos(blobAngle2) * (height * 0.25);
        const grad2 = ctx.createRadialGradient(blob2X, blob2Y, 10, blob2X, blob2Y, Math.max(width, height) * 0.4);
        grad2.addColorStop(0, palette.blob2);
        grad2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Mouse spotlight
      if (mouseRef.current.isHovering) {
        const mouseGrad = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          mouseRef.current.radius
        );
        mouseGrad.addColorStop(0, `rgba(${palette.particle}, 0.18)`);
        mouseGrad.addColorStop(0.7, `rgba(${palette.accent}, 0.06)`);
        mouseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mouseGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 4. Update and Render 3D Tech & Coding Nodes
      const mouse = mouseRef.current;
      const projectedNodes: { x: number; y: number; scale: number; node: TechNode; screenX: number; screenY: number }[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;

          // Wrap 3D boundaries
          if (n.z < 50) n.z = 900;
          if (n.z > 900) n.z = 50;
          if (n.x < -width) n.x = width;
          if (n.x > width * 2) n.x = -width;
          if (n.y < -height) n.y = height;
          if (n.y > height * 2) n.y = -height;

          // Mouse gravity / repulsion in 3D
          if (mouse.isHovering) {
            const scale = focalLength / (focalLength + n.z);
            const screenX = centerX + n.x * scale;
            const screenY = centerY + n.y * scale;
            const dx = mouse.x - screenX;
            const dy = mouse.y - screenY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < mouse.radius && dist > 0) {
              const force = (mouse.radius - dist) / mouse.radius;
              n.vx -= (dx / dist) * force * 0.15;
              n.vy -= (dy / dist) * force * 0.15;
            }
          }
        }

        // 3D Perspective Projection
        const scale = focalLength / (focalLength + n.z);
        const screenX = centerX + n.x * scale;
        const screenY = centerY + n.y * scale;

        projectedNodes.push({ x: n.x, y: n.y, scale, node: n, screenX, screenY });

        if (screenX >= -50 && screenX <= width + 50 && screenY >= -50 && screenY <= height + 50) {
          const alpha = Math.min(1, Math.max(0.15, n.alpha * scale));

          if (n.isSymbol && n.label) {
            // Render 3D Floating Code / Tech Symbol
            ctx.font = `${Math.max(10, Math.round(13 * scale))}px monospace`;
            ctx.fillStyle = `rgba(${n.color}, ${alpha})`;
            ctx.shadowColor = `rgba(${n.color}, 0.5)`;
            ctx.shadowBlur = 6 * scale;
            ctx.fillText(n.label, screenX, screenY);
            ctx.shadowBlur = 0;
          } else {
            // Render 3D Tech Node Dot with Circuit Glow
            ctx.beginPath();
            ctx.arc(screenX, screenY, Math.max(1, n.baseRadius * scale), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${n.color}, ${alpha})`;
            ctx.shadowColor = `rgba(${n.color}, 0.7)`;
            ctx.shadowBlur = 8 * scale;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // 5. Connect 3D Tech Nodes with Cybernetic Circuit Lines
      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const p1 = projectedNodes[i];
          const p2 = projectedNodes[j];

          const dx = p1.screenX - p2.screenX;
          const dy = p1.screenY - p2.screenY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 140 * Math.max(p1.scale, p2.scale);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.25 * Math.min(p1.node.alpha, p2.node.alpha);
            ctx.strokeStyle = `rgba(${palette.line}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.screenX, p1.screenY);
            ctx.lineTo(p2.screenX, p2.screenY);
            ctx.stroke();
          }
        }

        // Connect to mouse if close
        if (mouse.isHovering) {
          const p = projectedNodes[i];
          const dx = mouse.x - p.screenX;
          const dy = mouse.y - p.screenY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius * 0.85) {
            const mouseLineAlpha = (1 - dist / (mouse.radius * 0.85)) * 0.4;
            ctx.strokeStyle = `rgba(${palette.accent}, ${mouseLineAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.screenX, p.screenY);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [themeColor, themeMode]);

  return (
    <canvas
      id="bg-3d-tech-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full"
      style={{ opacity: themeMode === 'dark' ? 0.95 : 0.7 }}
      aria-hidden="true"
    />
  );
};

