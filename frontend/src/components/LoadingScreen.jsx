import React, { useState, useEffect } from 'react';
import ShaderBackground from './ShaderBackground';

export default function LoadingScreen() {
    const [progress, setProgress] = useState(15);
    const [insightIndex, setInsightIndex] = useState(0);
    const [insightOpacity, setInsightOpacity] = useState(1);

    const insights = [
        "Blending the most suitable menus for you...",
        "Scoring based on your palate taste...",
        "Scanning hidden gems in the region...",
        "Processing ingredient quality data...",
        "Balancing price-to-performance ratio..."
    ];

    useEffect(() => {
        const progressInterval = setInterval(() => {
            setProgress(prev => (prev < 95 ? prev + Math.random() * 5 : prev));
        }, 800);

        const insightInterval = setInterval(() => {
            setInsightOpacity(0);
            setTimeout(() => {
                setInsightIndex(prev => (prev + 1) % insights.length);
                setInsightOpacity(1);
            }, 300);
        }, 3000);

        return () => {
            clearInterval(progressInterval);
            clearInterval(insightInterval);
        };
    }, []);

    return (
        <div className="relative min-h-screen text-[#121c2a] flex flex-col items-center justify-center overflow-hidden antialiased w-full">
            <ShaderBackground />

            <main className="relative z-10 flex flex-col items-center justify-center px-6">
                <div className="mb-12 flex flex-col items-center gap-2">
                    <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-[#630ed4] to-[#a53b29] tracking-tight">
                        FoodAI
                    </span>
                    <div className="h-0.5 w-8 bg-gradient-to-r from-[#630ed4] to-[#a53b29] rounded-full"></div>
                </div>

                <div className="relative flex flex-col items-center">
                    <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#630ed4]/20 animate-rotate-slow"></div>
                        <div className="relative w-40 h-40 md:w-48 md:h-48 bg-white/40 rounded-full shadow-2xl flex items-center justify-center border border-white/60 backdrop-blur-md overflow-hidden shimmer-bg [box-shadow:0_0_50px_-10px_rgba(124,58,237,0.4)]">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#630ed4]/10 to-transparent opacity-50"></div>
                            <div className="flex items-center justify-center text-[#630ed4] relative z-10 animate-pulse-soft">
                                <span className="material-symbols-outlined text-[48px] md:text-[56px]" style={{ "fontVariationSettings": "'FILL' 1" }}>restaurant</span>
                            </div>
                        </div>

                        <div className="absolute top-0 right-0 p-2.5 bg-[#d9e3f6]/80 backdrop-blur-md rounded-xl shadow-sm border border-[#ccc3d8] flex items-center gap-1.5 -translate-y-2 translate-x-4">
                            <span className="material-symbols-outlined text-[#630ed4] text-[18px]" style={{ "fontVariationSettings": "'FILL' 1" }}>auto_awesome</span>
                            <span className="text-[10px] font-bold text-[#4a4455] uppercase tracking-widest">Analyze</span>
                        </div>
                        <div className="absolute bottom-4 left-0 p-2.5 bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-[#ccc3d8] flex items-center gap-1.5 -translate-x-6">
                            <span className="material-symbols-outlined text-[#a53b29] text-[18px]" style={{ "fontVariationSettings": "'FILL' 1" }}>favorite</span>
                            <span className="text-[10px] font-bold text-[#4a4455] uppercase tracking-widest">Taste</span>
                        </div>
                    </div>

                    <div className="mt-10 text-center max-w-sm px-4">
                        <h1 className="text-lg md:text-xl font-bold text-[#121c2a] mb-4">
                            Gemini is analyzing the finest spots for you...
                        </h1>

                        <div className="flex flex-col items-center gap-4">
                            <div className="w-64 h-1.5 bg-[#e6eeff] rounded-full overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#630ed4] to-[#a53b29] transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-2 h-2 bg-[#630ed4] rounded-full animate-sequential"></div>
                                <div className="w-2 h-2 bg-[#630ed4] rounded-full animate-sequential [animation-delay:200ms]"></div>
                                <div className="w-2 h-2 bg-[#630ed4] rounded-full animate-sequential [animation-delay:400ms]"></div>
                            </div>
                        </div>

                        <p className="mt-6 text-xs text-[#4a4455]/90 italic h-6 transition-opacity duration-300" style={{ opacity: insightOpacity }}>
                            {insights[insightIndex]}
                        </p>
                    </div>
                </div>
            </main>

            <footer className="fixed bottom-6 w-full flex justify-center px-4 z-10">
                <div className="flex items-center gap-2 py-1.5 px-3.5 bg-[#eff4ff]/40 backdrop-blur-xl rounded-full border border-[#ccc3d8]/30">
                    <span className="material-symbols-outlined text-[#630ed4] text-[16px]">verified</span>
                    <span className="text-[11px] text-[#4a4455]">Intelligent Gastro-Analysis by Gemini</span>
                </div>
            </footer>
        </div>
    );
}