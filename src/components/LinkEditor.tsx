/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Settings2, 
  RotateCcw, 
  HelpCircle, 
  Check, 
  ExternalLink,
  ChevronDown, 
  ChevronUp, 
  Link2,
  FileCode,
  Sparkles
} from 'lucide-react';
import { GeoLink } from '../types';

interface LinkEditorProps {
  links: GeoLink[];
  onUpdateLinks: (updated: GeoLink[]) => void;
  onResetToDefault: () => void;
}

export default function LinkEditor({ links, onUpdateLinks, onResetToDefault }: LinkEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempUrl, setTempUrl] = useState('');
  const [tempTitle, setTempTitle] = useState('');
  const [tempDesc, setTempDesc] = useState('');
  const [copyCodeSuccess, setCopyCodeSuccess] = useState(false);

  // Initialize edit mode for a specific link
  const startEditing = (link: GeoLink) => {
    setEditingId(link.id);
    setTempUrl(link.url);
    setTempTitle(link.title);
    setTempDesc(link.description);
  };

  // Save the modified link details
  const saveLink = (id: string) => {
    const updated = links.map(link => {
      if (link.id === id) {
        return {
          ...link,
          title: tempTitle,
          url: tempUrl,
          description: tempDesc
        };
      }
      return link;
    });
    onUpdateLinks(updated);
    setEditingId(null);
  };

  // Dynamic JSX representation of URLs to copy-paste easily
  const getJsonRepresentation = () => {
    return JSON.stringify(links.map(l => ({ id: l.id, title: l.title, url: l.url })), null, 2);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(getJsonRepresentation());
    setCopyCodeSuccess(true);
    setTimeout(() => {
      setCopyCodeSuccess(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-blue-900/5 p-6 lg:p-8" id="link-configurator-box">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6" id="editor-header">
        <div>
          <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full mb-2">
            <Settings2 className="w-3 h-3 animate-spin-slow" /> PANEL CONFIGURATOR
          </span>
          <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Konfigurasi Mandiri URL Linktree
          </h3>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
            Sesuai anjuran panitia INOBEL, panah navigasi diatur agar mengarah ke file inovasi Anda. Untuk penilaian, silakan edit dan sesuaikan tautan di bawah ini.
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={onResetToDefault}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:text-white hover:bg-rose-600 bg-rose-50 rounded-xl transition duration-250 border border-thin border-rose-100"
            title="Kembalikan semua URL ke placeholder default GeoConnect"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Default
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition duration-250 ${
              isOpen 
                ? 'bg-slate-800 text-white' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/15'
            }`}
          >
            {isOpen ? 'Tutup Panel' : 'Edit URL Hub'}
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-4 border-t border-slate-100 pt-5 animate-fade-in" id="link-editor-sliders-list">
          <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex flex-col md:flex-row items-start md:items-center gap-3 justify-between">
            <p className="text-xs text-indigo-900 leading-relaxed max-w-2xl font-medium">
              👉 <strong className="font-bold">Tips Penilaian Lomba:</strong> Anda dapat mengedit judul menu maupun URL lembar kerja atau portofolio untuk mengarah ke Google Drive, YouTube, blog sekolah, atau dokumen PDF Anda. Data langsung tersimpan di browser Anda secara instan!
            </p>
            <button
              onClick={handleCopyJson}
              className="flex items-center gap-1 px-3 py-1.5 bg-white border border-indigo-200 text-indigo-700 font-bold rounded-lg text-[10.5px] hover:bg-indigo-100 shrink-0 transition"
            >
              {copyCodeSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Disalin!
                </>
              ) : (
                <>
                  <FileCode className="w-3.5 h-3.5" />
                  Salin JSON URL
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {links.map((link) => {
              const isEditing = editingId === link.id;
              return (
                <div 
                  key={link.id} 
                  className={`p-4 rounded-2xl border transition duration-200 ${
                    isEditing 
                      ? 'bg-slate-50 border-indigo-300 ring-2 ring-indigo-50' 
                      : 'bg-white border-slate-100 hover:border-slate-200'
                  }`}
                  id={`edit-block-${link.id}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 text-[10.5px] font-bold text-slate-500 flex items-center justify-center font-mono">
                        {link.number}
                      </span>
                      <h4 className="font-bold text-slate-800 text-sm">{link.title}</h4>
                    </div>
                    
                    {!isEditing ? (
                      <button
                        onClick={() => startEditing(link)}
                        className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-lg transition"
                      >
                        Ubah URL
                      </button>
                    ) : (
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg transition"
                        >
                          Batal
                        </button>
                        <button
                          onClick={() => saveLink(link.id)}
                          className="text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-2.5 py-1 rounded-lg transition"
                        >
                          Simpan
                        </button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-2 mt-3 animate-fade-in">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Edit Label Menu:</label>
                        <input
                          type="text"
                          value={tempTitle}
                          onChange={(e) => setTempTitle(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 font-medium"
                          placeholder="Nama menu inovasi"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Edit Deskripsi Menu:</label>
                        <input
                          type="text"
                          value={tempDesc}
                          onChange={(e) => setTempDesc(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 text-slate-500"
                          placeholder="Deskripsi singkat konten link"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Tujuan URL:</label>
                        <input
                          type="text"
                          value={tempUrl}
                          onChange={(e) => setTempUrl(e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500 font-mono text-indigo-700"
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs text-slate-500 line-clamp-1 mb-2 font-medium">{link.description}</p>
                      <div className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-lg py-1 px-2.5 transition">
                        <Link2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span className="text-[11px] font-mono text-slate-500 line-clamp-1 break-all select-all flex-1">{link.url}</span>
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 shrink-0 select-none">
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
