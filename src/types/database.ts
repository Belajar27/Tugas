export type NewsCategory =
  | 'Perusahaan'
  | 'Operasional'
  | 'Keberlanjutan'
  | 'Tata Kelola'
  | 'Pengumuman';

export type ServiceCategory =
  | 'Operasi Energi'
  | 'Infrastruktur Energi'
  | 'Pembangkitan Listrik'
  | 'Distribusi Energi'
  | 'Layanan Pendukung';

export type ContactStatus = 'Baru' | 'Dibaca' | 'Ditindaklanjuti' | 'Diarsipkan';

export type EmploymentType = 'Penuh Waktu' | 'Kontrak' | 'Magang';

export type AdminRole = 'super_admin' | 'admin' | 'editor';

export interface ProfileSection {
  id: string;
  section_key: string;
  title: string;
  subtitle: string | null;
  content: string;
  is_placeholder: boolean;
  updated_at: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  description: string;
  image_url: string | null;
  sort_order: number;
  is_published: boolean;
  is_placeholder: boolean;
  created_at: string;
  updated_at: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  excerpt: string;
  content: string;
  featured_image: string | null;
  author_name: string;
  published_at: string;
  is_published: boolean;
  is_placeholder: boolean;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string | null;
  image_url: string;
  taken_at: string | null;
  is_published: boolean;
  is_placeholder: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  status: ContactStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CareerOpening {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: EmploymentType;
  level: string;
  deadline: string | null;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  application_email: string;
  is_active: boolean;
  is_placeholder: boolean;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  role: AdminRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CorporateDataset {
  profiles: ProfileSection[];
  services: ServiceItem[];
  news: NewsArticle[];
  gallery: GalleryItem[];
  contacts: ContactMessage[];
  careers: CareerOpening[];
}
