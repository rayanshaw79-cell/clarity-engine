'use client';

import { useEffect, useRef } from 'react';
import { getScoreLabel, getScoreColor } from '@/lib/score';
import { motion } from 'framer-motion';

interface PotentialScoreGaugeProps {
    score: number;
    breakdown: {
        skillDepth: number;
        pathAlignment: number;
        strategicClarity: number;
    };
}

export function PotentialScoreGauge({ score, breakdown }: PotentialScoreGaugeProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const color = getScoreColor(score);
    const label = getScoreLabel(score);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const W = canvas.width;
        const H = canvas.height;
        const cx = W / 2;
        const cy = H * 0.72;
        const r = W * 0.38;
        const startAngle = Math.PI;
        const endAngle = 2 * Math.PI;

        ctx.clearRect(0, 0, W, H);

        // Background arc
        ctx.beginPath();
        ctx.arc(cx, cy, r, startAngle, endAngle);
        ctx.lineWidth = 20;
        ctx.strokeStyle = 'rgba(120,120,120,0.15)';
        ctx.lineCap = 'round';
        ctx.stroke();

        // Score arc (animated via JS)
        const scoreAngle = startAngle + (score / 100) * Math.PI;
        ctx.beginPath();
        ctx.arc(cx, cy, r, startAngle, scoreAngle);
        ctx.lineWidth = 20;
        ctx.strokeStyle = color;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Center score text
        ctx.textAlign = 'center';
        ctx.font = `bold ${W * 0.16}px Inter, sans-serif`;
        ctx.fillStyle = color;
        ctx.fillText(`${score}`, cx, cy - r * 0.1);

        ctx.font = `${W * 0.07}px Inter, sans-serif`;
        ctx.fillStyle = 'rgba(150,150,150,0.8)';
        ctx.fillText('/ 100', cx, cy + r * 0.15);
    }, [score, color]);

    const bars = [
        { label: 'Skill Depth', value: breakdown.skillDepth, max: 40 },
        { label: 'Path Alignment', value: breakdown.pathAlignment, max: 40 },
        { label: 'Strategic Clarity', value: breakdown.strategicClarity, max: 20 },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border bg-card p-6 space-y-6"
        >
            <div>
                <h3 className="text-lg font-semibold">Career Potential Score</h3>
                <p className="text-sm text-muted-foreground">Based on your identity profile and selected path</p>
            </div>

            <div className="flex flex-col items-center">
                <canvas ref={canvasRef} width={220} height={140} className="w-full max-w-[220px]" />
                <span
                    className="text-sm font-semibold mt-1 px-3 py-1 rounded-full"
                    style={{ color, backgroundColor: `${color}22` }}
                >
                    {label}
                </span>
            </div>

            <div className="space-y-3">
                {bars.map((bar) => (
                    <div key={bar.label} className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{bar.label}</span>
                            <span>{bar.value}/{bar.max}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{ backgroundColor: color }}
                                initial={{ width: 0 }}
                                animate={{ width: `${(bar.value / bar.max) * 100}%` }}
                                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
