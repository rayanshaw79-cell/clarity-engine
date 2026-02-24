'use client';

import { useState } from 'react';
import { Decision, DecisionOption } from '@/schemas/decision';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { BarChart3, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DecisionComparisonProps {
    decision: Decision;
}

const ATTRIBUTES: { key: keyof Omit<DecisionOption, 'tradeoffs'>; label: string }[] = [
    { key: 'description', label: 'Summary' },
    { key: 'fit_score', label: 'Fit Score' },
    { key: 'risk_profile', label: 'Risk' },
    { key: 'time_horizon', label: 'Time Horizon' },
];


export function DecisionComparison({ decision }: DecisionComparisonProps) {
    const [open, setOpen] = useState(false);
    const { options } = decision;

    return (
        <div className="mt-4">
            <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => setOpen((v) => !v)}
            >
                <BarChart3 className="h-4 w-4" />
                {open ? 'Hide Comparison' : 'Compare All Paths'}
            </Button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key="comparison"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden mt-4"
                    >
                        <div className="rounded-xl border overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="text-left p-3 font-semibold text-muted-foreground w-32">Attribute</th>
                                        {options.map((opt, i) => (
                                            <th
                                                key={opt.id}
                                                className={cn(
                                                    'text-left p-3 font-semibold',
                                                    decision.recommendation === opt.id
                                                        ? 'text-primary'
                                                        : ''
                                                )}
                                            >
                                                {opt.title}
                                                {decision.recommendation === opt.id && (
                                                    <span className="ml-2 text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">
                                                        Recommended
                                                    </span>
                                                )}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {ATTRIBUTES.map((attr, idx) => (
                                        <tr
                                            key={attr.key}
                                            className={cn(
                                                'border-b last:border-0',
                                                idx % 2 === 0 ? '' : 'bg-muted/20'
                                            )}
                                        >
                                            <td className="p-3 font-medium text-muted-foreground">{attr.label}</td>
                                            {options.map((opt) => (
                                                <td key={opt.id} className="p-3">
                                                    {attr.key === 'fit_score' ? (
                                                        <div className="flex items-center gap-2">
                                                            <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden max-w-[80px]">
                                                                <div
                                                                    className="h-full rounded-full bg-primary"
                                                                    style={{ width: `${opt.fit_score}%` }}
                                                                />
                                                            </div>
                                                            <span className="text-xs font-mono">{opt.fit_score}%</span>
                                                        </div>
                                                    ) : (
                                                        String((opt as any)[attr.key] ?? '—')
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                    {/* Tradeoffs */}
                                    <tr className="border-b bg-green-50/30 dark:bg-green-900/10">
                                        <td className="p-3 font-medium text-green-600">Upside</td>
                                        {options.map((opt) => (
                                            <td key={opt.id} className="p-3 text-green-700 dark:text-green-400 text-xs">
                                                <div className="flex gap-1.5 items-start">
                                                    <Check className="h-3 w-3 mt-0.5 flex-shrink-0" />
                                                    {opt.tradeoffs.upside}
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                    <tr className="border-b bg-red-50/30 dark:bg-red-900/10">
                                        <td className="p-3 font-medium text-red-500">Downside</td>
                                        {options.map((opt) => (
                                            <td key={opt.id} className="p-3 text-red-600 dark:text-red-400 text-xs">
                                                <div className="flex gap-1.5 items-start">
                                                    <X className="h-3 w-3 mt-0.5 flex-shrink-0" />
                                                    {opt.tradeoffs.downside}
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
