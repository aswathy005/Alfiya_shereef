export interface WeddingWish {
  id: string;
  name: string;
  relation?: string;
  message: string;
  created_at: string;
}

export interface NewWishInput {
  name: string;
  relation?: string;
  message: string;
}

const LOCAL_STORAGE_KEY = 'alfiya-shereef-wishes-preview-v1';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, '') ?? '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export const IS_SHARED_WISHES_CONFIGURED = Boolean(
  SUPABASE_URL && SUPABASE_ANON_KEY
);

function buildSupabaseHeaders(extra?: Record<string, string>): HeadersInit {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

function readLocalWishes(): WeddingWish[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WeddingWish =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.message === 'string' &&
        typeof item.created_at === 'string'
    );
  } catch {
    return [];
  }
}

function writeLocalWishes(wishes: WeddingWish[]): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export async function fetchWishes(): Promise<WeddingWish[]> {
  if (IS_SHARED_WISHES_CONFIGURED) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/wishes?select=id,name,relation,message,created_at&order=created_at.desc&limit=100`,
      { headers: buildSupabaseHeaders() }
    );
    if (!res.ok) {
      throw new Error('Could not load greetings right now.');
    }
    const rows = (await res.json()) as WeddingWish[];
    return Array.isArray(rows) ? rows : [];
  }

  return readLocalWishes();
}

export async function submitWish(input: NewWishInput): Promise<WeddingWish> {
  const cleanName = input.name.trim().slice(0, 80);
  const cleanRelation = input.relation?.trim().slice(0, 60) || undefined;
  const cleanMessage = input.message.trim().slice(0, 500);

  if (!cleanName || cleanMessage.length < 2) {
    throw new Error('Please enter your name and a short blessing.');
  }

  if (IS_SHARED_WISHES_CONFIGURED) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/wishes`, {
      method: 'POST',
      headers: buildSupabaseHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify({
        name: cleanName,
        relation: cleanRelation ?? null,
        message: cleanMessage,
      }),
    });
    if (!res.ok) {
      throw new Error('Could not save your greeting. Please try again.');
    }
    const inserted = (await res.json()) as WeddingWish[];
    if (Array.isArray(inserted) && inserted[0]) {
      return inserted[0];
    }
    return {
      id: `${Date.now()}`,
      name: cleanName,
      relation: cleanRelation,
      message: cleanMessage,
      created_at: new Date().toISOString(),
    };
  }

  const wish: WeddingWish = {
    id:
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: cleanName,
    relation: cleanRelation,
    message: cleanMessage,
    created_at: new Date().toISOString(),
  };
  const updated = [wish, ...readLocalWishes()].slice(0, 100);
  writeLocalWishes(updated);
  return wish;
}
