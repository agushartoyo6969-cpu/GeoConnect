/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Layers, 
  ZoomIn, 
  X,
  MessageSquare,
  BookOpen
} from 'lucide-react';
import { GALLERY_PHOTOS } from '../types';

export default function GallerySection() {
  const [filter, setFilter] = useState<string>('Semua');
  const [activePhoto, setActivePhoto] = useState<typeof GALLERY_PHOTOS[0] | null>(null);

  const categories = ['Semua', 'Aktivitas Kelas', 'Aplikasi Digital', 'Presentasi Inovasi'];

  const filteredPhotos = filter === 'Semua' 
    ? GALLERY_PHOTOS 
    : GALLERY_PHOTOS.filter(photo => photo.category === filter);

  return (
    <div className="space-y-6" id="gallery-main-section">
      {/* Category selector button tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2 mb-2" id="gallery-category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-xs font-bold rounded-full border transition duration-200 cursor-pointer ${
              filter === cat
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of documented actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-cards-grid">
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              key={photo.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-md shadow-slate-200/40 hover:shadow-xl hover:shadow-indigo-500/5 transition duration-300 flex flex-col justify-between"
              id={`gallery-item-${photo.id}`}
            >
              <div>
                <div className="relative overflow-hidden aspect-video bg-slate-100" id={`gallery-img-wrapper-${photo.id}`}>
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-indigo-950/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setActivePhoto(photo)}
                      className="p-2.5 bg-white text-indigo-900 rounded-full hover:bg-indigo-50 transform translate-y-2 group-hover:translate-y-0 transition duration-300 shadow-lg cursor-pointer"
                      title="Perbesar foto kegiatan"
                    >
                      <ZoomIn className="w-5 h-5 font-black" />
                    </button>
                  </div>
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-indigo-700 font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                    {photo.category}
                  </span>
                </div>

                <div className="p-5">
                  <h4 className="font-extrabold text-slate-800 text-base leading-snug mb-1.5">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {photo.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-slate-50 flex items-center gap-1 text-[10px] text-indigo-600 font-bold">
                <BookOpen className="w-3 h-3" /> Bukti Pelaksanaan Pembelajaran
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox / Foto Full Detail Modal Overlay */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
          id="gallery-lightbox"
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <img
              src={activePhoto.imageUrl}
              alt={activePhoto.title}
              referrerPolicy="no-referrer"
              className="w-full aspect-video object-cover"
            />

            <div className="p-6 bg-slate-50">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-indigo-100 text-indigo-800 font-bold text-[10px] uppercase.tracking-wider px-2.5 py-0.5 rounded-full">
                  {activePhoto.category}
                </span>
                <span className="text-slate-400 text-xs">• Dokumentasi INOBEL</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">{activePhoto.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
