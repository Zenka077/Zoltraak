'use client';

import { useState, useRef } from 'react';
import axios from 'axios';

interface Category {
  id: string;
  name: string;
  icon: string;
}

interface UploadFormProps {
  categories: Category[];
  onSuccess?: () => void;
}

export function UploadForm({ categories, onSuccess }: UploadFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [categoryId, setCategoryId] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
        setError(null);
      } else {
        setError('Please drop a video file');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
        setError(null);
      } else {
        setError('Please select a video file (mp4, webm, mov, etc.)');
      }
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput)) {
        setTags([...tags, tagInput]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!title) throw new Error('Title is required');
      if (!selectedFile) throw new Error('Video file is required');
      if (!categoryId) throw new Error('Category is required');

      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('categoryId', categoryId);
      formData.append('isPrivate', isPrivate.toString());
      formData.append('tags', JSON.stringify(tags));
      formData.append('video', selectedFile);

      const response = await axios.post('/api/videos/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded / (progressEvent.total || selectedFile.size)) * 100
          );
          setUploadProgress(progress);
        },
      });

      if (response.data.success) {
        setTitle('');
        setDescription('');
        setSelectedFile(null);
        setCategoryId('');
        setTags([]);
        setUploadProgress(0);
        onSuccess?.();
      }
    } catch (err: any) {
      setError(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="glass-card p-4 border-red-600/30 bg-red-600/10">
          <p className="text-red-300 text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Drag-Drop Zone */}
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
          isDragging
            ? 'border-violet-500 bg-violet-600/10'
            : 'border-slate-700 hover:border-violet-600'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {selectedFile ? (
          <div className="space-y-4">
            <div className="text-5xl">✓</div>
            <h3 className="font-bold text-lg text-green-400">{selectedFile.name}</h3>
            <p className="text-slate-400 text-sm">
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedFile(null);
                setUploadProgress(0);
              }}
              className="btn-secondary text-sm"
            >
              Change File
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-5xl">📹</div>
            <div>
              <h3 className="font-bold text-lg mb-2">Drop your video here</h3>
              <p className="text-slate-400 mb-4">or</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary"
              >
                Browse Files
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-4">
              Supports: MP4, WebM, MOV • Max 2GB
            </p>
          </div>
        )}
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter video title"
          maxLength={255}
          className="input-premium w-full"
        />
        <p className="text-xs text-slate-400 mt-2">
          {title.length}/255
        </p>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell viewers about your video..."
          maxLength={5000}
          rows={4}
          className="input-premium w-full resize-none"
        />
        <p className="text-xs text-slate-400 mt-2">
          {description.length}/5000
        </p>
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          Category
        </label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="input-premium w-full"
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-semibold text-slate-200 mb-3">
          Tags
        </label>
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleAddTag}
          placeholder="Add tags and press Enter"
          className="input-premium w-full mb-3"
        />
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <div
              key={tag}
              className="badge-primary flex items-center gap-2 cursor-pointer hover:bg-violet-600/30 transition"
              onClick={() => handleRemoveTag(tag)}
            >
              {tag}
              <span className="text-lg">×</span>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy */}
      <div className="flex items-center gap-3 glass-card p-4">
        <input
          type="checkbox"
          id="private"
          checked={isPrivate}
          onChange={(e) => setIsPrivate(e.target.checked)}
          className="w-5 h-5 rounded cursor-pointer"
        />
        <label htmlFor="private" className="flex-1 cursor-pointer">
          <p className="font-semibold text-slate-200">Make this video private</p>
          <p className="text-xs text-slate-400">Only you can see this video</p>
        </label>
      </div>

      {/* Upload Progress */}
      {loading && uploadProgress > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-300">Uploading...</span>
            <span className="text-violet-400">{uploadProgress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-cyan-600 transition-all"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || !selectedFile}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? `Uploading... ${uploadProgress}%` : 'Upload Video'}
      </button>
    </form>
  );
}
