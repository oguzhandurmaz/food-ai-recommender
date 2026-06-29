import React from 'react';

export default function DiscoveryForm({ formData, setFormData, onSubmit, loading }) {
    const moods = ['Happy', 'Tired', 'Romantic', 'Fast/Rush', 'Relaxing'];
    const quickCuisines = ['Kebab', 'Asian', 'Home Food', 'Pizza/Burger', 'Coffee/Dessert'];
    const dietaryOptions = ['None', 'Vegetarian', 'Vegan', 'Gluten-Free'];

    const getGeoLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData(prev => ({
                    ...prev,
                    latitude: parseFloat(position.coords.latitude.toFixed(4)),
                    longitude: parseFloat(position.coords.longitude.toFixed(4))
                }));
            }, () => {
                alert("Location access denied.");
            });
        } else {
            alert("Your browser does not support geolocation.");
        }
    };

    return (
        <section className="md:col-span-5 lg:col-span-4 flex flex-col gap-6 bg-[#eff4ff] p-6 rounded-xl border border-[#ccc3d8]/30 h-fit">
            <div className="flex flex-col gap-1">
                <h1 className="text-xl font-bold text-[#630ed4]">Flavor Discovery</h1>
                <p className="text-xs text-[#4a4455]">Let Gemini match top-tier culinary recommendations according to your vibes.</p>
            </div>

            <form onSubmit={onSubmit} className="flex flex-col gap-5">
                {/* 1. Location */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-[#121c2a]">📍 Geolocation Coordinates</label>
                    <div className="flex gap-3">
                        <input
                            type="number" step="any" value={formData.latitude}
                            onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
                            className="w-full h-11 px-4 rounded-lg border border-[#ccc3d8] bg-white text-sm outline-none focus:border-[#630ed4] transition-all"
                        />
                        <input
                            type="number" step="any" value={formData.longitude}
                            onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
                            className="w-full h-11 px-4 rounded-lg border border-[#ccc3d8] bg-white text-sm outline-none focus:border-[#630ed4] transition-all"
                        />
                    </div>
                    <button
                        type="button" onClick={getGeoLocation}
                        className="w-fit flex items-center gap-1.5 text-[#630ed4] bg-[#eaddff] hover:bg-[#d2bbff] transition-colors px-3 py-1.5 rounded-lg text-xs font-semibold"
                    >
                        <span className="material-symbols-outlined text-[16px]">my_location</span>
                        <span>Get My Location</span>
                    </button>
                </div>

                {/* 1.5 Radius (Yarıçap) Slider */}
                <div className="flex flex-col gap-2 bg-white/50 p-3 rounded-lg border border-[#ccc3d8]/40">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-semibold text-[#121c2a] flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm text-[#630ed4]">distance</span>
                            Search Radius (Yarıçap)
                        </label>
                        <span className="text-xs font-bold text-[#630ed4] bg-[#eaddff] px-2 py-0.5 rounded">
                            {formData.radius >= 1000 ? `${(formData.radius / 1000).toFixed(1)} km` : `${formData.radius} m`}
                        </span>
                    </div>
                    <input
                        type="range"
                        min="500"
                        max="10000"
                        step="500"
                        value={formData.radius}
                        onChange={(e) => setFormData({ ...formData, radius: parseInt(e.target.value) })}
                        className="w-full h-1.5 bg-[#e6eeff] rounded-lg appearance-none cursor-pointer accent-[#630ed4]"
                    />
                    <div className="flex justify-between text-[10px] text-[#4a4455] px-1">
                        <span>500 m</span>
                        <span>5 km</span>
                        <span>10 km</span>
                    </div>
                </div>

                {/* 2. Moods */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-[#121c2a]">🎭 Current Vibe / Mood</label>
                    <div className="flex flex-wrap gap-2">
                        {moods.map((m) => {
                            const isSelected = formData.mood === m.toLowerCase();
                            return (
                                <button
                                    key={m} type="button" onClick={() => setFormData({ ...formData, mood: m.toLowerCase() })}
                                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${isSelected
                                        ? 'bg-[#630ed4] text-white shadow-sm'
                                        : 'border border-[#ccc3d8] text-[#4a4455] hover:border-[#630ed4] bg-white'
                                        }`}
                                >
                                    {m}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 3. Cuisine */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-[#121c2a]">🍕 What are you craving? (Cuisine)</label>
                    <input
                        type="text" placeholder="E.g., Sushi, Burger, Italian..." value={formData.cuisine_preference}
                        onChange={(e) => setFormData({ ...formData, cuisine_preference: e.target.value.toLowerCase() })}
                        className="w-full h-11 px-4 rounded-lg border border-[#ccc3d8] bg-white text-sm outline-none focus:border-[#630ed4] transition-all"
                    />
                    <div className="flex flex-wrap gap-2">
                        {quickCuisines.map((c) => {
                            const isSelected = formData.cuisine_preference === c.toLowerCase();
                            return (
                                <button
                                    key={c} type="button" onClick={() => setFormData({ ...formData, cuisine_preference: c.toLowerCase() })}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${isSelected
                                        ? 'bg-[#7c3aed] text-white font-bold'
                                        : 'bg-[#d9e3f6]/50 text-[#4a4455] hover:bg-[#d9e3f6]'
                                        }`}
                                >
                                    +{c}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 4. Budget */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-[#121c2a]">💰 Budget Level</label>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { key: 'cheap', label: '$ (CHEAP)' },
                            { key: 'moderate', label: '$$ (MID)' },
                            { key: 'expensive', label: '$$$ (LUXURY)' }
                        ].map((b) => {
                            const isSelected = formData.budget === b.key;
                            return (
                                <button
                                    key={b.key} type="button" onClick={() => setFormData({ ...formData, budget: b.key })}
                                    className={`h-11 flex items-center justify-center rounded-lg text-xs transition-all ${isSelected
                                        ? 'bg-[#630ed4] text-white font-bold shadow-md'
                                        : 'border border-[#ccc3d8] text-[#4a4455] hover:border-[#630ed4] bg-white'
                                        }`}
                                >
                                    {b.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 5. Dietary */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-[#121c2a]">🌱 Dietary Restrictions</label>
                    <input
                        type="text" value={formData.dietary_restrictions}
                        onChange={(e) => setFormData({ ...formData, dietary_restrictions: e.target.value.toLowerCase() })}
                        className="w-full h-11 px-4 rounded-lg border border-[#ccc3d8] bg-white text-sm outline-none focus:border-[#630ed4] transition-all"
                    />
                    <div className="flex flex-wrap gap-2">
                        {dietaryOptions.map((d) => {
                            const isSelected = formData.dietary_restrictions === d.toLowerCase();
                            return (
                                <button
                                    key={d} type="button" onClick={() => setFormData({ ...formData, dietary_restrictions: d.toLowerCase() })}
                                    className={`px-3 py-1.5 rounded-lg text-xs transition-all ${isSelected
                                        ? 'bg-[#630ed4] text-white'
                                        : 'bg-[#d9e3f6]/50 text-[#4a4455] hover:bg-[#d9e3f6]'
                                        }`}
                                >
                                    {d}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <button
                    type="submit" disabled={loading}
                    className="mt-2 h-12 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#630ed4] to-[#a53b29] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-50 group"
                >
                    <span>Find My Dining Spots!</span>
                    <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">restaurant_menu</span>
                </button>
            </form>
        </section>
    );
}