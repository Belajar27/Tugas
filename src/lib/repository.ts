import { INITIAL_CORPORATE_DATA } from './placeholderData';
import { isSupabaseConfigured, supabase } from './supabase';
import { sanitizeImageUrl, slugify } from './validators';
import type {
  CareerOpening,
  ContactMessage,
  ContactStatus,
  CorporateDataset,
  GalleryItem,
  NewsArticle,
  ProfileSection,
  ServiceItem,
} from '../types/database';

const STORAGE_KEY = 'sorong_energi_local_dataset_v1';

function cloneInitial(): CorporateDataset {
  return {
    profiles: [...INITIAL_CORPORATE_DATA.profiles],
    services: [...INITIAL_CORPORATE_DATA.services],
    news: [...INITIAL_CORPORATE_DATA.news],
    gallery: [...INITIAL_CORPORATE_DATA.gallery],
    contacts: [...INITIAL_CORPORATE_DATA.contacts],
    careers: [...INITIAL_CORPORATE_DATA.careers],
  };
}

function readLocal(): CorporateDataset {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneInitial();
    const parsed = JSON.parse(raw) as Partial<CorporateDataset>;
    return {
      profiles: Array.isArray(parsed.profiles) && parsed.profiles.length > 0 ? parsed.profiles : cloneInitial().profiles,
      services: Array.isArray(parsed.services) ? parsed.services : cloneInitial().services,
      news: Array.isArray(parsed.news) ? parsed.news : cloneInitial().news,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : cloneInitial().gallery,
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : cloneInitial().contacts,
      careers: Array.isArray(parsed.careers) ? parsed.careers : cloneInitial().careers,
    };
  } catch {
    return cloneInitial();
  }
}

function writeLocal(data: CorporateDataset): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Abaikan jika penyimpanan browser penuh atau tidak tersedia
  }
}

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export async function loadPublicDataset(): Promise<{
  data: CorporateDataset;
  source: 'supabase' | 'local';
  warning?: string;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { data: readLocal(), source: 'local' };
  }

  try {
    const [profilesRes, servicesRes, newsRes, galleryRes, careersRes] = await Promise.all([
      supabase.from('profiles').select('*'),
      supabase.from('services').select('*').order('sort_order', { ascending: true }),
      supabase.from('news').select('*').order('published_at', { ascending: false }),
      supabase.from('gallery').select('*').order('created_at', { ascending: false }),
      supabase.from('careers').select('*').order('created_at', { ascending: false }),
    ]);

    const firstError =
      profilesRes.error || servicesRes.error || newsRes.error || galleryRes.error || careersRes.error;

    if (firstError) {
      return {
        data: readLocal(),
        source: 'local',
        warning: `Gagal membaca data dari Supabase (${firstError.message}). Menampilkan data contoh lokal.`,
      };
    }

    const fallback = cloneInitial();
    return {
      source: 'supabase',
      data: {
        profiles: (profilesRes.data as ProfileSection[])?.length ? (profilesRes.data as ProfileSection[]) : fallback.profiles,
        services: (servicesRes.data as ServiceItem[]) ?? fallback.services,
        news: (newsRes.data as NewsArticle[]) ?? [],
        gallery: (galleryRes.data as GalleryItem[]) ?? [],
        careers: (careersRes.data as CareerOpening[]) ?? [],
        contacts: [],
      },
    };
  } catch {
    return {
      data: readLocal(),
      source: 'local',
      warning: 'Tidak dapat menghubungi server Supabase. Menampilkan data contoh lokal.',
    };
  }
}

export async function loadContactsForAdmin(): Promise<ContactMessage[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data as ContactMessage[]) ?? [];
  }
  return readLocal().contacts;
}

export async function submitContactMessage(payload: {
  full_name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}): Promise<ContactMessage> {
  const clean = {
    full_name: payload.full_name.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim() || null,
    company: payload.company.trim() || null,
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    status: 'Baru' as ContactStatus,
    admin_notes: null,
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('contacts')
      .insert(clean)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ContactMessage;
  }

  const now = new Date().toISOString();
  const created: ContactMessage = {
    id: makeId('msg'),
    ...clean,
    created_at: now,
    updated_at: now,
  };
  const current = readLocal();
  current.contacts = [created, ...current.contacts];
  writeLocal(current);
  return created;
}

