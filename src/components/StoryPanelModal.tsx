import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { Link2, Loader2, Upload, X } from 'lucide-react';
import { STORY_ARC_LABELS, type StoryArc } from '../data/catalog';
import {
  compressImageFile,
  formatBytes,
  type CompressedImage,
} from '../lib/imageCompressor';
import {
  createStoryPanel,
  updateStoryPanel,
  type AspectHint,
  type StoryPanel,
} from '../lib/store';

interface StoryPanelModalProps {
  open: boolean;
  editingPanel: StoryPanel | null;
  editingPreviewUrl?: string | null;
  nextChapterNumber: number;
  onClose: () => void;
  onSaved: (panel: StoryPanel, isNew: boolean, previewDataUrl?: string) => void;
}

export function StoryPanelModal({
  open,
  editingPanel,
  editingPreviewUrl,
  nextChapterNumber,
  onClose,
  onSaved,
}: StoryPanelModalProps) {
  const [sourceMode, setSourceMode] = useState<'upload' | 'url'>('upload');
  const [title, setTitle] = useState('');
  const [chapterNumber, setChapterNumber] = useState(nextChapterNumber);
  const [arc, setArc] = useState<StoryArc>('origin');
  const [aspectHint, setAspectHint] = useState<AspectHint>('landscape');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [compressed, setCompressed] = useState<CompressedImage | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [originalSize, setOriginalSize] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setError('');
    setCompressing(false);
    setSaving(false);
    setCompressed(null);
    setOriginalSize(null);

    if (editingPanel) {
      setTitle(editingPanel.title);
      setChapterNumber(editingPanel.chapterNumber);
      setArc(editingPanel.arc);
      setAspectHint(editingPanel.aspectHint);
      setCaption(editingPanel.caption);
      if (editingPanel.imageSourceType === 'url' || editingPanel.imageSourceType === 'catalog') {
        setSourceMode('url');
        setImageUrl(editingPanel.imageUrl || '');
      } else {
        setSourceMode('upload');
        setImageUrl('');
      }
    } else {
      setTitle('');
      setChapterNumber(nextChapterNumber);
      setArc('origin');
      setAspectHint('landscape');
      setCaption('');
      setSourceMode('upload');
      setImageUrl('');
    }
  }, [open, editingPanel, nextChapterNumber]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, saving, onClose]);

  if (!open) return null;

  const processFile = async (file: File) => {
    setError('');
    setCompressing(true);
    setOriginalSize(file.size);
    try {
      const result = await compressImageFile(file);
      setCompressed(result);
      if (result.width > result.height * 1.15) {
        setAspectHint('landscape');
      } else if (result.height > result.width * 1.15) {
        setAspectHint('portrait');
      } else {
        setAspectHint('square');
      }
    } catch (err) {
      setCompressed(null);
      setOriginalSize(null);
      setError(err instanceof Error ? err.message : 'Could not optimize that image.');
    } finally {
      setCompressing(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please enter a title for this story panel.');
      return;
    }

    if (chapterNumber < 1 || chapterNumber > 999 || Number.isNaN(chapterNumber)) {
      setError('Chapter number must be between 1 and 999.');
      return;
    }

    if (sourceMode === 'url') {
      const trimmed = imageUrl.trim();
      if (!trimmed.startsWith('https://') && !trimmed.startsWith('/assets/')) {
        setError('Image URL must start with https:// (or choose Upload Image File).');
        return;
      }
    } else if (!editingPanel && !compressed) {
      setError('Please select an AI-generated image file to upload.');
      return;
    }

    setSaving(true);
    try {
      if (editingPanel) {
        const updated = await updateStoryPanel({
          id: editingPanel.id,
          title,
          chapterNumber,
          arc,
          caption,
          aspectHint,
          imageSourceType:
            sourceMode === 'url'
              ? imageUrl.trim().startsWith('/assets/')
                ? 'catalog'
                : 'url'
              : editingPanel.imageSourceType === 'upload' || compressed
                ? 'upload'
                : editingPanel.imageSourceType,
          imageUrl: sourceMode === 'url' ? imageUrl.trim() : undefined,
          existingMediaId: editingPanel.mediaId,
          newCompressedImage: compressed || undefined,
        });
        onSaved(updated, false, compressed?.dataUrl);
      } else {
        const created = await createStoryPanel({
          title,
          chapterNumber,
          arc,
          caption,
          aspectHint,
          imageSourceType:
            sourceMode === 'upload'
              ? 'upload'
              : imageUrl.trim().startsWith('/assets/')
                ? 'catalog'
                : 'url',
          imageUrl: sourceMode === 'url' ? imageUrl.trim() : undefined,
          compressedImage: compressed || undefined,
        });
        onSaved(created, true, compressed?.dataUrl);
      }
      onClose();
    } catch (err) {
      setError(
        err instanceof Error && err.message.includes('permission')
          ? 'Permission denied. Please sign in with the verified brand owner Google account.'
          : err instanceof Error
            ? err.message
            : 'Could not save story panel. Please try again.',
      );
    } finally {
      setSaving(false);
    }
  };

  const previewSrc =
    sourceMode === 'upload'
      ? compressed?.dataUrl || editingPreviewUrl || null
      : imageUrl.trim() || null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0B0D]/85 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={editingPanel ? 'Edit Story Panel' : 'Add Story Photo'}
      onClick={() => !saving && onClose()}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#141418] border border-[#26262E] rounded-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#F5F5F2] tracking-tight">
              {editingPanel ? 'Edit Story Panel' : 'Add Story Photo'}
            </h2>
            <p className="text-sm text-[#A8A8B3] mt-1">
              Upload your AI-generated MakX artwork. Images are optimized automatically and published to all visitors.
            </p>
          </div>
          <button
            type="button"
            onClick={() => !saving && onClose()}
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#A8A8B3] hover:text-[#F5F5F2] hover:bg-[#1C1C22] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Source Tabs */}
          <div className="inline-flex p-1 bg-[#0B0B0D] border border-[#26262E] rounded-lg">
            <button
              type="button"
              onClick={() => setSourceMode('upload')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                sourceMode === 'upload'
                  ? 'bg-[#F6C90E] text-[#0B0B0D]'
                  : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Image File
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('url')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                sourceMode === 'url'
                  ? 'bg-[#F6C90E] text-[#0B0B0D]'
                  : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              Paste Image URL
            </button>
          </div>

          {sourceMode === 'upload' ? (
            <div className="space-y-3">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${
                  dragging
                    ? 'border-[#F6C90E] bg-[#F6C90E]/10'
                    : 'border-[#26262E] bg-[#0B0B0D] hover:border-[#F6C90E]/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void processFile(file);
                  }}
                />
                {compressing ? (
                  <div className="py-4 flex flex-col items-center gap-2 text-sm text-[#A8A8B3]">
                    <Loader2 className="w-5 h-5 animate-spin text-[#F6C90E]" />
                    Optimizing image for fast cloud loading...
                  </div>
                ) : (
                  <div className="space-y-2 py-2">
                    <Upload className="w-6 h-6 text-[#F6C90E] mx-auto" />
                    <p className="text-sm font-medium text-[#F5F5F2]">
                      Drop your AI story photo here, or click to browse
                    </p>
                    <p className="text-xs text-[#A8A8B3]">
                      Supports JPEG, PNG, or WebP · Automatically compressed for cloud storage
                    </p>
                  </div>
                )}
              </div>

              {compressed && (
                <p className="text-xs text-[#49B63E] font-mono tabular-nums">
                  Ready to publish · {compressed.width}×{compressed.height}px · {formatBytes(compressed.byteSize)}
                  {originalSize ? ` (from ${formatBytes(originalSize)})` : ''}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-1.5">
              <label htmlFor="panel-url" className="block text-sm font-medium text-[#F5F5F2]">
                Direct Image URL
              </label>
              <input
                id="panel-url"
                type="url"
                value={imageUrl}
                maxLength={500}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/makx-chapter-01.jpg"
                className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none"
              />
            </div>
          )}

          {previewSrc && (
            <div className="rounded-xl overflow-hidden border border-[#26262E] bg-[#0B0B0D] max-h-56 flex items-center justify-center">
              <img
                src={previewSrc}
                alt="Story panel preview"
                className="max-h-56 w-auto object-contain"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8 space-y-1.5">
              <label htmlFor="panel-title" className="block text-sm font-medium text-[#F5F5F2]">
                Panel Title *
              </label>
              <input
                id="panel-title"
                type="text"
                value={title}
                maxLength={120}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Chapter 5 — The Zombites Strike Back"
                className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-4 space-y-1.5">
              <label htmlFor="panel-chapter" className="block text-sm font-medium text-[#F5F5F2]">
                Order # *
              </label>
              <input
                id="panel-chapter"
                type="number"
                min={1}
                max={999}
                value={chapterNumber}
                onChange={(e) => setChapterNumber(Number(e.target.value))}
                className="w-full px-4 py-2.5 text-sm font-mono tabular-nums bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] focus:border-[#F6C90E] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="panel-arc" className="block text-sm font-medium text-[#F5F5F2]">
                Story Arc
              </label>
              <select
                id="panel-arc"
                value={arc}
                onChange={(e) => setArc(e.target.value as StoryArc)}
                className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] focus:border-[#F6C90E] focus:outline-none"
              >
                {(Object.keys(STORY_ARC_LABELS) as StoryArc[]).map((key) => (
                  <option key={key} value={key} className="bg-[#141418]">
                    {STORY_ARC_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="panel-aspect" className="block text-sm font-medium text-[#F5F5F2]">
                Gallery Frame Shape
              </label>
              <select
                id="panel-aspect"
                value={aspectHint}
                onChange={(e) => setAspectHint(e.target.value as AspectHint)}
                className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] focus:border-[#F6C90E] focus:outline-none"
              >
                <option value="landscape" className="bg-[#141418]">Landscape (Wide)</option>
                <option value="portrait" className="bg-[#141418]">Portrait (Tall Poster)</option>
                <option value="square" className="bg-[#141418]">Square (1:1)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="panel-caption" className="block text-sm font-medium text-[#F5F5F2]">
              Caption or Dialogue
            </label>
            <textarea
              id="panel-caption"
              rows={3}
              value={caption}
              maxLength={600}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write the story moment, dialogue, or behind-the-scenes note..."
              className="w-full px-4 py-2.5 text-sm bg-[#0B0B0D] border border-[#26262E] rounded-lg text-[#F5F5F2] placeholder:text-[#A8A8B3]/50 focus:border-[#F6C90E] focus:outline-none resize-y"
            />
            <div className="text-right text-xs font-mono tabular-nums text-[#A8A8B3]/70">
              {caption.length}/600
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-[#E03A2D]/12 border border-[#E03A2D]/35 text-sm text-[#F5F5F2]">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#26262E]">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-[#A8A8B3] hover:text-[#F5F5F2] rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || compressing}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {editingPanel ? 'Save Changes' : 'Publish Photo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
