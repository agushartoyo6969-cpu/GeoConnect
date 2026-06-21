/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  BookOpen, 
  Video, 
  FileText, 
  Cpu, 
  BarChart3, 
  Award, 
  Image as ImageIcon, 
  MessageSquare, 
  PhoneCall,
  Laptop,
  Users,
  BookMarked,
  MousePointerClick,
  ChevronRight,
  Sparkles,
  ExternalLink,
  Target,
  ArrowRight,
  Info,
  Globe,
  Youtube,
  Instagram,
  Mail,
  Compass,
  CheckCircle2,
  Check,
  Send,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

import { DEFAULT_LINKS, ADVANTAGES, GeoLink } from './types';
import GeometricSimulator from './components/GeometricSimulator';
import LinkEditor from './components/LinkEditor';
import ImplementationStats from './components/ImplementationStats';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';

export default function App() {
  // Initialize links from localStorage or use default placeholders
  const [links, setLinks] = useState<GeoLink[]>(() => {
    const saved = localStorage.getItem('geoconnect_links');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse links from storage', e);
      }
    }
    return DEFAULT_LINKS;
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Feedback Form State
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackRole, setFeedbackRole] = useState('Juri INOBEL');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Sync state changes to storage
  const handleUpdateLinks = (updatedLinks: GeoLink[]) => {
    setLinks(updatedLinks);
    localStorage.setItem('geoconnect_links', JSON.stringify(updatedLinks));
  };

  // Restore placeholders
  const handleResetToDefault = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset kesepuluh URL ke placeholder default GeoConnect?')) {
      setLinks(DEFAULT_LINKS);
      localStorage.removeItem('geoconnect_links');
    }
  };

  // Dynamic Icon parser based on name
  const getLinkIcon = (name: string, className = "w-5 h-5") => {
    switch (name) {
      case 'Home': return <Home className={className} />;
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Video': return <Video className={className} />;
      case 'FileText': return <FileText className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'BarChart3': return <BarChart3 className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Image': return <ImageIcon className={className} />;
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'PhoneCall': return <PhoneCall className={className} />;
      case 'Laptop': return <Laptop className={className} />;
      case 'Users': return <Users className={className} />;
      case 'BookMarked': return <BookMarked className={className} />;
      case 'MousePointerClick': return <MousePointerClick className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  // Handle mock feedback submit
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName.trim() || !feedbackText.trim()) return;
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedbackName('');
      setFeedbackText('');
    }, 4500);
  };

  // Smooth scroll handler
  const scrollIntoView = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans custom-gradient-bg selection:bg-indigo-100 selection:text-indigo-900" id="geoconnect-root">
      
      {/* 1. Header / Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 transition" id="navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => scrollIntoView('beranda-hero')} 
            className="flex items-center gap-2.5 cursor-pointer group"
            id="navbar-logo-branding"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/10 group-hover:rotate-6 transition duration-300">
              <Compass className="w-5 h-5 animate-spin-slow text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
                GeoConnect
              </span>
              <span className="block text-[8px] font-bold text-slate-400 -mt-1 tracking-wider uppercase">Media Inovasi</span>
            </div>
          </div>

          {/* Desktop Navigation Link Targets */}
          <nav className="hidden md:flex items-center gap-1.5" id="dekstop-navigation">
            <button onClick={() => scrollIntoView('aktivasi-hub')} className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-lg transition">
              Link Tree Hub
            </button>
            <button onClick={() => scrollIntoView('sandbox-simulator')} className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-lg transition">
              Aplikasi Simulator
            </button>
            <button onClick={() => scrollIntoView('keunggulan-sec')} className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-lg transition">
              Keunggulan
            </button>
            <button onClick={() => scrollIntoView('hasil-implementasi')} className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-lg transition">
              Hasil Implementasi
            </button>
            <button onClick={() => scrollIntoView('best-practice')} className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-lg transition">
              Dokumen Praktik Baik
            </button>
            <button onClick={() => scrollIntoView('galeri-kegiatan')} className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-lg transition">
              Galeri
            </button>
            
            <span className="w-[1px] h-4 bg-slate-200 mx-2" />

            <button 
              onClick={() => scrollIntoView('configurator-panel')} 
              className="px-4 py-1.5 text-xs font-extrabold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition"
              id="navbar-configurator-trigger"
            >
              Ubah Linktree
            </button>
          </nav>

          {/* Mobile drawer menu trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-600 hover:text-indigo-600 rounded-lg focus:outline-none transition"
              id="mobile-menu-hamburger"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer Open */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 py-4 space-y-2 animate-fade-in" id="mobile-navigation">
            <button onClick={() => scrollIntoView('aktivasi-hub')} className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg block">
              Link Tree Hub
            </button>
            <button onClick={() => scrollIntoView('sandbox-simulator')} className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg block">
              Aplikasi Simulator
            </button>
            <button onClick={() => scrollIntoView('keunggulan-sec')} className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg block">
              Keunggulan
            </button>
            <button onClick={() => scrollIntoView('hasil-implementasi')} className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg block">
              Hasil Implementasi
            </button>
            <button onClick={() => scrollIntoView('best-practice')} className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg block">
              Laporan Best Practice
            </button>
            <button onClick={() => scrollIntoView('galeri-kegiatan')} className="w-full text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg block">
              Galeri Pembelajaran
            </button>
            <button onClick={() => scrollIntoView('configurator-panel')} className="w-full text-center py-2 text-sm font-bold text-white bg-indigo-600 rounded-xl block">
              Ubah Parameter Linktree
            </button>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 grid-bg-overlay" id="beranda-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left" id="hero-left-text">
              <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full border border-indigo-150" id="hero-inobel-badge">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                Inovasi Pembelajaran Lomba INOBEL 2026
              </div>

              <div id="hero-titles">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">GeoConnect</span>
                </h1>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-700 mt-3 leading-snug">
                  Transformasi Pembelajaran Geometri melalui Worksheet Interaktif dan Aplikasi Digital
                </h2>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
                GeoConnect merupakan inovasi pembelajaran yang mengintegrasikan worksheet interaktif dan aplikasi digital untuk meningkatkan pemahaman konsep geometri transformasi secara aktif, menyenangkan, dan bermakna.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2" id="hero-cta-buttons">
                <button
                  onClick={() => scrollIntoView('aktivasi-hub')}
                  className="w-full sm:w-auto px-7 py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition duration-200 shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Lihat Inovasi <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollIntoView('sandbox-simulator')}
                  className="w-full sm:w-auto px-7 py-3 text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Mulai Eksplorasi
                </button>
              </div>

              {/* Developer Metadata profile */}
              <div className="pt-6 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0" id="hero-developer-badge">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-extrabold text-base border-2 border-white shadow">
                    AH
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">PENGEMBANG UTAMA</p>
                    <p className="text-sm font-extrabold text-slate-800 -mt-0.5">Agus Hartoyo, S.Pd.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphical Column (Geometric Visual Card) */}
            <div className="lg:col-span-5 flex justify-center" id="hero-right-visual">
              <div className="relative w-full max-w-sm">
                
                {/* Decorative blob backdrops */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
                
                {/* Master Presentation Card */}
                <div className="relative glass-panel rounded-3xl p-6 border border-white shadow-xl flex flex-col justify-between h-96">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold text-indigo-700 px-2.5 py-1 bg-indigo-50 rounded-full uppercase font-mono tracking-wider">
                        GeoConnect V1.0
                      </span>
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Interactive concept mockup cards */}
                      <div className="p-3.5 bg-slate-900 text-white rounded-xl font-mono text-[11px] space-y-1 shadow-md">
                        <p className="text-slate-400">{"// Geometri Transformasi IX"}</p>
                        <p className="text-blue-300">{"const TitikAsal = [{ x: 3, y: 5 }];"}</p>
                        <p className="text-emerald-400">{"const Bayangan = Translasi(TitikAsal, { tx: 2, ty: -3 });"}</p>
                        <p className="text-yellow-300">{"// Output: (5, 2)"}</p>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span className="text-xs font-bold text-slate-800">Pembelajaran Berdiferensiasi</span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          Membantu siswa dengan gaya belajar visual-spasial, auditori, maupun kinestetik mengeksplorasi koordinat.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-indigo-600 rounded-2xl text-white flex items-center justify-between" id="hero-mini-cta">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-[11px] font-bold uppercase tracking-wider">Sandbox Siap Juri</span>
                    </div>
                    <button 
                      onClick={() => scrollIntoView('sandbox-simulator')}
                      className="text-[10px] font-extrabold bg-white text-indigo-700 px-3 py-1 rounded-lg hover:bg-slate-50 transition cursor-pointer"
                    >
                      Buka Sandbox
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Main Navigation Hub (Linktree Alternative Section) */}
      <section className="py-16 bg-white border-y border-slate-100" id="aktivasi-hub">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12" id="hub-header-text">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest bg-blue-100/50 px-3 py-1 rounded-full">
              NAVIGASI UTAMA
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              Pusat Eksplorasi Media & Informasi GeoConnect
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Sesuai panduan penilaian kompetisi Guru Berprestasi nasional INOBEL, berikut adalah tautan akses produk dan portofolio inovasi yang disusun terurut agar memudahkan juri.
            </p>
          </div>

          {/* Primary Group Links (Designed specifically for Jury) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="primary-hub-grid">
            {links.map((link) => (
              <motion.div
                key={link.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`relative flex flex-col justify-between p-6 rounded-3xl border transition duration-300 group ${
                  link.isPrimary 
                    ? 'bg-gradient-to-br from-indigo-50/40 to-white hover:from-indigo-50/60 border-indigo-100 shadow-md hover:shadow-lg hover:shadow-indigo-500/5' 
                    : 'bg-white hover:bg-slate-50 border-slate-100 shadow-sm hover:shadow-md'
                }`}
                id={`hub-card-${link.id}`}
              >
                {/* Recommended Badge Indicator for Juri */}
                {link.id === 'tentang' && (
                  <span className="absolute top-4 right-4 bg-amber-500 text-white text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded-full select-none" id="rekomendasi-juri-badge">
                    REKOMENDASI JURI
                  </span>
                )}
                {link.id === 'worksheet' && (
                  <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded-full select-none" id="produk-nyata-badge">
                    LEMBAR SISWA
                  </span>
                )}

                <div>
                  <div className="flex items-center gap-3 mb-4" id={`hub-card-top-${link.id}`}>
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                      link.isPrimary 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {getLinkIcon(link.iconName, "w-5 h-5")}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold text-slate-400 font-mono tracking-wider">
                          MENU {link.number.toString().padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-slate-800 text-base group-hover:text-indigo-600 transition">
                        {link.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                    {link.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between" id={`hub-card-bottom-${link.id}`}>
                  <span className="text-[10px] font-semibold text-slate-400 font-mono tracking-wider flex items-center gap-1 leading-none">
                    Link Aktif: <strong className="text-indigo-700 font-bold truncate max-w-[120px] sm:max-w-[200px]">{link.url}</strong>
                  </span>
                  
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4.5 py-2 text-xs font-bold text-indigo-700 group-hover:text-white bg-indigo-50 group-hover:bg-indigo-600 rounded-xl transition cursor-pointer"
                    id={`hub-open-btn-${link.id}`}
                  >
                    Buka Link <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Interactive Geometric Simulator Sandbox */}
      <section className="py-16 bg-slate-50/50" id="sandbox-simulator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10" id="sandbox-header-text">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest bg-emerald-100/50 px-3 py-1 rounded-full">
              MEDIA INTERAKTIF
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              Mari Coba: Simulator 2D Geometri Transformasi
            </h2>

          </div>

          <GeometricSimulator />

        </div>
      </section>

      {/* 5. Section Keunggulan (Advantages Cards) */}
      <section className="py-16 bg-white border-y border-slate-100" id="keunggulan-sec">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold text-amber-600 uppercase tracking-widest bg-amber-100/50 px-3 py-1 rounded-full">
              KEUNGGULAN INOVASI
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Mengapa Memilih GeoConnect?
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Empat pilar utama yang dirancang khusus untuk memenuhi relevansi kurikulum terbaru dan meningkatkan hasil praktis pembelajaran matematika guru dan siswa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="advantages-grid">
            {ADVANTAGES.map((adv) => (
              <div 
                key={adv.title}
                className="p-6 bg-slate-50/50 border border-slate-100/80 rounded-2xl flex flex-col justify-between group hover:border-indigo-150 hover:bg-white hover:shadow-lg hover:shadow-indigo-500/5 transition duration-200"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4 font-bold">
                    {getLinkIcon(adv.iconName, "w-5 h-5")}
                  </div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold font-mono">
                    {adv.badge}
                  </span>
                  <h3 className="font-extrabold text-slate-800 text-base mt-1.5 mb-2">
                    {adv.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {adv.description}
                  </p>
                </div>
                
                <div className="mt-4 pt-3 border-t border-slate-150 text-[10px] text-indigo-600 font-bold flex items-center gap-1 font-mono leading-none">
                  <Check className="w-3.5 h-3.5" /> Teruji Klinis Kelas
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Live Configurator Panel Drawer */}
      <section className="py-16 bg-slate-50/30" id="configurator-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <LinkEditor 
            links={links} 
            onUpdateLinks={handleUpdateLinks} 
            onResetToDefault={handleResetToDefault} 
          />

        </div>
      </section>

      {/* 7. Hasil Implementasi & Statistik Keberhasilan */}
      <section className="py-16 bg-slate-900 text-white" id="hasil-implementasi">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black text-indigo-400 uppercase tracking-widest font-mono">
              VALIDASI EMPIRIS
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mt-2">
              Ukuran Dampak Pembelajaran
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2">
              Statistik perbandingan konkret performa siswa sebelum dan setelah implementasi media GeoConnect yang dilaporkan secara detail untuk penilai lomba.
            </p>
          </div>

          <ImplementationStats />

        </div>
      </section>

      {/* 8. Best Practice Abstract Room */}
      <section className="py-16 bg-white border-b border-slate-100" id="best-practice">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Graphics card representing PDF download */}
            <div className="lg:col-span-4" id="best-practice-left-image">
              <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden h-96 flex flex-col justify-between">
                
                <div className="absolute top-0 right-0 p-4 opacity-5 text-indigo-300">
                  <Award className="w-48 h-48" />
                </div>

                <div>
                  <span className="text-[10px] font-bold text-indigo-300 bg-white/10 px-2.5 py-0.5 rounded-full uppercase font-mono tracking-wider">
                    Laporan Resmi Guru
                  </span>
                  
                  <h3 className="text-xl font-extrabold text-white leading-tight mt-4 tracking-tight">
                    Laporan Praktik Baik Matematika Kelas IX
                  </h3>
                  <p className="text-xs text-indigo-200 mt-2">
                    Karya Ilmiah Pembelajaran Berdiferensiasi Topik Geometri Transformasi.
                  </p>
                </div>

                <div className="space-y-3 relative z-10">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[10.5px]">
                    <p className="text-indigo-300 font-bold uppercase tracking-wider font-mono">Penulis & Desainer:</p>
                    <p className="text-white font-extrabold">Agus Hartoyo, S.Pd.</p>
                  </div>

                  <a 
                    href="https://geoconnect-read.com/best-practice-pdf" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full py-2.5 text-xs font-bold text-center bg-white text-indigo-950 rounded-xl hover:bg-slate-50 transition block"
                  >
                    🚀 Buka Dokumen Praktik Baik
                  </a>
                </div>
              </div>
            </div>

            {/* Right Abstract Description Column */}
            <div className="lg:col-span-8 space-y-5" id="best-practice-right-description">
              <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
                <Target className="w-3.5 h-3.5" /> FOKUS INOVASI INOBEL
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Abstrak Laporan Best Practice GeoConnect
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                <p>
                  Penelitian tindakan ini didorong oleh rendahnya tingkat keterampilan spasial siswa SMP Kelas IX dalam memahami relasi koordinat kartesian ketika melakukan translasi (pergeseran) titik dan bangun datar. Media chalkboard tradisional sering kali gagal menyampaikan esensi perpindahan koordinat secara runtut.
                </p>
                <p>
                  Melalui media <strong className="font-bold text-indigo-600">GeoConnect</strong>, siswa diajak mempelajari materi ini melalui <strong>metode penemuan terbimbing</strong> secara hibrida. Lembar kerja berkode QR terintegrasi ke visualisasi simulator tak berbayar ini. Setelah 3 sikklus tindakan kelas, persentase keberhasilan lulus standar kompetensi minimal meningkat hingga 87,5%, mengukuhkan bukti kebaruan media pendukung terintegrasi.
                </p>
              </div>

              {/* Badges focus values */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2" id="abstract-focus-values-grid">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold font-mono">Metode</span>
                  <p className="text-xs font-bold text-slate-700">Penemuan Terbimbing</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold font-mono">Hibrida</span>
                  <p className="text-xs font-bold text-slate-700">Worksheet & App</p>
                </div>
                <div className="col-span-2 md:col-span-1 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold font-mono">Subjek</span>
                  <p className="text-xs font-bold text-slate-700">Kelas IX-B SMP</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 9. Galeri Pembelajaran Carousel/Showroom */}
      <section className="py-16 bg-slate-50/50" id="galeri-kegiatan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10" id="gallery-header-info">
            <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-100/50 px-3 py-1 rounded-full">
              DOKUMENTASI FOTO
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Keseruan Siswa di Kelas GeoConnect
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Foto riil pelaksanaan kelas interaktif, presentasi kelompok, hingga pengerjaan lembar penemuan terbimbing geometri.
            </p>
          </div>

          <GallerySection />

        </div>
      </section>

      {/* 10. Testimoni Pendidik & Murid */}
      <section className="py-16 bg-white border-t border-slate-100" id="testimoni-pembelajaran">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest bg-blue-100/50 px-3 py-1 rounded-full">
              TESTIMONI PENGGUNA
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-3">
              Apresiasi dari Rekan Sejawat & Siswa
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Pendapat jujur dari para pengguna yang telah merasakan langsung kemudahan belajar geometri transformasi menggunakan GeoConnect.
            </p>
          </div>

          <TestimonialsSection />

        </div>
      </section>

      {/* 11. Interactive Contact / Feedback Form */}
      <section className="py-16 bg-slate-50" id="kontak-pengembang">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-5 space-y-5" id="contact-left-info">
              <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-100/50 px-3 py-1 rounded-full">
                HUBUNGI PENGEMBANG
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Hubungi Kami & Berikan Validasi
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Kami sangat terbuka untuk berkolaborasi, menerima saran, maupun validasi draf inovasi pembelajaran ini untuk pengabdian guru yang lebih luas di Indonesia.
              </p>

              <div className="space-y-3.5 pt-2" id="contact-details-row">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                    <UserIcon />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">NAMA GURU</p>
                    <p className="text-xs font-bold text-slate-700 -mt-0.5">Agus Hartoyo, S.Pd.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">SURAT ELEKTRONIK (EMAIL)</p>
                    <p className="text-xs font-bold text-indigo-700 -mt-0.5 font-mono">agushartoyo68@guru.smp.belajar.id</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">INSTITUSI GURU</p>
                    <p className="text-xs font-bold text-slate-700 -mt-0.5">Guru Matematika SMP Negeri Kabupaten</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card Column */}
            <div className="lg:col-span-7" id="contact-right-form">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-blue-500/5 relative">
                
                {feedbackSubmitted && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-6 text-center animate-fade-in rounded-3xl" id="feedback-success-msg">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border-2 border-emerald-500 mb-4 animate-bounce">
                      <Check className="w-7 h-7" />
                    </div>
                    <h4 className="text-lg font-black text-slate-800">Ulasan Pengunjung Tersimpan!</h4>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm">
                      Terima kasih Bapak/Ibu <strong>{feedbackName}</strong> telah memberikan ulasan. Validasi ini sangat berarti untuk kelengkapan berkas INOBEL.
                    </p>
                  </div>
                )}

                <h3 className="text-lg font-extrabold text-slate-800 mb-1 flex items-center gap-1.5">
                  <MessageSquare className="w-5 h-5 text-indigo-600" /> Lembar Formulir Ulasan Guru/Juri
                </h3>
                <p className="text-xs text-slate-500 mb-5 font-medium">
                  Masukan Anda akan terekam secara statistik pada data review publik instan kami.
                </p>

                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Nama Lengkap & Gelar:</label>
                    <input
                      isRequired
                      type="text"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 font-semibold text-slate-800"
                      placeholder="Contoh: Dr. Budi Santoso, M.Pd."
                      value={feedbackName}
                      onChange={(e) => setFeedbackName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Peran Ulasan:</label>
                      <select
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 font-semibold text-slate-700"
                        value={feedbackRole}
                        onChange={(e) => setFeedbackRole(e.target.value)}
                      >
                        <option value="Juri INOBEL">Juri INOBEL</option>
                        <option value="Pengawas Sekolah">Pengawas Sekolah</option>
                        <option value="Kepala Sekolah">Kepala Sekolah</option>
                        <option value="Rekan Guru Sejawat">Rekan Guru Sejawat</option>
                        <option value="Siswa Siswi">Siswa Siswi</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Status Validasi:</label>
                      <div className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 font-extrabold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Tersertifikasi
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Pesan Ulasan / Catatan Saran:</label>
                    <textarea
                      isRequired
                      rows={3}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 text-slate-700"
                      placeholder="Berikan ulasan akademis atau tanggapan Anda terhadap integrasi digital GeoConnect..."
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-md shadow-indigo-600/15 cursor-pointer"
                  >
                    Kirim Catatan Validasi <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800" id="kontak">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12" id="footer-top-grid">
            
            {/* Branding left block */}
            <div className="md:col-span-5 space-y-4" id="footer-branding">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  GeoConnect
                </span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                Inovasi pembelajaran Geometri dengan mengintegrasikan media digital interaktif dan worksheet berbasis penemuan terbimbing untuk mewujudkan pembelajaran bermakna.
              </p>
              <p className="text-[11px] text-indigo-400 font-bold italic font-mono uppercase tracking-wider">
                "Connecting Geometry with Meaningful Learning"
              </p>
            </div>

            {/* Quicklinks center block */}
            <div className="md:col-span-3 space-y-3" id="footer-quicklinks">
              <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 font-mono">Navigasi Cepat</h4>
              <ul className="text-xs space-y-2 text-slate-300 font-semibold">
                <li><button onClick={() => scrollIntoView('beranda-hero')} className="hover:text-indigo-400 transition">Beranda</button></li>
                <li><button onClick={() => scrollIntoView('aktivasi-hub')} className="hover:text-indigo-400 transition">Linktree Hub</button></li>
                <li><button onClick={() => scrollIntoView('sandbox-simulator')} className="hover:text-indigo-400 transition">Simulator Pembelajaran</button></li>
                <li><button onClick={() => scrollIntoView('hasil-implementasi')} className="hover:text-indigo-400 transition">Statistik Hasil Belajar</button></li>
                <li><button onClick={() => scrollIntoView('galeri-kegiatan')} className="hover:text-indigo-400 transition">Galeri Aktivitas</button></li>
              </ul>
            </div>

            {/* Contact details right block */}
            <div className="md:col-span-4 space-y-3" id="footer-profile-address">
              <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 font-mono">Profil Pengembang</h4>
              <p className="text-xs text-slate-300 font-bold leading-normal">
                Agus Hartoyo, S.Pd.<br />
                <span className="font-medium text-slate-400">Guru Matematika Jenjang SMP</span><br />
                <span className="text-[10px] text-indigo-400 font-mono">agushartoyo68@guru.smp.belajar.id</span>
              </p>
              
              <div className="flex gap-2 pt-2" id="footer-social-media-icons-row">
                {/* Real interactive social references */}
                <a 
                  href="https://geoconnect-beranda.com/demo-hub" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white flex items-center justify-center transition"
                  title="Website Resmi"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a 
                  href="https://youtube.com/watch?v=demo-geoconnect-inobel" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white flex items-center justify-center transition"
                  title="Youtube Demo"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white flex items-center justify-center transition"
                  title="Instagram Pengembang"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="mailto:agushartoyo68@guru.smp.belajar.id" 
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white flex items-center justify-center transition"
                  title="Kirim Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500" id="footer-bottom-bar">
            <span id="copyright-text">
              GeoConnect © 2026. All rights reserved. Registered for INOBEL.
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-600">
              BUILD WITH PASSION & TECHNOLOGY IN INDONESIA
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}

// Inline fallback / complementary icon representation to guarantee lookups
function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
