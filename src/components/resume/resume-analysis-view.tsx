'use client';

import { ResumeAnalysis } from '@/types/resume';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle2, AlertTriangle, XCircle, Copy } from 'lucide-react';
import { motion } from 'framer-motion';

export function ResumeAnalysisView({ analysis }: { analysis: ResumeAnalysis }) {

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-green-500';
        if (score >= 60) return 'text-yellow-500';
        return 'text-red-500';
    };

    const getImpactColor = (impact: string) => {
        switch (impact) {
            case 'HIGH': return 'bg-red-500/20 text-red-500 border-red-500/30';
            case 'MEDIUM': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
            case 'LOW': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Score and Summary Section */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="col-span-1 bg-black/40 border-white/10 backdrop-blur-xl flex flex-col items-center justify-center p-6 relative overflow-hidden">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                        {/* Background Circle */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="80"
                                cy="80"
                                r="70"
                                fill="transparent"
                                stroke="currentColor"
                                strokeWidth="10"
                                className="text-white/10"
                            />
                            {/* Foreground Circle */}
                            <motion.circle
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: analysis.matchScore / 100 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                cx="80"
                                cy="80"
                                r="70"
                                fill="transparent"
                                stroke="currentColor"
                                strokeWidth="10"
                                strokeLinecap="round"
                                strokeDasharray="440"
                                strokeDashoffset="0"
                                className={getScoreColor(analysis.matchScore)}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-4xl font-bold ${getScoreColor(analysis.matchScore)}`}>
                                {analysis.matchScore}%
                            </span>
                            <span className="text-sm text-gray-400 uppercase tracking-wider font-medium">Match</span>
                        </div>
                    </div>
                </Card>

                <Card className="col-span-2 bg-black/40 border-white/10 backdrop-blur-xl flex flex-col justify-center">
                    <CardHeader>
                        <CardTitle className="text-xl text-indigo-400">ATS Analysis Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg text-gray-200 leading-relaxed font-light">
                            "{analysis.summary}"
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Keywords Analysis */}
            <div className="grid md:grid-cols-3 gap-4">
                {/* Missing Grid */}
                <Card className="bg-red-950/20 border-red-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-red-400 text-base">
                            <XCircle className="w-5 h-5" /> Missing (Critical)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {analysis.missingKeywords.length > 0 ? (
                                analysis.missingKeywords.map((keyword, i) => (
                                    <span key={i} className="px-2 py-1 rounded-md bg-red-500/10 text-red-300 text-xs border border-red-500/20 font-mono">
                                        {keyword}
                                    </span>
                                ))
                            ) : (
                                <span className="text-gray-500 italic text-sm">None missing! Great job.</span>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Weak Grid */}
                <Card className="bg-yellow-950/20 border-yellow-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-yellow-400 text-base">
                            <AlertTriangle className="w-5 h-5" /> Weak Matches
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {analysis.weakSkills.map((skill, i) => (
                                <span key={i} className="px-2 py-1 rounded-md bg-yellow-500/10 text-yellow-300 text-xs border border-yellow-500/20 font-mono">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Strong Grid */}
                <Card className="bg-green-950/20 border-green-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-green-400 text-base">
                            <CheckCircle2 className="w-5 h-5" /> Strong Matches
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {analysis.strongSkills.map((skill, i) => (
                                <span key={i} className="px-2 py-1 rounded-md bg-green-500/10 text-green-300 text-xs border border-green-500/20 font-mono">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Action Plan (Gaps & Fixes) */}
            <Card className="bg-black/40 border-white/10 backdrop-blur-xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                        Action Plan <span className="text-gray-500 text-lg font-normal">({analysis.gaps.length} fixes available)</span>
                    </CardTitle>
                    <CardDescription>Specific improvements to increase your match score based on 50+ job descriptions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {analysis.gaps.map((gap, index) => (
                        <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-colors">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${getImpactColor(gap.impact)}`}>
                                            {gap.impact} IMPACT
                                        </span>
                                        <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">
                                            {gap.category}
                                        </span>
                                    </div>
                                    <h4 className="text-white font-medium text-lg mb-3">{gap.description}</h4>

                                    <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-lg p-4 relative group">
                                        <span className="text-xs text-indigo-400 block mb-1 font-semibold uppercase tracking-wider">Suggested Fix</span>
                                        <p className="text-indigo-100 font-mono text-sm leading-relaxed">{gap.fix}</p>
                                        <button
                                            onClick={() => navigator?.clipboard?.writeText(gap.fix)}
                                            className="absolute top-2 right-2 p-2 text-indigo-400 hover:text-white hover:bg-indigo-500/50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                            title="Copy fix to clipboard"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

        </div>
    );
}