export async function updateContactStatus(
  id: string,
  status: ContactStatus,
  adminNotes?: string | null
): Promise<ContactMessage> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('contacts')
      .update({ status, admin_notes: adminNotes ?? null })
      .eq('id', id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ContactMessage;
  }

  const current = readLocal();
  let updated: ContactMessage | null = null;
  current.contacts = current.contacts.map((item) => {
    if (item.id === id) {
      updated = {
        ...item,
        status,
        admin_notes: adminNotes !== undefined ? adminNotes : item.admin_notes,
        updated_at: new Date().toISOString(),
      };
      return updated;
    }
    return item;
  });
  if (!updated) throw new Error('Pesan tidak ditemukan.');
  writeLocal(current);
  return updated;
}

export async function deleteContactMessage(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('contacts').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const current = readLocal();
  current.contacts = current.contacts.filter((item) => item.id !== id);
  writeLocal(current);
}

export async function upsertNewsArticle(
  input: Omit<NewsArticle, 'id' | 'slug' | 'created_at' | 'updated_at'> & {
    id?: string;
    slug?: string;
  }
): Promise<NewsArticle> {
  const safeImg = sanitizeImageUrl(input.featured_image);
  const slug = input.slug?.trim() || slugify(input.title);

  if (isSupabaseConfigured && supabase) {
    const payload = {
      slug,
      title: input.title.trim(),
      category: input.category,
      excerpt: input.excerpt.trim(),
      content: input.content.trim(),
      featured_image: safeImg,
      author_name: input.author_name.trim() || 'Redaksi Korporat [Placeholder]',
      published_at: input.published_at,
      is_published: input.is_published,
      is_placeholder: input.is_placeholder,
    };
    const query = input.id
      ? supabase.from('news').update(payload).eq('id', input.id).select().single()
      : supabase.from('news').insert(payload).select().single();
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data as NewsArticle;
  }

  const now = new Date().toISOString();
  const current = readLocal();
  if (input.id) {
    let saved: NewsArticle | null = null;
    current.news = current.news.map((item) => {
      if (item.id === input.id) {
        saved = {
          ...item,
          ...input,
          featured_image: safeImg,
          slug,
          updated_at: now,
        };
        return saved;
      }
      return item;
    });
    if (!saved) throw new Error('Berita tidak ditemukan.');
    writeLocal(current);
    return saved;
  }

  const created: NewsArticle = {
    id: makeId('news'),
    slug,
    title: input.title.trim(),
    category: input.category,
    excerpt: input.excerpt.trim(),
    content: input.content.trim(),
    featured_image: safeImg,
    author_name: input.author_name.trim() || 'Redaksi Korporat [Placeholder]',
    published_at: input.published_at,
    is_published: input.is_published,
    is_placeholder: input.is_placeholder,
    created_at: now,
    updated_at: now,
  };
  current.news = [created, ...current.news];
  writeLocal(current);
  return created;
}

export async function deleteNewsArticle(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const current = readLocal();
  current.news = current.news.filter((item) => item.id !== id);
  writeLocal(current);
}

export async function upsertGalleryItem(
  input: Omit<GalleryItem, 'id' | 'created_at' | 'updated_at'> & { id?: string }
): Promise<GalleryItem> {
  const safeImg = sanitizeImageUrl(input.image_url);
  if (!safeImg) {
    throw new Error('URL gambar harus menggunakan format http://, https://, atau jalur lokal /src/assets/...');
  }

  if (isSupabaseConfigured && supabase) {
    const payload = {
      title: input.title.trim(),
      category: input.category.trim() || 'Infrastruktur',
      caption: input.caption?.trim() || null,
      image_url: safeImg,
      taken_at: input.taken_at || null,
      is_published: input.is_published,
      is_placeholder: input.is_placeholder,
    };
    const query = input.id
      ? supabase.from('gallery').update(payload).eq('id', input.id).select().single()
      : supabase.from('gallery').insert(payload).select().single();
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data as GalleryItem;
  }

  const now = new Date().toISOString();
  const current = readLocal();
  if (input.id) {
    let saved: GalleryItem | null = null;
    current.gallery = current.gallery.map((item) => {
      if (item.id === input.id) {
        saved = { ...item, ...input, image_url: safeImg, updated_at: now };
        return saved;
      }
      return item;
    });
    if (!saved) throw new Error('Item galeri tidak ditemukan.');
    writeLocal(current);
    return saved;
  }

  const created: GalleryItem = {
    id: makeId('gal'),
    title: input.title.trim(),
    category: input.category.trim() || 'Infrastruktur',
    caption: input.caption?.trim() || null,
    image_url: safeImg,
    taken_at: input.taken_at || null,
    is_published: input.is_published,
    is_placeholder: input.is_placeholder,
    created_at: now,
    updated_at: now,
  };
  current.gallery = [created, ...current.gallery];
  writeLocal(current);
  return created;
}

