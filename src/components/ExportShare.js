import React, { useState } from 'react';
import { Download, Share2, Camera, Copy, Check } from 'lucide-react';

const ExportShare = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleScreenshot = () => {
        // Capture canvas as image
        const canvas = document.querySelector('canvas');
        if (canvas) {
            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `skymap-${new Date().toISOString().slice(0, 10)}.png`;
                link.click();
                URL.revokeObjectURL(url);
            });
        }
    };

    const handleShareLink = () => {
        // Copy current URL with parameters
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    if (!isVisible) {
        return (
            <button
                onClick={() => setIsVisible(true)}
                className="fixed top-6 left-6 bg-slate-800/90 backdrop-blur-lg text-white px-4 py-3 rounded-lg hover:bg-slate-700 transition-all shadow-xl border border-cyan-500/30 flex items-center gap-2"
            >
                <Share2 className="w-5 h-5" />
                <span>Export/Share</span>
            </button>
        );
    }

    return (
        <div className="fixed top-6 left-6 bg-slate-900/95 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-cyan-500/30 w-80">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-cyan-300 font-bold text-lg flex items-center gap-2">
                    <Share2 className="w-5 h-5" />
                    Export & Share
                </h3>
                <button
                    onClick={() => setIsVisible(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                >
                    ✕
                </button>
            </div>

            <div className="space-y-3">
                {/* Screenshot */}
                <button
                    onClick={handleScreenshot}
                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-white p-4 rounded-lg transition-all flex items-center gap-3 group"
                >
                    <Camera className="w-5 h-5" />
                    <div className="flex-1 text-left">
                        <div className="font-medium">Take Screenshot</div>
                        <div className="text-xs opacity-80">Download current view as PNG</div>
                    </div>
                    <Download className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                </button>

                {/* Share Link */}
                <button
                    onClick={handleShareLink}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white p-4 rounded-lg transition-all flex items-center gap-3 group"
                >
                    {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                    <div className="flex-1 text-left">
                        <div className="font-medium">{copied ? 'Link Copied!' : 'Copy Link'}</div>
                        <div className="text-xs opacity-80">Share this view with others</div>
                    </div>
                </button>

                {/* Info */}
                <div className="mt-4 p-3 bg-slate-800/50 rounded-lg text-sm text-gray-300">
                    <div className="font-medium text-cyan-300 mb-1">Tips:</div>
                    <ul className="space-y-1 text-xs">
                        <li>• Screenshots capture the current sky view</li>
                        <li>• Shared links preserve your current location and time</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ExportShare;
