'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Upload, FileText, Linkedin, Briefcase } from 'lucide-react';
import { analyzeResume } from '@/actions/resume';
import { ResumeAnalysis } from '@/types/resume';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

interface ResumeUploadFormProps {
    onAnalysisComplete: (analysis: ResumeAnalysis) => void;
}

export function ResumeUploadForm({ onAnalysisComplete }: ResumeUploadFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        setError(null);

        try {
            if (file) {
                formData.set('resume', file);
            }

            const result = await analyzeResume(formData);

            if (result.error) {
                setError(result.error);
            } else if (result.analysis) {
                onAnalysisComplete(result.analysis as ResumeAnalysis);
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Card className="max-w-3xl mx-auto border-white/10 bg-black/40 backdrop-blur-xl">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                    <FileText className="w-6 h-6 text-indigo-400" />
                    Resume Gap & ATS Scanner
                </CardTitle>
                <CardDescription>
                    Upload your resume and tell us about your target role to identify gaps and optimize for ATS.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={handleSubmit} className="space-y-6">

                    <div className="space-y-2">
                        <Label htmlFor="targetRole" className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4" /> Target Job Role <span className="text-red-400">*</span>
                        </Label>
                        <input
                            name="targetRole"
                            type="text"
                            required
                            placeholder="e.g. Senior Backend Engineer, Product Manager"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-hidden"
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                                <Upload className="w-4 h-4" /> Upload Resume (PDF)
                            </Label>
                            <div className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:bg-white/5 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    name="resume"
                                    accept=".pdf"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="space-y-2 pointer-events-none">
                                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                                        <Upload className="w-5 h-5" />
                                    </div>
                                    <p className="text-sm text-gray-400">
                                        {file ? file.name : "Drop PDF here or click to upload"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="linkedinUrl" className="flex items-center gap-2">
                                <Linkedin className="w-4 h-4" /> LinkedIn Profile URL
                            </Label>
                            <input
                                name="linkedinUrl"
                                type="url"
                                placeholder="https://linkedin.com/in/username"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-hidden"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="profileSummary" className="flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Professional Summary ("What do you do & why?")
                        </Label>
                        <textarea
                            name="profileSummary"
                            rows={4}
                            placeholder="Briefly describe your professional background and career goals..."
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-hidden resize-none"
                        />
                    </div>

                    {error && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg font-medium shadow-lg shadow-indigo-600/20"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <LoadingSpinner className="w-5 h-5" /> Scanning Resume...
                            </span>
                        ) : (
                            "Scan Resume & Identify Gaps"
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
