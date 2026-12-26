import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  CATALOG_SEED_PANELS,
  type StoryArc,
} from '../data/catalog';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import type { CompressedImage } from './imageCompressor';

export type ImageSourceType = 'upload' | 'url' | 'catalog';
export type AspectHint = 'landscape' | 'portrait' | 'square';

export interface StoryPanel {
  id: string;
  title: string;
  chapterNumber: number;
  arc: StoryArc;
  caption: string;
  imageSourceType: ImageSourceType;
  imageUrl?: string;
  mediaId?: string;
  aspectHint: AspectHint;
  ownerUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type InquiryType = 'wholesale' | 'feedback' | 'general';
export type FlavourInterest = 'all' | 'hot-shot' | 'creamy-storm' | 'cheese-blast' | 'none';
export type InquiryStatus = 'new' | 'reviewed';

export interface InquiryRecord {
  id: string;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  companyOrCity: string;
  flavourInterest: FlavourInterest;
  message: string;
  status: InquiryStatus;
  createdAt?: Timestamp | null;
}

const mediaMemoryCache = new Map<string, string>();

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `${prefix}-${ts}-${rand}`;
}

export async function fetchStoryPanels(): Promise<StoryPanel[]> {
  const path = 'storyPanels';
  try {
    const q = query(
      collection(db, path),
      where('chapterNumber', '>=', 1),
      orderBy('chapterNumber', 'asc'),
      limit(60),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<StoryPanel, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchStoryMediaDataUrl(mediaId: string): Promise<string | null> {
  if (!mediaId) return null;
  const cached = mediaMemoryCache.get(mediaId);
  if (cached) return cached;

  const path = `storyMedia/${mediaId}`;
  try {
    const snap = await getDoc(doc(db, 'storyMedia', mediaId));
    if (!snap.exists()) return null;
    const dataUrl = String(snap.data().dataUrl || '');
    if (dataUrl) {
      mediaMemoryCache.set(mediaId, dataUrl);
    }
    return dataUrl || null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export interface CreateStoryPanelInput {
  title: string;
  chapterNumber: number;
  arc: StoryArc;
  caption: string;
  aspectHint: AspectHint;
  imageSourceType: ImageSourceType;
  imageUrl?: string;
  compressedImage?: CompressedImage;
}

export async function createStoryPanel(input: CreateStoryPanelInput): Promise<StoryPanel> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('You must be signed in as the brand owner to add story photos.');

  const panelId = makeSafeId('panel');
  const title = input.title.trim().slice(0, 120);
  const caption = input.caption.trim().slice(0, 600);
  const chapterNumber = Math.min(999, Math.max(1, Math.round(input.chapterNumber)));

  const batch = writeBatch(db);
  let mediaId = '';
  let imageUrl = '';

  if (input.imageSourceType === 'upload') {
    if (!input.compressedImage) {
      throw new Error('Please choose an image to upload.');
    }
    mediaId = makeSafeId('media');
    const mediaRef = doc(db, 'storyMedia', mediaId);
    batch.set(mediaRef, {
      dataUrl: input.compressedImage.dataUrl,
      mimeType: input.compressedImage.mimeType,
      byteSize: input.compressedImage.byteSize,
      width: input.compressedImage.width,
      height: input.compressedImage.height,
      ownerUid: uid,
      createdAt: serverTimestamp(),
    });
    mediaMemoryCache.set(mediaId, input.compressedImage.dataUrl);
  } else {
    imageUrl = (input.imageUrl || '').trim().slice(0, 500);
  }

  const panelRef = doc(db, 'storyPanels', panelId);
  batch.set(panelRef, {
    title,
    chapterNumber,
    arc: input.arc,
    caption,
    imageSourceType: input.imageSourceType,
    imageUrl,
    mediaId,
    aspectHint: input.aspectHint,
    ownerUid: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `storyPanels/${panelId}`);
  }

  return {
    id: panelId,
    title,
    chapterNumber,
    arc: input.arc,
    caption,
    imageSourceType: input.imageSourceType,
    imageUrl,
    mediaId,
    aspectHint: input.aspectHint,
    ownerUid: uid,
  };
}

export interface UpdateStoryPanelInput {
  id: string;
  title: string;
  chapterNumber: number;
  arc: StoryArc;
  caption: string;
  aspectHint: AspectHint;
  imageSourceType: ImageSourceType;
  imageUrl?: string;
  existingMediaId?: string;
  newCompressedImage?: CompressedImage;
}

export async function updateStoryPanel(input: UpdateStoryPanelInput): Promise<StoryPanel> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('You must be signed in as the brand owner to edit story photos.');

  const title = input.title.trim().slice(0, 120);
  const caption = input.caption.trim().slice(0, 600);
  const chapterNumber = Math.min(999, Math.max(1, Math.round(input.chapterNumber)));

  const batch = writeBatch(db);
  let mediaId = input.existingMediaId || '';
  let imageUrl = (input.imageUrl || '').trim().slice(0, 500);

  if (input.newCompressedImage) {
    mediaId = makeSafeId('media');
    const mediaRef = doc(db, 'storyMedia', mediaId);
    batch.set(mediaRef, {
      dataUrl: input.newCompressedImage.dataUrl,
      mimeType: input.newCompressedImage.mimeType,
      byteSize: input.newCompressedImage.byteSize,
      width: input.newCompressedImage.width,
      height: input.newCompressedImage.height,
      ownerUid: uid,
      createdAt: serverTimestamp(),
    });
    mediaMemoryCache.set(mediaId, input.newCompressedImage.dataUrl);
    imageUrl = '';
  }

  const panelRef = doc(db, 'storyPanels', input.id);
  batch.update(panelRef, {
    title,
    chapterNumber,
    arc: input.arc,
    caption,
    imageSourceType: input.newCompressedImage ? 'upload' : input.imageSourceType,
    imageUrl: input.newCompressedImage ? '' : imageUrl,
    mediaId: input.newCompressedImage || input.imageSourceType === 'upload' ? mediaId : '',
    aspectHint: input.aspectHint,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `storyPanels/${input.id}`);
  }

  if (input.newCompressedImage && input.existingMediaId) {
    try {
      await deleteDoc(doc(db, 'storyMedia', input.existingMediaId));
      mediaMemoryCache.delete(input.existingMediaId);
    } catch {
      // Old media cleanup is best-effort
    }
  }

  return {
    id: input.id,
    title,
    chapterNumber,
    arc: input.arc,
    caption,
    imageSourceType: input.newCompressedImage ? 'upload' : input.imageSourceType,
    imageUrl: input.newCompressedImage ? '' : imageUrl,
    mediaId: input.newCompressedImage || input.imageSourceType === 'upload' ? mediaId : '',
    aspectHint: input.aspectHint,
    ownerUid: uid,
  };
}

export async function deleteStoryPanel(panel: StoryPanel): Promise<void> {
  const path = `storyPanels/${panel.id}`;
  const batch = writeBatch(db);
  batch.delete(doc(db, 'storyPanels', panel.id));
  if (panel.mediaId) {
    batch.delete(doc(db, 'storyMedia', panel.mediaId));
  }
  try {
    await batch.commit();
    if (panel.mediaId) {
      mediaMemoryCache.delete(panel.mediaId);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedCatalogStoryPanels(): Promise<StoryPanel[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in as the brand owner to load the catalog story panels.');

  const batch = writeBatch(db);
  const created: StoryPanel[] = [];

  for (const item of CATALOG_SEED_PANELS) {
    const ref = doc(db, 'storyPanels', item.id);
    batch.set(ref, {
      title: item.title,
      chapterNumber: item.chapterNumber,
      arc: item.arc,
      caption: item.caption,
      imageSourceType: 'catalog' as ImageSourceType,
      imageUrl: item.imageUrl,
      mediaId: '',
      aspectHint: item.aspectHint,
      ownerUid: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    created.push({
      id: item.id,
      title: item.title,
      chapterNumber: item.chapterNumber,
      arc: item.arc,
      caption: item.caption,
      imageSourceType: 'catalog',
      imageUrl: item.imageUrl,
      mediaId: '',
      aspectHint: item.aspectHint,
      ownerUid: uid,
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'storyPanels');
  }

  return created;
}

export interface SubmitInquiryInput {
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  companyOrCity: string;
  flavourInterest: FlavourInterest;
  message: string;
}

export async function submitInquiry(input: SubmitInquiryInput): Promise<void> {
  const inquiryId = makeSafeId('inq');
  const path = `inquiries/${inquiryId}`;
  try {
    await setDoc(doc(db, 'inquiries', inquiryId), {
      type: input.type,
      name: input.name.trim().slice(0, 100),
      email: input.email.trim().slice(0, 160),
      phone: input.phone.trim().slice(0, 30),
      companyOrCity: input.companyOrCity.trim().slice(0, 120),
      flavourInterest: input.flavourInterest,
      message: input.message.trim().slice(0, 1500),
      status: 'new',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchInquiries(): Promise<InquiryRecord[]> {
  const path = 'inquiries';
  try {
    const q = query(
      collection(db, path),
      where('createdAt', '!=', null),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<InquiryRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiry(id: string): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'inquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
