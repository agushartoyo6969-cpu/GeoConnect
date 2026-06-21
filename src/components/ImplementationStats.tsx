/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Award, 
  Activity, 
  CheckCircle2, 
  Heart, 
  ClipboardCheck, 
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import { IMPLEMENTATION_STATS } from '../types';

export default function ImplementationStats() {
  const [selectedAspect, setSelectedAspect] = useState<number>(0);

  // Grouped Icons for visual reference
  const renderAspectIcon = (iconName: string, active: boolean) => {
    const cls = `w-5 h-5 ${active ? 'text-indigo-600' : 'text-slate-500'}`;
    switch (iconName) {
      case 'Award': return <Award className={cls} />;
      case 'Activity': return <Activity className={cls} />;
      case 'CheckCircle': return <CheckCircle2 className={cls} />;
      case 'Heart': return <Heart className={cls} />;
      default: return <TrendingUp className={cls} />;
    }
  };

  const activeStat = IMPLEMENTATION_STATS[selectedAspect];
  const improvement = Number((activeStat.after - activeStat.before).toFixed(1));

  return (
    <div className="bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-xl" id="stats-main-panel">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0" id="stats-grid-wrapper">
        
        {/* LEFT: Stats Selector and Descriptions (5-cols) */}
        <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between bg-slate-950/80 border-r border-slate-800/60" id="stats-left-selector">
          <div>
            <div className="flex items-center gap-2 mb-4" id="stats-badge">
              <span className="px-2 py-0.5 bg-brand-600 font-bold text-[10px] uppercase rounded-full tracking-wider">
                EVALUASI ILMIAH
              </span>
              <span className="text-slate-400 text-xs font-semibold flex items-center gap-1">
                • Hasil Implementasi
              </span>
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight leading-tight">
              Bukti Keberhasilan Media GeoConnect
            </h3>
            <p className="text-slate-400 text-xs mt-2 mb-6">
              Inovasi pemelajaran diuji secara klinis di kelas IX SMP dengan metode pre-test dan post-test tindakan kelas (PTK). Hasil menunjukkan lompatan drastis di semua aspek.
            </p>

            {/* List selectors with hover triggers */}
            <div className="space-y-2.5" id="stats-aspect-triggers">
              {IMPLEMENTATION_STATS.map((stat, idx) => {
                const isActive = selectedAspect === idx;
                return (
                  <button
                    key={stat.aspect}
                    onClick={() => setSelectedAspect(idx)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-left border transition duration-200 ${
                      isActive 
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/10' 
                        : 'bg-slate-900 hover:bg-slate-800/80 border-slate-800/70 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${isActive ? 'bg-white/10' : 'bg-slate-800'}`}>
                        {renderAspectIcon(stat.icon, isActive)}
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-normal">{stat.aspect}</p>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
                          Rata-rata: {stat.before}{stat.unit} → <strong className="text-emerald-400 font-bold font-mono">{stat.after}{stat.unit}</strong>
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition ${isActive ? 'translate-x-1 text-white' : 'translate-x-0 text-slate-600'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800/80 mt-6" id="stats-scientific-validity-footer">
            <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
              📑 Diolah dari Laporan Best Practice Guru Berprestasi (INOBEL 2026/Agus Hartoyo). Penilaian mencakup 32 siswa kelas tindakan.
            </p>
          </div>
        </div>

        {/* RIGHT: High-fidelity Comparison Chart View (7-cols) */}
        <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between bg-slate-900/40 relative overflow-hidden" id="stats-chart-right">
          
          {/* Cyberpunk network grid mesh background to fit edtech mood */}
          <div className="absolute inset-0 grid-bg-overlay opacity-5 pointer-events-none" />

          <div className="relative z-10" id="selected-card-info-header">
            <div className="flex justify-between items-start gap-4 mb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">MATA INDIKATOR</span>
                <h4 className="text-lg font-bold text-slate-100 mt-0.5">{activeStat.aspect}</h4>
              </div>
              
              <div className="flex flex-col items-end shrink-0">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <Zap className="w-3 h-3 animate-bounce" /> Naik +{improvement}{activeStat.unit}
                </span>
              </div>
            </div>

            {/* Custom Interactive SVG Comparative Bar Graph */}
            <div className="bg-slate-950/50 rounded-2xl border border-slate-800 p-5 mt-4" id="custom-svg-comparison-chart">
              
              <div className="flex justify-end gap-4 text-xs font-bold text-slate-400 mb-4" id="chart-legend">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-slate-700" />
                  <span>Sebelum (Ceramah)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-indigo-500" />
                  <span>Setelah (GeoConnect)</span>
                </div>
              </div>

              {/* Responsive SVG Grid Group Chart */}
              <svg viewBox="0 0 400 130" className="w-full h-auto overflow-visible select-none">
                {/* Horizontal guide lines */}
                <line x1={0} y1={20} x2={400} y2={20} className="stroke-slate-800/80 stroke-1 stroke-dasharray-[3,3]" />
                <line x1={0} y1={70} x2={400} y2={70} className="stroke-slate-800/80 stroke-1 stroke-dasharray-[3,3]" />
                <line x1={0} y1={120} x2={400} y2={120} className="stroke-slate-800 stroke-[1.5px]" />

                {/* Left Y Labels Axis */}
                <text x={395} y={15} className="text-[8px] font-mono fill-slate-500 text-right">100%</text>
                <text x={395} y={65} className="text-[8px] font-mono fill-slate-500 text-right">50%</text>
                <text x={395} y={115} className="text-[8px] font-mono fill-slate-500 text-right">0%</text>

                {/* BAR 1: SEBELUM (Traditional method) */}
                <g id="pre-bar-group">
                  {/* Background shadow trace */}
                  <rect 
                    x={60} y={20} width={65} height={100} 
                    className="fill-slate-900/60 rx-lg" 
                  />
                  {/* Active fill calculated proportionally */}
                  <motion.rect 
                    initial={{ height: 0, y: 120 }}
                    animate={{ 
                      height: (activeStat.before / 100) * 100, 
                      y: 120 - (activeStat.before / 100) * 100 
                    }}
                    transition={{ type: 'spring', stiffness: 60, damping: 15 }}
                    x={60} 
                    width={65} 
                    className="fill-slate-600 hover:fill-slate-550 transition" 
                  />
                  {/* Score Label callout */}
                  <text 
                    x={92.5} 
                    y={120 - (activeStat.before / 100) * 100 - 6} 
                    textAnchor="middle" 
                    className="text-xs font-bold fill-slate-300 font-mono"
                  >
                    {activeStat.before}{activeStat.unit}
                  </text>
                  <text x={92.5} y={130} textAnchor="middle" className="text-[9px] font-black fill-slate-400">SEBELUM</text>
                </g>

                {/* BAR 2: SETELAH (GeoConnect method) */}
                <g id="post-bar-group">
                  {/* Background shadow trace */}
                  <rect 
                    x={240} y={20} width={65} height={100} 
                    className="fill-slate-900/60 rx-lg" 
                  />
                  {/* Active fill calculated proportionally */}
                  <motion.rect 
                    initial={{ height: 0, y: 120 }}
                    animate={{ 
                      height: (activeStat.after / 100) * 100, 
                      y: 120 - (activeStat.after / 100) * 100 
                    }}
                    transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.1 }}
                    x={240} 
                    width={65} 
                    className="fill-indigo-500 hover:fill-indigo-400 transition" 
                  />
                  {/* Score Label callout */}
                  <text 
                    x={272.5} 
                    y={120 - (activeStat.after / 100) * 100 - 6} 
                    textAnchor="middle" 
                    className="text-xs font-bold fill-indigo-200 font-mono"
                  >
                    {activeStat.after}{activeStat.unit}
                  </text>
                  <text x={272.5} y={130} textAnchor="middle" className="text-[9px] font-black fill-indigo-400">SETELAH (GEOCONNECT)</text>
                </g>
              </svg>

            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-950/40 border border-slate-800/80" id="stats-analysis-conclusion-box">
            <h5 className="text-xs font-bold uppercase text-indigo-400 tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Kesimpulan Analisis Kelas
            </h5>
            <p className="text-slate-300 text-[11.5px] mt-1.5 leading-relaxed font-sans">
              {selectedAspect === 0 && 'Siswa memperlihatkan lompatan pemahaman representasi visual grafik yang sangat masif. Guru tidak lagi perlu menggambar manual satu persatu di papan tulis karena siswa terbantu visualisasi interaktif.'}
              {selectedAspect === 1 && 'Pembelajaran satu arah (teacher-centered) berkurang signifikan. Setiap siswa berpartisipasi mempresentasikan pencerminan di kelompok interaktifnya.'}
              {selectedAspect === 2 && 'Persentase kelulusan KKM matematika meningkat dramatis. Siswa tidak sekedar menghafalkan rumus melainkan membuktikan letak bayangan.'}
              {selectedAspect === 3 && 'Keberadaan aplikasi dan worksheet digital dinilai sangat ramah pengguna oleh siswa, memupuk minat belajar mandiri berkelanjutan.'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
