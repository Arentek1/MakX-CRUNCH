import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Inbox,
  LayoutGrid,
  Loader2,
  LogIn,
  Pencil,
  Plus,
  Rows3,
  Trash2,
  X,
} from 'lucide-react';
import {
  STORY_ARC_LABELS,
  STORY_COMIC_PANELS,
  type StoryArc,
} from '../data/catalog';
import {
  deleteStoryPanel,
  fetchStoryMediaDataUrl,
  fetchStoryPanels,
  type StoryPanel,
} from '../lib/store';
import { SmartImage } from '../components/SmartImage';
import { StoryPanelModal } from '../components/StoryPanelModal';

interface StoryGalleryPageProps {
  isAdmin: boolean;
  authReady: boolean;
  isSignedIn: boolean;
  onSignIn: () => void;
  onOpenInquiries: () => void;
  onNotify: (kind: 'success' | 'error', message: string) => void;
}

type ArcFilter = 'all' | StoryArc;
type ViewMode = 'reader' | 'grid';

export function StoryGalleryPage({
  isAdmin,
  authReady,
  isSignedIn,
  onSignIn,
  onOpenInquiries,
  onNotify,
}: StoryGalleryPageProps) {
  const [cloudPanels, setCloudPanels] = useState<StoryPanel[]>([]);
  const [resolvedUrls, setResolvedUrls] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [arcFilter, setArcFilter] = useState<ArcFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('reader');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPanel, setEditingPanel] = useState<StoryPanel | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const hydrateMedia = useCallback(async (items: StoryPanel[]) => {
    const uploadItems = items.filter(
      (p) => p.imageSourceType === 'upload' && p.mediaId,
    );
    if (uploadItems.length === 0) return;

    const results = await Promise.allSettled(
      uploadItems.map(async (item) => {
        const dataUrl = await fetchStoryMediaDataUrl(item.mediaId!);
        return { id: item.id, dataUrl };
      }),
    );

    setResolvedUrls((prev) => {
      const next = { ...prev };
      for (const r of results) {
        if (r.status === 'fulfilled' && r.value.dataUrl) {
          next[r.value.id] = r.value.dataUrl;
        }
      }
      return next;
    });
  }, []);

  const loadGallery = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const rows = await fetchStoryPanels();
      setCloudPanels(rows);
      void hydrateMedia(rows);
    } catch {
      setLoadError('Custom uploaded photos could not be loaded right now. Showing the complete official MakX story comic.');
    } finally {
      setLoading(false);
    }
  }, [hydrateMedia]);

  useEffect(() => {
    void loadGallery();
  }, [loadGallery]);

  const builtinComicPanels: StoryPanel[] = useMemo(
    () =>
      STORY_COMIC_PANELS.map((page) => ({
        id: page.id,
        title: page.title,
        chapterNumber: page.chapterNumber,
        arc: page.arc,
        caption: page.caption,
        imageSourceType: 'catalog' as const,
        imageUrl: page.imageUrl,
        mediaId: '',
        aspectHint: page.aspectHint,
        ownerUid: 'official-comic',
      })),
    [],
  );

  const allPanels: StoryPanel[] = useMemo(() => {
    const merged = [...builtinComicPanels, ...cloudPanels];
    return merged.sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [builtinComicPanels, cloudPanels]);

  const arcCounts = useMemo(() => {
    const counts: Record<ArcFilter, number> = {
      all: allPanels.length,
      origin: 0,
      zombites: 0,
      'behind-the-crunch': 0,
      community: 0,
    };
    for (const p of allPanels) {
      counts[p.arc] = (counts[p.arc] || 0) + 1;
    }
    return counts;
  }, [allPanels]);

  const filteredPanels = useMemo(() => {
    if (arcFilter === 'all') return allPanels;
    return allPanels.filter((p) => p.arc === arcFilter);
  }, [allPanels, arcFilter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPanels.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPanels.length) % filteredPanels.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredPanels.length]);

  const getPanelSrc = (panel: StoryPanel): string | null => {
    if (panel.imageSourceType === 'upload') {
      return resolvedUrls[panel.id] || null;
    }
    return panel.imageUrl || null;
  };

  const handleDeletePanel = async (panel: StoryPanel) => {
    setDeletingId(panel.id);
    try {
      await deleteStoryPanel(panel);
      setCloudPanels((prev) => prev.filter((p) => p.id !== panel.id));
      setLightboxIndex(null);
      onNotify('success', `Removed "${panel.title}" from the gallery.`);
    } catch {
      onNotify('error', 'Could not delete panel right now.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaved = (saved: StoryPanel, isNew: boolean, previewDataUrl?: string) => {
    if (previewDataUrl) {
      setResolvedUrls((prev) => ({ ...prev, [saved.id]: previewDataUrl }));
    }
    setCloudPanels((prev) => {
      const updated = isNew
        ? [...prev, saved]
        : prev.map((p) => (p.id === saved.id ? saved : p));
      return updated.sort((a, b) => a.chapterNumber - b.chapterNumber);
    });
    onNotify(
      'success',
      isNew
        ? `Published "${saved.title}" — visible to all visitors now.`
        : `Updated "${saved.title}".`,
    );
  };

  const nextChapterNumber = useMemo(() => {
    if (allPanels.length === 0) return 1;
    return Math.max(...allPanels.map((p) => p.chapterNumber)) + 1;
  }, [allPanels]);

  const activeLightbox =
    lightboxIndex !== null ? filteredPanels[lightboxIndex] : null;

  const isCustomPanel = (panel: StoryPanel) => panel.ownerUid !== 'official-comic';

  return (
    <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#26262E] pb-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#F6C90E]">
            Complete Story · 47 Official Comic Pages
          </p>
          <h1
            className="font-display font-extrabold text-[#F5F5F2] tracking-tight leading-[0.95]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            MakX Story Gallery
          </h1>
          <p className="text-sm sm:text-base text-[#A8A8B3]">
            Read the full MakX story top to bottom, or jump directly into the Origin Story, Zombites Arc, and Behind the Crunch pages. Click any page for fullscreen view.
          </p>
        </div>

        {/* Owner Actions */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {authReady && isAdmin && (
            <>
              <button
                type="button"
                onClick={onOpenInquiries}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F5F5F2] border border-[#26262E] hover:border-[#F6C90E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Inbox className="w-4 h-4" />
                Inquiries
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditingPanel(null);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Story Photo
              </button>
            </>
          )}

          {authReady && !isSignedIn && (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#A8A8B3] hover:text-[#F5F5F2] border border-[#26262E] hover:border-[#F6C90E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Owner Sign In to Upload
            </button>
          )}
        </div>
      </div>

      {/* Arc Filter Tabs + View Mode Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141418] border border-[#26262E] rounded-xl">
          {(
            [
              { id: 'all', label: 'All Panels' },
              { id: 'origin', label: 'Origin Story' },
              { id: 'zombites', label: 'Zombites Arc' },
              { id: 'behind-the-crunch', label: 'Behind the Crunch' },
              { id: 'community', label: 'Community Art' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setArcFilter(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                arcFilter === tab.id
                  ? 'bg-[#F6C90E] text-[#0B0B0D]'
                  : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
              }`}
            >
              {tab.label} ({arcCounts[tab.id]})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <div
            className="inline-flex p-1 bg-[#141418] border border-[#26262E] rounded-xl"
            role="group"
            aria-label="Gallery layout"
          >
            <button
              type="button"
              onClick={() => setViewMode('reader')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'reader'
                  ? 'bg-[#26262E] text-[#F5F5F2]'
                  : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
              }`}
            >
              <Rows3 className="w-3.5 h-3.5" />
              Reader
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#26262E] text-[#F5F5F2]'
                  : 'text-[#A8A8B3] hover:text-[#F5F5F2]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {loadError && (
        <div className="p-4 rounded-xl bg-[#141418] border border-[#26262E] text-sm text-[#A8A8B3]">
          {loadError}
        </div>
      )}

      {/* Subtle Loading Indicator for Custom Cloud Uploads */}
      {loading && (
        <div className="flex items-center gap-2 text-xs text-[#A8A8B3]">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#F6C90E]" />
          Checking for newly uploaded story photos...
        </div>
      )}

      {filteredPanels.length === 0 ? (
        <div className="bg-[#141418] border border-[#26262E] rounded-2xl p-12 text-center space-y-3">
          <p className="font-display text-2xl font-bold text-[#F5F5F2]">
            No panels in this arc yet
          </p>
          <p className="text-sm text-[#A8A8B3]">
            Switch tabs to read the comic chapters, or sign in as the brand owner to upload new artwork into this section.
          </p>
        </div>
      ) : viewMode === 'reader' ? (
        /* Top-to-Bottom Continuous Comic Reader */
        <div className="max-w-3xl mx-auto space-y-8">
          {filteredPanels.map((panel, index) => {
            const imgSrc = getPanelSrc(panel);
            const editable = isAdmin && isCustomPanel(panel);
            return (
              <article
                key={panel.id}
                className="bg-[#141418] border border-[#26262E] rounded-2xl overflow-hidden"
              >
                <div className="px-5 py-3.5 border-b border-[#26262E] flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-mono tabular-nums text-[#F6C90E]">
                      Page {String(panel.chapterNumber).padStart(2, '0')} · {STORY_ARC_LABELS[panel.arc]}
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F2] tracking-tight truncate">
                      {panel.title}
                    </h2>
                  </div>

                  {editable && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPanel(panel);
                          setModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#F5F5F2] hover:text-[#F6C90E] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === panel.id}
                        onClick={() => void handleDeletePanel(panel)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#E03A2D] hover:text-[#ff6256] cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="block w-full bg-[#0B0B0D] cursor-pointer"
                  aria-label={`Open ${panel.title} fullscreen`}
                >
                  <SmartImage
                    src={imgSrc}
                    alt={`${panel.title} — Page ${panel.chapterNumber}`}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    fallbackTitle={
                      panel.imageSourceType === 'upload' && !imgSrc
                        ? 'Loading artwork...'
                        : panel.title
                    }
                    containerClassName="w-full"
                    className="w-full h-auto block"
                  />
                </button>

                {panel.caption && (
                  <p className="px-5 py-4 text-sm text-[#A8A8B3] leading-relaxed border-t border-[#26262E]">
                    {panel.caption}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        /* Compact Poster Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPanels.map((panel, index) => {
            const imgSrc = getPanelSrc(panel);
            const editable = isAdmin && isCustomPanel(panel);
            return (
              <article
                key={panel.id}
                className="group bg-[#141418] border border-[#26262E] hover:border-[#F6C90E]/55 rounded-2xl overflow-hidden flex flex-col transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="text-left block w-full overflow-hidden bg-[#0B0B0D] cursor-pointer focus-visible:outline-offset-[-2px]"
                  aria-label={`Open ${panel.title} in fullscreen viewer`}
                >
                  <SmartImage
                    src={imgSrc}
                    alt={panel.title}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    fallbackTitle={
                      panel.imageSourceType === 'upload' && !imgSrc
                        ? 'Loading artwork...'
                        : panel.title
                    }
                    containerClassName="w-full aspect-[3/4]"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-5 flex flex-col gap-2 flex-1">
                  <span className="text-xs font-mono tabular-nums text-[#A8A8B3]">
                    Page {String(panel.chapterNumber).padStart(2, '0')} · {STORY_ARC_LABELS[panel.arc]}
                  </span>

                  <h2 className="font-display text-2xl font-bold text-[#F5F5F2] tracking-tight leading-tight">
                    {panel.title}
                  </h2>

                  {panel.caption && (
                    <p className="text-sm text-[#A8A8B3] leading-relaxed line-clamp-2">
                      {panel.caption}
                    </p>
                  )}

                  {editable && (
                    <div className="mt-auto pt-3 flex items-center gap-2 border-t border-[#26262E]">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPanel(panel);
                          setModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5F5F2] hover:text-[#F6C90E] transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === panel.id}
                        onClick={() => void handleDeletePanel(panel)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E03A2D] hover:text-[#ff6256] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0B0D]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-mono tabular-nums text-[#F6C90E]">
                  Page {String(activeLightbox.chapterNumber).padStart(2, '0')} · {STORY_ARC_LABELS[activeLightbox.arc]}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F2] truncate">
                  {activeLightbox.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-11 h-11 rounded-lg bg-[#141418] border border-[#26262E] hover:border-[#F6C90E] text-[#F5F5F2] inline-flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close fullscreen view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#141418] border border-[#26262E] rounded-2xl overflow-hidden flex items-center justify-center min-h-[300px] max-h-[70vh]">
              <img
                src={getPanelSrc(activeLightbox) || ''}
                alt={activeLightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {filteredPanels.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPanels.length) %
                          filteredPanels.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0B0D]/80 border border-[#26262E] hover:border-[#F6C90E] text-[#F5F5F2] inline-flex items-center justify-center cursor-pointer"
                    aria-label="Previous panel"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPanels.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B0B0D]/80 border border-[#26262E] hover:border-[#F6C90E] text-[#F5F5F2] inline-flex items-center justify-center cursor-pointer"
                    aria-label="Next panel"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {activeLightbox.caption && (
              <p className="text-sm sm:text-base text-[#F5F5F2]/85 leading-relaxed max-w-3xl">
                {activeLightbox.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Upload / Edit Modal */}
      <StoryPanelModal
        open={modalOpen}
        editingPanel={editingPanel}
        editingPreviewUrl={editingPanel ? getPanelSrc(editingPanel) : null}
        nextChapterNumber={nextChapterNumber}
        onClose={() => {
          setModalOpen(false);
          setEditingPanel(null);
        }}
        onSaved={handleSaved}
      />
    </div>
  );
}
