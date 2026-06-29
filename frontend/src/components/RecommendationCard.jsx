import React from 'react';

export default function RecommendationCard({ rec }) {
    const renderPriceLevel = (level) => {
        const l = String(level).toLowerCase();
        if (l === 'cheap' || l === 'inexpensive' || l === 'ucuz') return '$ (Economic)';
        if (l === 'moderate' || l === 'orta') return '$$ (Moderate)';
        if (l === 'expensive' || l === 'lüks') return '$$$ (Luxury)';
        return '$$ (Unspecified)';
    };

    return (
        <div className="bg-white rounded-2xl border border-[#ccc3d8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
            <div className="p-6 flex flex-col gap-4">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <h3 className="text-xl font-bold text-[#121c2a] mb-1">{rec.restaurant_name}</h3>
                        <div className="flex items-center gap-3 text-xs text-[#4a4455]">
                            <div className="flex items-center text-[#684900] font-bold">
                                <span className="material-symbols-outlined text-sm text-amber-500 mr-0.5" style={{ "fontVariationSettings": "'FILL' 1" }}>star</span>
                                {rec.rating}
                            </div>
                            <span>•</span>
                            <span>{renderPriceLevel(rec.price_level)}</span>
                        </div>
                    </div>
                    <div className="bg-[#ede0ff] text-[#5a00c6] px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shrink-0">
                        <span className="material-symbols-outlined text-sm" style={{ "fontVariationSettings": "'FILL' 1" }}>verified</span>
                        {rec.match_score}% Match
                    </div>
                </div>

                <div className="relative pl-4 py-2 border-l-4 border-[#630ed4]/30 bg-gradient-to-r from-[#7c3aed]/5 to-[#fe7d66]/5 rounded-r-lg">
                    <p className="italic text-sm text-[#4a4455] leading-relaxed">
                        "{rec.short_comment}"
                    </p>
                </div>

                <div className="bg-[#eaddff]/30 p-4 rounded-xl border border-[#630ed4]/10">
                    <div className="flex items-center gap-1.5 mb-2 text-[#630ed4] font-bold text-xs">
                        <span className="material-symbols-outlined text-sm">lightbulb</span>
                        <span>Why this venue?</span>
                    </div>
                    <p className="text-[#4a4455] text-xs leading-relaxed">
                        {rec.why_suited}
                    </p>
                </div>

                {rec.map_url && (
                    <div className="flex gap-4 pt-1">
                        <a
                            href={rec.map_url} target="_blank" rel="noreferrer"
                            className="flex-1 h-11 flex items-center justify-center gap-2 bg-[#eff4ff] hover:bg-[#dee9fc] transition-all rounded-lg text-xs font-semibold text-[#121c2a]"
                        >
                            <span className="material-symbols-outlined text-sm">map</span>
                            View on Google Maps
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}