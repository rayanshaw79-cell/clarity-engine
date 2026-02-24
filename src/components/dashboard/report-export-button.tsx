'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export function ReportExportButton({ workflowId }: { workflowId: string }) {
    const [loading, setLoading] = useState(false);

    async function handleDownload() {
        setLoading(true);
        try {
            const res = await fetch(`/api/report?workflowId=${workflowId}`);
            if (!res.ok) throw new Error('Failed to generate report');

            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `clarity-engine-report-${new Date().toISOString().split('T')[0]}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (err) {
            console.error('PDF export failed:', err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Button
            variant="outline"
            className="gap-2"
            onClick={handleDownload}
            disabled={loading}
        >
            <Download className="h-4 w-4" />
            {loading ? 'Generating PDF...' : 'Export Report PDF'}
        </Button>
    );
}
