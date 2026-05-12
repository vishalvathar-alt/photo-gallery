"use client";
import React, { useState, useEffect, useRef } from "react";
import { UploadCloud, Image as ImageIcon, Loader2 } from "lucide-react";

export default function GalleryApp() {
  const [photos, setPhotos] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => { fetchPhotos(); }, []);
  const fetchPhotos = async () => {
    const res = await fetch("/api/photos");
    const data = await res.json();
    if (data.photos) setPhotos(data.photos);
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) setPhotos([data.photo, ...photos]);
    } catch (error) { alert("Upload failed!"); }
    finally { setIsUploading(false); if (fileInputRef.current) fileInputRef.current.value = ""; }
  };

  return (
    <main className="max-w-6xl mx-auto p-6 min-h-screen">
      <div className="flex flex-col items-center justify-center mb-12 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mt-10">
        <h1 className="text-3xl font-bold mb-2 text-slate-800">My Photo Gallery</h1>
        <p className="text-slate-500 mb-8">Upload and view your memories.</p>
        <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
        <button onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all disabled:opacity-70">
          {isUploading ? <Loader2 className="animate-spin w-5 h-5" /> : <UploadCloud className="w-5 h-5" />}
          {isUploading ? "Uploading..." : "Upload Photo"}
        </button>
      </div>
      {photos.length === 0 ? (
        <div className="flex flex-col items-center text-slate-400 mt-20"><ImageIcon className="w-16 h-16 mb-4 opacity-50" /><p>No photos yet. Upload your first one!</p></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {photos.map((photo) => (
            <div key={photo.id} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all bg-white border border-slate-100">
              <div className="aspect-square relative w-full overflow-hidden bg-slate-100">
                <img src={photo.url} alt={photo.originalName} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-slate-700 truncate">{photo.originalName}</p>
                <p className="text-xs text-slate-400">{new Date(photo.uploadDate).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}