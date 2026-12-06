export interface Category {
  id: number;
  slug: string;
  name: string;
  description: string;
  bannerImage: string;
  thumbnailImage: string;
  subItems: string[];
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
  productCount?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
  needsConfirmation?: boolean;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: number;
  sku: string;
  slug: string;
  name: string;
  categorySlug: string;
  categoryName?: string;
  subType: string;
  shortDescription: string;
  description: string;
  applications: string[];
  specs: ProductSpec[];
  thicknessOptions: string[];
  widthOptions: string[];
  colorOptions: string[];
  specVariants: string[];
  purposes: string[];
  faqs: ProductFAQ[];
  images: string[];
  imageAlts: string[];
  relatedProductSlugs: string[];
  viewCount?: number;
  supplyStatus: string;
  isFeatured: boolean;
  isNew: boolean;
  seoTitle: string;
  seoDescription: string;
  legacyUrls: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  status: "published" | "draft";
  tags: string[];
  relatedProductSlugs: string[];
  faqs: ProductFAQ[];
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  updatedAt: string;
}

export interface QuoteItem {
  productId?: number;
  sku: string;
  slug: string;
  name: string;
  image: string;
  selectedSpec: string;
  quantity: number;
  unit: string;
}

export interface QuoteRequest {
  id: number;
  quoteCode: string;
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  items: QuoteItem[];
  desiredSpec: string;
  estimatedQuantity: string;
  notes: string;
  requestType: "quote" | "custom_machining";
  attachmentName: string;
  status: "new" | "processing" | "quoted" | "completed" | "cancelled";
  internalNote: string;
  emailNotified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PublicQuoteSummary {
  quoteCode: string;
  status: QuoteRequest["status"];
  requestType: QuoteRequest["requestType"];
  maskedName: string;
  companyName: string;
  items: QuoteItem[];
  desiredSpec: string;
  estimatedQuantity: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: number;
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "replied" | "archived";
  internalNote: string;
  createdAt: string;
}

export interface NotificationLog {
  id: number;
  channel: string;
  recipient: string;
  subject: string;
  status: "sent" | "failed" | "skipped";
  attempts: number;
  errorMessage: string;
  relatedCode: string;
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  brandName: string;
  slogan: string;
  officeAddress: string;
  factoryAddress: string;
  businessLicense: string;
  hotlinePrimary: string;
  hotlineSecondary: string;
  zaloPhone: string;
  email: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBannerImage: string;
  workingHours: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  showVerifiedHours: boolean;
}

export interface AdminUser {
  id: number;
  username: string;
  role: "admin" | "editor";
  fullName: string;
  isActive?: boolean;
  createdAt: string;
}