export async function deleteGalleryItem(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const current = readLocal();
  current.gallery = current.gallery.filter((item) => item.id !== id);
  writeLocal(current);
}

export async function updateProfileSection(
  sectionKey: string,
  updates: { title: string; subtitle: string | null; content: string; is_placeholder: boolean }
): Promise<ProfileSection> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('profiles')
      .upsert(
        {
          section_key: sectionKey,
          title: updates.title.trim(),
          subtitle: updates.subtitle?.trim() || null,
          content: updates.content.trim(),
          is_placeholder: updates.is_placeholder,
        },
        { onConflict: 'section_key' }
      )
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ProfileSection;
  }

  const now = new Date().toISOString();
  const current = readLocal();
  let updated: ProfileSection | null = null;
  current.profiles = current.profiles.map((item) => {
    if (item.section_key === sectionKey) {
      updated = {
        ...item,
        title: updates.title.trim(),
        subtitle: updates.subtitle?.trim() || null,
        content: updates.content.trim(),
        is_placeholder: updates.is_placeholder,
        updated_at: now,
      };
      return updated;
    }
    return item;
  });
  if (!updated) {
    updated = {
      id: makeId('prof'),
      section_key: sectionKey,
      title: updates.title.trim(),
      subtitle: updates.subtitle?.trim() || null,
      content: updates.content.trim(),
      is_placeholder: updates.is_placeholder,
      updated_at: now,
    };
    current.profiles.push(updated);
  }
  writeLocal(current);
  return updated;
}

export async function upsertCareerOpening(
  input: Omit<CareerOpening, 'id' | 'slug' | 'created_at' | 'updated_at'> & {
    id?: string;
    slug?: string;
  }
): Promise<CareerOpening> {
  const slug = input.slug?.trim() || slugify(input.title);

  if (isSupabaseConfigured && supabase) {
    const payload = {
      slug,
      title: input.title.trim(),
      department: input.department.trim(),
      location: input.location.trim(),
      employment_type: input.employment_type,
      level: input.level.trim() || 'Profesional',
      deadline: input.deadline || null,
      summary: input.summary.trim(),
      responsibilities: input.responsibilities,
      qualifications: input.qualifications,
      application_email: input.application_email.trim(),
      is_active: input.is_active,
      is_placeholder: input.is_placeholder,
    };
    const query = input.id
      ? supabase.from('careers').update(payload).eq('id', input.id).select().single()
      : supabase.from('careers').insert(payload).select().single();
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data as CareerOpening;
  }

  const now = new Date().toISOString();
  const current = readLocal();
  if (input.id) {
    let saved: CareerOpening | null = null;
    current.careers = current.careers.map((item) => {
      if (item.id === input.id) {
        saved = { ...item, ...input, slug, updated_at: now };
        return saved;
      }
      return item;
    });
    if (!saved) throw new Error('Lowongan tidak ditemukan.');
    writeLocal(current);
    return saved;
  }

  const created: CareerOpening = {
    id: makeId('car'),
    slug,
    title: input.title.trim(),
    department: input.department.trim(),
    location: input.location.trim(),
    employment_type: input.employment_type,
    level: input.level.trim() || 'Profesional',
    deadline: input.deadline || null,
    summary: input.summary.trim(),
    responsibilities: input.responsibilities,
    qualifications: input.qualifications,
    application_email: input.application_email.trim(),
    is_active: input.is_active,
    is_placeholder: input.is_placeholder,
    created_at: now,
    updated_at: now,
  };
  current.careers = [created, ...current.careers];
  writeLocal(current);
  return created;
}

export async function deleteCareerOpening(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('careers').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const current = readLocal();
  current.careers = current.careers.filter((item) => item.id !== id);
  writeLocal(current);
}

export function resetLocalDemoData(): CorporateDataset {
  const fresh = cloneInitial();
  writeLocal(fresh);
  return fresh;
}
