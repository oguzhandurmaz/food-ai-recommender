import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import DiscoveryForm from './components/DiscoveryForm';
import RecommendationCard from './components/RecommendationCard';

export default function App() {
  // Global State Manager
  const [formData, setFormData] = useState({
    latitude: 41.0082,
    longitude: 28.9784,
    radius: 1500,
    mood: 'relaxing',
    cuisine_preference: 'asian',
    budget: 'cheap',
    dietary_restrictions: 'none'
  });

  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);

  // Global styles injection for global CSS animations
  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = `
      @keyframes shimmer-fast { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
      @keyframes pulse-soft { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.06); opacity: 0.9; } }
      @keyframes rotate-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes sequential-fade { 0%, 100% { opacity: 0.2; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.2); } }
      .shimmer-bg::after {
        content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
        animation: shimmer-fast 2s infinite;
      }
      .animate-rotate-slow { animation: rotate-slow 20s linear infinite; }
      .animate-pulse-soft { animation: pulse-soft 3s ease-in-out infinite; }
      .animate-sequential { animation: sequential-fade 1.5s infinite; }
    `;
    document.head.appendChild(styleTag);
    return () => document.head.removeChild(styleTag);
  }, []);

  // Form Submit Action connecting to backend API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setRecommendations(null);
    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          cuisine_preference: formData.cuisine_preference || "Any"
        })
      });
      const data = await response.json();
      setRecommendations(data.recommendations);
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  // If loading, intercept and return the complete isolated loading viewport
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="bg-[#f8f9ff] text-[#121c2a] min-h-screen pt-8 pb-12 px-4 md:px-16 max-w-[1440px] mx-auto">

      {/* HEADER */}
      <header className="mb-8 text-center md:text-left">
        <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#630ed4] to-[#a53b29]">
          GourmetAI
        </span>
        <p className="text-[#4a4455] text-sm mt-1">Discover Your Next Meal with Intelligence</p>
      </header>

      {/* TWO-COLUMN LAYOUT */}
      <main className="grid grid-cols-1 md:grid-cols-12 gap-8">

        {/* Isolated Configurator Form */}
        <DiscoveryForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          loading={loading}
        />

        {/* RECOMMENDATIONS BLOCK */}
        <section className="md:col-span-7 lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#121c2a]">
              <span className="material-symbols-outlined text-[#a53b29]">auto_awesome</span>
              <span>Recommended Venues</span>
            </h2>
          </div>

          {/* Empty State */}
          {!recommendations && (
            <div className="border-2 border-dashed border-[#ccc3d8]/50 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 text-center bg-white">
              <div className="w-14 h-14 rounded-full bg-[#e6eeff] flex items-center justify-center text-[#630ed4]">
                <span className="material-symbols-outlined text-2xl">restaurant</span>
              </div>
              <div className="max-w-xs">
                <h4 className="font-bold text-[#121c2a] mb-1">Set Your Preferences</h4>
                <p className="text-xs text-[#4a4455]">Fill out the form and submit to receive custom gourmet reports crafted instantly by Gemini intelligence.</p>
              </div>
            </div>
          )}

          {/* Isolated Dynamic Result Mapping */}
          {recommendations && recommendations.map((rec, idx) => (
            <RecommendationCard key={idx} rec={rec} />
          ))}
        </section>
      </main>
    </div>
  );
}