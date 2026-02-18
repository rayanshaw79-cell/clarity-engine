'use client';

import { useState } from 'react';
import { ResumeUploadForm } from '@/components/resume/resume-uploader';
import { ResumeAnalysisView } from '@/components/resume/resume-analysis-view';
import { ResumeAnalysis } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ResumeOptimizerPage() {
    const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <Link href="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-2">
                            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-400 to-cyan-400">
                            Resume Gap & ATS Kill-Switch
                        </h1>
                        <p className="text-gray-400">
                            Optimize your resume for applicant tracking systems and beat the automated filters.
                        </p>
                    </div>
                    {analysis && (
                        <Button
                            variant="outline"
                            onClick={() => setAnalysis(null)}
                            className="border-white/10 hover:bg-white/5"
                        >
                            Scan Another Resume
                        </Button>
                    )}
                </div>

                {/* Content */}
                <div className="mt-12">
                    {!analysis ? (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <ResumeUploadForm onAnalysisComplete={setAnalysis} />
                        </div>
                    ) : (
                        <ResumeAnalysisView analysis={analysis} />
                    )}
                </div>

            </div>
        </div>
    );
}
