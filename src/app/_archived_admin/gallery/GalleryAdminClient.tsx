'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { createClient } from '../../../lib/supabase/client';
import type { GalleryImage } from '../../../lib/supabase/types';
import { Loader2, Trash2, UploadCloud, ArrowUp, ArrowDown } from 'lucide-react';

export default function GalleryAdminClient() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ done: 0, total: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchImages = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from('gallery_images')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    setImages((data as GalleryImage[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadProgress({ done: 0, total: files.length });
    const supabase = createClient();

    const maxOrder = images.reduce((m, i) => Math.max(m, i.sort_order), 0);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filename = `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from('gallery')
        .upload(filename, file, { contentType: file.type, upsert: false });

      if (uploadErr) {
        console.error('Upload failed:', uploadErr);
        continue;
      }

      const { data: urlData } = supabase.storage.from('gallery').getPublicUrl(filename);
      const publicUrl = urlData.publicUrl;

      await supabase.from('gallery_images').insert({
        storage_path: filename,
        public_url: publicUrl,
        alt: file.name.replace(/\.[^.]+$/, ''),
        sort_order: maxOrder + i + 1,
      });

      setUploadProgress({ done: i + 1, total: files.length });
    }

    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    fetchImages();
  };

  const deleteImage = async (img: GalleryImage) => {
    if (!confirm(`Delete "${img.alt || 'this image'}"? This cannot be undone.`)) return;
    const supabase = createClient();
    await supabase.storage.from('gallery').remove([img.storage_path]);
    await supabase.from('gallery_images').delete().eq('id', img.id);
    setImages((prev) => prev.filter((i) => i.id !== img.id));
  };

  const move = async (img: GalleryImage, direction: 'up' | 'down') => {
    const idx = images.findIndex((i) => i.id === img.id);
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= images.length) return;
    const swap = images[swapIdx];

    const supabase = createClient();
    await Promise.all([
      supabase.from('gallery_images').update({ sort_order: swap.sort_order }).eq('id', img.id),
      supabase.from('gallery_images').update({ sort_order: img.sort_order }).eq('id', swap.id),
    ]);

    const next = [...images];
    next[idx] = { ...img, sort_order: swap.sort_order };
    next[swapIdx] = { ...swap, sort_order: img.sort_order };
    next.sort((a, b) => a.sort_order - b.sort_order);
    setImages(next);
  };

  return (
    <div>
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl text-forest">Gallery</h1>
          <p className="text-forest/60 text-sm mt-1">{images.length} images · drag to reorder, or use arrows</p>
        </div>
        <label className="flex items-center gap-2 px-5 py-3 bg-gold hover:bg-gold-light text-forest font-bold rounded-lg cursor-pointer">
          <UploadCloud className="w-5 h-5" />
          Upload images
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>

      {uploading && (
        <div className="mb-4 bg-white border border-forest/10 rounded-lg p-4 flex items-center gap-3">
          <Loader2 className="w-5 h-5 animate-spin text-gold" />
          <div className="flex-1">
            <div className="text-sm font-semibold text-forest">
              Uploading {uploadProgress.done}/{uploadProgress.total}
            </div>
            <div className="w-full h-1.5 bg-forest/10 rounded-full mt-1 overflow-hidden">
              <div
                className="h-full bg-gold transition-all"
                style={{ width: `${(uploadProgress.done / uploadProgress.total) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-forest/30" />
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-forest/10">
          <p className="text-forest/50">No images yet. Upload some to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div key={img.id} className="bg-white rounded-lg overflow-hidden border border-forest/10 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.public_url}
                alt={img.alt || ''}
                loading="lazy"
                className="w-full h-44 object-cover"
              />
              <div className="p-2 flex items-center justify-between gap-1">
                <div className="flex gap-1">
                  <button
                    onClick={() => move(img, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 rounded hover:bg-forest/5 disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-4 h-4 text-forest" />
                  </button>
                  <button
                    onClick={() => move(img, 'down')}
                    disabled={idx === images.length - 1}
                    className="p-1.5 rounded hover:bg-forest/5 disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-4 h-4 text-forest" />
                  </button>
                </div>
                <button
                  onClick={() => deleteImage(img)}
                  className="p-1.5 rounded hover:bg-red-50 text-red-600"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
