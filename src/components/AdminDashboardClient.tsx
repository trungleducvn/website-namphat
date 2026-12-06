"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  FileText,
  ClipboardList,
  Users,
  Image as ImageIcon,
  Settings,
  UserCog,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Download,
  Upload,
  ShieldCheck,
  AlertCircle,
  Phone,
  MessageCircle,
  ArrowUp,
  ArrowDown,
  Eye,
  Printer,
  Copy,
  Menu,
  X,
  Database,
  MailWarning,
} from "lucide-react";
import type {
  AdminUser,
  Article,
  Category,
  ContactMessage,
  NotificationLog,
  Product,
  QuoteRequest,
  SiteSettings,
} from "@/types";
import { formatDateVi, formatPhoneTel } from "@/lib/vietnamese";

interface StatsData {
  totalProducts: number;
  totalCategories: number;
  totalArticles: number;
  newQuotes: number;
  processingQuotes: number;
  completedQuotes: number;
  totalQuotes: number;
  totalContacts: number;
  failedNotifications: number;
  conversionRate: number;
  quoteTimeline: { day: string; count: number }[];
  quoteMonthly: { month: string; count: number }[];
  topInterested: { sku: string; name: string; slug: string; viewCount: number; quoteCount: number }[];
}

interface CustomerRow {
  phone: string;
  fullName: string;
  companyName: string;
  email: string;
  address: string;
  quoteCount: number;
  contactCount: number;
  lastActivity: string;
}

interface MediaItem {
  url: string;
  folder: string;
  sizeBytes: number;
  usedIn: string[];
}

type AdminTab =
  | "overview"
  | "products"
  | "categories"
  | "quotes"
  | "customers"
  | "articles"
  | "media"
  | "settings"
  | "accounts";

export function AdminDashboardClient() {
  const [authState, setAuthState] = useState<{
    loading: boolean;
    authenticated: boolean;
    needsSetup: boolean;
    user: { userId?: number; username: string; fullName: string; role: "admin" | "editor" } | null;
  }>({ loading: true, authenticated: false, needsSetup: false, user: null });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("Quản trị viên Nam Phát");
  const [setupToken, setSetupToken] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [stats, setStats] = useState<StatsData | null>(null);
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [staffUsers, setStaffUsers] = useState<AdminUser[]>([]);
  const [notificationLogs, setNotificationLogs] = useState<NotificationLog[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [toast, setToast] = useState("");

  // Quote filters
  const [quoteSearch, setQuoteSearch] = useState("");
  const [quoteStatusFilter, setQuoteStatusFilter] = useState("all");
  const [quoteFrom, setQuoteFrom] = useState("");
  const [quoteTo, setQuoteTo] = useState("");
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);

  // Modals
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);

  // Staff account form
  const [newStaff, setNewStaff] = useState({
    username: "",
    fullName: "",
    password: "",
    role: "editor" as "admin" | "editor",
  });
  const [resetPwUserId, setResetPwUserId] = useState<number | null>(null);
  const [resetPwVal, setResetPwVal] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const checkAuth = async () => {
    const res = await fetch("/api/auth/me");
    const data = await res.json();
    setAuthState({
      loading: false,
      authenticated: Boolean(data.authenticated),
      needsSetup: Boolean(data.needsSetup),
      user: data.user || null,
    });
  };

  const loadAllData = async () => {
    const [stRes, pRes, cRes, aRes, qRes, ctRes, sRes, mRes] = await Promise.all([
      fetch("/api/admin/stats"),
      fetch("/api/products?limit=100"),
      fetch("/api/categories"),
      fetch("/api/articles?status=all"),
      fetch("/api/quotes"),
      fetch("/api/contacts"),
      fetch("/api/settings"),
      fetch("/api/admin/media"),
    ]);
    if (stRes.ok) {
      const stData = await stRes.json();
      setStats(stData.stats);
      setCustomers(stData.customers || []);
      setNotificationLogs(stData.notificationLogs || []);
      setSmtpConfigured(Boolean(stData.smtpConfigured));
    }
    if (pRes.ok) setProducts((await pRes.json()).items || []);
    if (cRes.ok) setCategories((await cRes.json()).categories || []);
    if (aRes.ok) setArticles((await aRes.json()).articles || []);
    if (qRes.ok) setQuotes((await qRes.json()).quotes || []);
    if (ctRes.ok) setContacts((await ctRes.json()).contacts || []);
    if (sRes.ok) setSettings((await sRes.json()).settings || null);
    if (mRes.ok) setMediaItems((await mRes.json()).media || []);

    const uRes = await fetch("/api/admin/users");
    if (uRes.ok) setStaffUsers((await uRes.json()).users || []);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (authState.authenticated) {
      loadAllData();
    }
  }, [authState.authenticated]);

  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) => {
      if (quoteStatusFilter !== "all" && q.status !== quoteStatusFilter) return false;
      if (quoteFrom && q.createdAt.slice(0, 10) < quoteFrom) return false;
      if (quoteTo && q.createdAt.slice(0, 10) > quoteTo) return false;
      if (quoteSearch.trim()) {
        const s = quoteSearch.trim().toLowerCase();
        const hay = `${q.quoteCode} ${q.fullName} ${q.companyName} ${q.phone} ${q.email}`.toLowerCase();
        if (!hay.includes(s)) return false;
      }
      return true;
    });
  }, [quotes, quoteSearch, quoteStatusFilter, quoteFrom, quoteTo]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const endpoint = authState.needsSetup ? "/api/auth/setup" : "/api/auth/login";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, fullName, setupToken }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || "Đăng nhập thất bại");
      return;
    }
    setPassword("");
    setSetupToken("");
    await checkAuth();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthState({ loading: false, authenticated: false, needsSetup: false, user: null });
  };

  const handleUploadFiles = async (
    fileList: FileList | null,
    kind: "product" | "article" | "brand",
    onDone: (urls: string[]) => void
  ) => {
    if (!fileList || fileList.length === 0) return;
    const fd = new FormData();
    Array.from(fileList)
      .slice(0, 5)
      .forEach((f) => fd.append("file", f));
    fd.append("kind", kind);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.files) {
      onDone(data.files.map((x: { url: string }) => x.url));
      notify(`Đã tải lên ${data.files.length} ảnh thành công`);
      loadAllData();
    } else {
      notify(data.error || "Lỗi tải ảnh");
    }
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const isUpdate = Boolean(editingProduct.id);
    const res = await fetch(
      isUpdate ? `/api/products/${editingProduct.id}` : "/api/products",
      {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct),
      }
    );
    const d = await res.json();
    if (res.ok) {
      setEditingProduct(null);
      await loadAllData();
      notify(isUpdate ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm mới");
    } else {
      notify(d.error || "Lỗi lưu sản phẩm");
    }
  };

  const removeProduct = async (id: number) => {
    if (!confirm("Xác nhận xóa sản phẩm này?")) return;
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadAllData();
      notify("Đã xóa sản phẩm");
    } else {
      notify((await res.json()).error || "Không đủ quyền xóa");
    }
  };

  const saveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    const isUpdate = Boolean(editingCategory.id);
    const res = await fetch(
      isUpdate ? `/api/categories/${editingCategory.id}` : "/api/categories",
      {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingCategory),
      }
    );
    if (res.ok) {
      setEditingCategory(null);
      await loadAllData();
      notify(isUpdate ? "Đã cập nhật danh mục" : "Đã thêm danh mục");
    } else {
      notify((await res.json()).error || "Lỗi lưu danh mục");
    }
  };

  const removeCategory = async (id: number) => {
    if (!confirm("Xóa danh mục này?")) return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadAllData();
      notify("Đã xóa danh mục");
    } else {
      notify((await res.json()).error || "Lỗi xóa danh mục");
    }
  };

  const saveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    const isUpdate = Boolean(editingArticle.id);
    const res = await fetch(
      isUpdate ? `/api/articles/${editingArticle.id}` : "/api/articles",
      {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingArticle),
      }
    );
    if (res.ok) {
      setEditingArticle(null);
      await loadAllData();
      notify(isUpdate ? "Đã cập nhật bài viết" : "Đã tạo bài viết mới");
    } else {
      notify((await res.json()).error || "Lỗi lưu bài viết");
    }
  };

  const removeArticle = async (id: number) => {
    if (!confirm("Xóa bài viết này?")) return;
    const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadAllData();
      notify("Đã xóa bài viết");
    } else {
      notify((await res.json()).error || "Lỗi xóa bài viết");
    }
  };

  const updateQuote = async (id: number, status: QuoteRequest["status"], internalNote: string) => {
    const res = await fetch(`/api/quotes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, internalNote }),
    });
    if (res.ok) {
      const data = await res.json();
      if (selectedQuote?.id === id) setSelectedQuote(data.quote);
      await loadAllData();
      notify("Đã cập nhật báo giá");
    }
  };

  const updateContact = async (id: number, status: ContactMessage["status"], internalNote: string) => {
    const res = await fetch(`/api/contacts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, internalNote }),
    });
    if (res.ok) {
      await loadAllData();
      notify("Đã cập nhật liên hệ");
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) notify("Đã lưu cấu hình website");
    else notify((await res.json()).error || "Lỗi lưu cấu hình");
  };

  const handleCreateStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newStaff),
    });
    const d = await res.json();
    if (res.ok) {
      setNewStaff({ username: "", fullName: "", password: "", role: "editor" });
      await loadAllData();
      notify("Đã tạo tài khoản nhân viên mới");
    } else {
      notify(d.error || "Không thể tạo tài khoản");
    }
  };

  const handleResetPassword = async (id: number) => {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newPassword: resetPwVal }),
    });
    const d = await res.json();
    if (res.ok) {
      setResetPwUserId(null);
      setResetPwVal("");
      notify("Đã cập nhật mật khẩu mới");
    } else {
      notify(d.error || "Mật khẩu chưa đạt chuẩn bảo mật");
    }
  };

  const moveImageOrder = (idx: number, dir: -1 | 1) => {
    if (!editingProduct?.images) return;
    const nextImgs = [...editingProduct.images];
    const nextAlts = [...(editingProduct.imageAlts || nextImgs.map(() => ""))];
    const target = idx + dir;
    if (target < 0 || target >= nextImgs.length) return;
    [nextImgs[idx], nextImgs[target]] = [nextImgs[target], nextImgs[idx]];
    [nextAlts[idx], nextAlts[target]] = [nextAlts[target], nextAlts[idx]];
    setEditingProduct({ ...editingProduct, images: nextImgs, imageAlts: nextAlts });
  };

  if (authState.loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-[#5b6b7f]">
        Đang xác thực phiên quản trị...
      </div>
    );
  }

  if (!authState.authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl border border-[#dce3ec] p-6 sm:p-8 shadow-md space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#12345A] text-[#F28C28] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#12345A]">
                {authState.needsSetup ? "Thiết Lập Quản Trị Viên Bảo Mật" : "Đăng Nhập Quản Trị"}
              </h1>
              <p className="text-xs text-[#5b6b7f]">Nam Phát B2B E-Commerce Admin</p>
            </div>
          </div>

          {authState.needsSetup && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-[#253347] space-y-1">
              <div className="font-bold text-[#12345A]">Yêu cầu Mã Thiết Lập Một Lần (Setup Token)</div>
              <p>
                Nhập giá trị <code className="font-mono font-bold">ADMIN_SETUP_TOKEN</code> trong
                biến môi trường hoặc mã trong file <code className="font-mono">data/.setup-token</code>{" "}
                trên máy chủ. Mật khẩu yêu cầu tối thiểu 12 ký tự (hoa, thường, số, ký tự đặc biệt).
              </p>
            </div>
          )}

          {authError && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authState.needsSetup && (
              <>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">
                    Mã thiết lập một lần (Setup Token) *
                  </label>
                  <input
                    type="password"
                    required
                    value={setupToken}
                    onChange={(e) => setSetupToken(e.target.value)}
                    placeholder="Nhập Setup Token trên máy chủ"
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Họ tên</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  />
                </div>
              </>
            )}
            <div>
              <label className="block text-xs font-bold text-[#12345A] mb-1">Tên đăng nhập</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#12345A] mb-1">Mật khẩu</label>
              <input
                type="password"
                required
                minLength={authState.needsSetup ? 12 : 6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#12345A] hover:bg-[#1976D2] text-white py-3 text-sm font-bold transition-colors"
            >
              {authState.needsSetup ? "Xác Thực & Tạo Tài Khoản Admin" : "Đăng Nhập"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: "overview", label: "Tổng quan", icon: LayoutDashboard },
    { id: "quotes", label: "Báo giá", icon: ClipboardList, badge: stats?.newQuotes || 0 },
    { id: "products", label: "Sản phẩm", icon: Package },
    { id: "categories", label: "Danh mục", icon: FolderTree },
    { id: "customers", label: "Khách hàng", icon: Users },
    { id: "articles", label: "Bài viết SEO", icon: FileText },
    { id: "media", label: "Hình ảnh", icon: ImageIcon },
    { id: "settings", label: "Cấu hình website", icon: Settings },
    { id: "accounts", label: "Tài khoản quản trị", icon: UserCog },
  ];

  const exportCsvUrl = `/api/quotes/export?status=${encodeURIComponent(quoteStatusFilter)}&q=${encodeURIComponent(
    quoteSearch
  )}&from=${encodeURIComponent(quoteFrom)}&to=${encodeURIComponent(quoteTo)}`;

  return (
    <div className="min-h-[82vh] bg-[#F1F5F9] flex flex-col lg:flex-row">
      {toast && (
        <div className="fixed top-20 right-4 z-50 rounded-xl bg-[#12345A] text-white px-4 py-3 text-sm font-semibold shadow-xl border border-white/15">
          {toast}
        </div>
      )}

      {/* Mobile Top Bar */}
      <div className="lg:hidden bg-[#12345A] text-white px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="inline-flex items-center gap-2 text-sm font-bold"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          <span>Menu Quản Trị</span>
        </button>
        <span className="text-xs font-semibold text-[#F28C28]">
          {stats?.newQuotes ? `${stats.newQuotes} báo giá mới` : authState.user?.username}
        </span>
      </div>

      {/* SaaS Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } lg:block w-full lg:w-64 bg-[#0f2b4a] text-blue-100 shrink-0 flex flex-col justify-between p-4 print:hidden`}
      >
        <div className="space-y-6">
          <div className="px-2 pt-1 pb-4 border-b border-white/10">
            <div className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Nam Phát SaaS Admin
            </div>
            <div className="text-sm font-bold text-white mt-1 truncate">
              {authState.user?.fullName}
            </div>
            <div className="text-[11px] text-blue-300 uppercase">{authState.user?.role}</div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#1976D2] text-white shadow-sm"
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#F28C28] text-white text-[11px] font-extrabold flex items-center justify-center">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 mt-6">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-rose-600 text-white py-2.5 text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất phiên
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full space-y-6">
        {/* OVERVIEW TAB */}
        {tab === "overview" && stats && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-extrabold text-[#12345A]">Tổng Quan Hệ Thống</h1>
                <p className="text-xs text-[#5b6b7f]">
                  Theo dõi hiệu suất báo giá B2B, sản phẩm và tình trạng thông báo email.
                </p>
              </div>
              {!smtpConfigured && (
                <div className="inline-flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs text-amber-800 font-semibold">
                  <MailWarning className="w-4 h-4 text-[#F28C28]" />
                  SMTP chưa cấu hình: Báo giá vẫn lưu DB, nhưng chưa gửi email tự động.
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Tổng sản phẩm", val: stats.totalProducts, sub: `${stats.totalCategories} danh mục`, color: "text-[#12345A]" },
                { label: "Báo giá mới", val: stats.newQuotes, sub: `${stats.processingQuotes} đang xử lý`, color: "text-[#F28C28]" },
                { label: "Đã báo giá / Hoàn tất", val: stats.completedQuotes, sub: `Tỷ lệ chuyển đổi: ${stats.conversionRate}%`, color: "text-emerald-600" },
                { label: "Bài viết & Liên hệ", val: stats.totalArticles, sub: `${stats.totalContacts} tin nhắn liên hệ`, color: "text-[#1976D2]" },
              ].map((c, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#dce3ec] p-4 shadow-xs">
                  <div className="text-xs font-semibold text-[#5b6b7f]">{c.label}</div>
                  <div className={`text-2xl sm:text-3xl font-extrabold mt-1 ${c.color}`}>{c.val}</div>
                  <div className="text-[11px] text-[#5b6b7f] mt-1">{c.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#dce3ec] p-5">
                <h2 className="text-base font-extrabold text-[#12345A] mb-3">
                  Biểu Đồ Yêu Cầu Báo Giá Theo Ngày / Tháng
                </h2>
                {stats.quoteTimeline.length === 0 ? (
                  <p className="text-sm text-[#5b6b7f] py-8 text-center">
                    Chưa có yêu cầu báo giá nào trong cơ sở dữ liệu.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-end gap-2.5 h-36 pt-4 border-b border-[#eef2f6] pb-2">
                      {stats.quoteTimeline.map((pt) => (
                        <div key={pt.day} className="flex flex-col items-center gap-1 flex-1 max-w-16">
                          <span className="text-xs font-bold text-[#12345A]">{pt.count}</span>
                          <div
                            className="w-full rounded-t-lg bg-[#1976D2]"
                            style={{ height: `${Math.max(12, pt.count * 22)}px` }}
                          />
                          <span className="text-[10px] text-[#5b6b7f]">{pt.day.slice(5)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {stats.quoteMonthly.map((m) => (
                        <span key={m.month} className="px-2.5 py-1 rounded-lg bg-[#F5F7FA] border border-[#dce3ec]">
                          Tháng {m.month}: <strong>{m.count}</strong> yêu cầu
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-[#dce3ec] p-5">
                <h2 className="text-base font-extrabold text-[#12345A] mb-3">
                  Sản Phẩm Được Quan Tâm Nhiều
                </h2>
                <div className="divide-y divide-[#eef2f6] text-xs sm:text-sm">
                  {stats.topInterested.map((item) => (
                    <div key={item.sku} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-bold text-[#12345A] truncate">{item.name}</div>
                        <div className="text-xs text-[#5b6b7f] font-mono">{item.sku}</div>
                      </div>
                      <div className="text-right shrink-0 text-xs">
                        <div className="font-bold text-[#1976D2]">{item.viewCount} lượt xem</div>
                        <div className="text-[#F28C28] font-semibold">{item.quoteCount} báo giá</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QUOTES TAB */}
        {tab === "quotes" && (
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-xl font-extrabold text-[#12345A]">Quản Lý Yêu Cầu Báo Giá</h1>
              <a
                href={exportCsvUrl}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold"
              >
                <Download className="w-4 h-4" />
                Xuất Excel / CSV
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-[#F5F7FA] p-3.5 rounded-xl border border-[#dce3ec]">
              <input
                type="search"
                value={quoteSearch}
                onChange={(e) => setQuoteSearch(e.target.value)}
                placeholder="Tìm mã, tên, công ty, SĐT..."
                className="rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm"
              />
              <select
                value={quoteStatusFilter}
                onChange={(e) => setQuoteStatusFilter(e.target.value)}
                className="rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="new">Mới tiếp nhận</option>
                <option value="processing">Đang xử lý</option>
                <option value="quoted">Đã báo giá</option>
                <option value="completed">Hoàn tất</option>
                <option value="cancelled">Đã hủy</option>
              </select>
              <input
                type="date"
                value={quoteFrom}
                onChange={(e) => setQuoteFrom(e.target.value)}
                aria-label="Từ ngày"
                className="rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm"
              />
              <input
                type="date"
                value={quoteTo}
                onChange={(e) => setQuoteTo(e.target.value)}
                aria-label="Đến ngày"
                className="rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm"
              />
            </div>

            {filteredQuotes.length === 0 ? (
              <p className="text-sm text-[#5b6b7f] py-6 text-center">
                Không có yêu cầu báo giá phù hợp bộ lọc.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredQuotes.map((q) => (
                  <div key={q.id} className="rounded-2xl border border-[#dce3ec] bg-[#F8FAFC] p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-extrabold text-[#12345A]">{q.quoteCode}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-white border border-[#dce3ec]">
                          {q.requestType === "custom_machining" ? "Gia công" : "Báo giá"}
                        </span>
                        <span className="text-xs text-[#5b6b7f]">{formatDateVi(q.createdAt)}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`tel:${formatPhoneTel(q.phone)}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#12345A] text-white px-2.5 py-1 text-xs font-bold"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#F28C28]" />
                          Gọi
                        </a>
                        <a
                          href={`https://zalo.me/${formatPhoneTel(q.phone)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0068FF] text-white px-2.5 py-1 text-xs font-bold"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Zalo
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedQuote(q)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#dce3ec] bg-white px-2.5 py-1 text-xs font-bold text-[#12345A]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Chi tiết / PDF
                        </button>
                        <select
                          value={q.status}
                          onChange={(e) =>
                            updateQuote(q.id, e.target.value as QuoteRequest["status"], q.internalNote)
                          }
                          className="rounded-lg border border-[#dce3ec] bg-white px-2.5 py-1 text-xs font-bold"
                        >
                          <option value="new">Mới</option>
                          <option value="processing">Đang xử lý</option>
                          <option value="quoted">Đã báo giá</option>
                          <option value="completed">Hoàn tất</option>
                          <option value="cancelled">Hủy</option>
                        </select>
                      </div>
                    </div>

                    <div className="text-xs sm:text-sm text-[#253347]">
                      <strong>{q.fullName}</strong> {q.companyName ? `(${q.companyName})` : ""} &bull;{" "}
                      <strong>{q.phone}</strong> &bull; {q.email || "Không có email"} &bull; {q.address}
                    </div>

                    {q.items.length > 0 && (
                      <div className="text-xs text-[#12345A] font-medium">
                        SP: {q.items.map((i) => `${i.name} [${i.selectedSpec}] x ${i.quantity}`).join("; ")}
                      </div>
                    )}

                    {q.attachmentName && (
                      <div className="text-xs">
                        Tệp bản vẽ:{" "}
                        <a
                          href={`/api/attachments/${encodeURIComponent(q.attachmentName)}`}
                          className="text-[#1976D2] font-bold underline"
                        >
                          Tải tệp ({q.attachmentName})
                        </a>
                      </div>
                    )}

                    <input
                      type="text"
                      defaultValue={q.internalNote}
                      placeholder="Ghi chú nội bộ nhân viên (blur để tự lưu)..."
                      onBlur={(e) => {
                        if (e.target.value !== q.internalNote) {
                          updateQuote(q.id, q.status, e.target.value);
                        }
                      }}
                      className="w-full rounded-lg border border-[#dce3ec] bg-white px-3 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-extrabold text-[#12345A]">Quản Lý Sản Phẩm ({products.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingProduct({
                    name: "",
                    sku: `NP-${Date.now().toString().slice(-4)}`,
                    categorySlug: categories[0]?.slug || "xop-pe-foam",
                    subType: "",
                    shortDescription: "",
                    description: "",
                    images: ["/images/products/xop-pe-foam-3mm-cuon.jpg"],
                    imageAlts: ["Sản phẩm mới Nam Phát"],
                    specs: [{ label: "Chất liệu", value: "" }],
                    thicknessOptions: [],
                    widthOptions: [],
                    colorOptions: [],
                    specVariants: [],
                    purposes: [],
                    applications: [],
                    relatedProductSlugs: [],
                    supplyStatus: "Còn hàng",
                    isFeatured: false,
                    isNew: true,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] text-white px-4 py-2 text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                Thêm sản phẩm
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F5F7FA] text-xs uppercase text-[#5b6b7f]">
                  <tr>
                    <th className="py-2.5 px-3">Ảnh</th>
                    <th className="py-2.5 px-3">SKU</th>
                    <th className="py-2.5 px-3">Tên sản phẩm</th>
                    <th className="py-2.5 px-3">Danh mục</th>
                    <th className="py-2.5 px-3">Nhãn</th>
                    <th className="py-2.5 px-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef2f6]">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2 px-3">
                        <div className="relative w-12 h-9 rounded-lg overflow-hidden bg-[#F5F7FA] border border-[#dce3ec]">
                          <Image
                            src={p.images[0] || "/images/products/xop-pe-foam-3mm-cuon.jpg"}
                            alt={p.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs">{p.sku}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#12345A]">{p.name}</td>
                      <td className="py-2.5 px-3 text-xs">{p.categoryName}</td>
                      <td className="py-2.5 px-3 text-xs">
                        {p.isFeatured && (
                          <span className="mr-1 px-2 py-0.5 rounded bg-blue-50 text-[#1976D2]">Nổi bật</span>
                        )}
                        {p.isNew && <span className="px-2 py-0.5 rounded bg-amber-50 text-[#F28C28]">Mới</span>}
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setEditingProduct(p)}
                          className="p-1.5 text-[#1976D2] hover:bg-blue-50 rounded-lg mr-1"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        {authState.user?.role === "admin" && (
                          <button
                            type="button"
                            onClick={() => removeProduct(p.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === "categories" && (
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-extrabold text-[#12345A]">Quản Lý Danh Mục ({categories.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingCategory({
                    name: "",
                    slug: "",
                    description: "",
                    subItems: [],
                    sortOrder: categories.length + 1,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] text-white px-4 py-2 text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                Thêm danh mục
              </button>
            </div>
            <div className="divide-y divide-[#eef2f6]">
              {categories.map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-[#12345A]">{c.name}</div>
                    <div className="text-xs text-[#5b6b7f]">
                      /san-pham/{c.slug} &bull; {c.productCount ?? 0} sản phẩm
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingCategory(c)}
                      className="p-1.5 text-[#1976D2] hover:bg-blue-50 rounded-lg"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCategory(c.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {tab === "customers" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
              <h1 className="text-xl font-extrabold text-[#12345A]">
                Danh Bạ Khách Hàng ({customers.length})
              </h1>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F5F7FA] text-xs uppercase text-[#5b6b7f]">
                    <tr>
                      <th className="py-2.5 px-3">Khách hàng</th>
                      <th className="py-2.5 px-3">Công ty</th>
                      <th className="py-2.5 px-3">Điện thoại</th>
                      <th className="py-2.5 px-3">Email</th>
                      <th className="py-2.5 px-3">Tương tác</th>
                      <th className="py-2.5 px-3 text-right">Liên hệ nhanh</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef2f6]">
                    {customers.map((c, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 px-3 font-bold text-[#12345A]">{c.fullName}</td>
                        <td className="py-2.5 px-3 text-xs">{c.companyName || "—"}</td>
                        <td className="py-2.5 px-3 font-mono text-xs">{c.phone}</td>
                        <td className="py-2.5 px-3 text-xs">{c.email || "—"}</td>
                        <td className="py-2.5 px-3 text-xs">
                          {c.quoteCount} báo giá &bull; {c.contactCount} liên hệ
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          <a
                            href={`tel:${formatPhoneTel(c.phone)}`}
                            className="inline-block px-2 py-1 rounded bg-[#12345A] text-white text-xs font-bold mr-1"
                          >
                            Gọi
                          </a>
                          <a
                            href={`https://zalo.me/${formatPhoneTel(c.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-2 py-1 rounded bg-[#0068FF] text-white text-xs font-bold"
                          >
                            Zalo
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
              <h2 className="text-lg font-extrabold text-[#12345A]">
                Tin Nhắn Liên Hệ ({contacts.length})
              </h2>
              {contacts.length === 0 ? (
                <p className="text-sm text-[#5b6b7f]">Chưa có tin nhắn liên hệ nào.</p>
              ) : (
                <div className="space-y-3">
                  {contacts.map((ct) => (
                    <div key={ct.id} className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-sm text-[#12345A]">
                          {ct.fullName} &bull; {ct.phone} {ct.companyName ? `(${ct.companyName})` : ""}
                        </div>
                        <select
                          value={ct.status}
                          onChange={(e) =>
                            updateContact(ct.id, e.target.value as ContactMessage["status"], ct.internalNote)
                          }
                          className="rounded-lg border border-[#dce3ec] bg-white px-2.5 py-1 text-xs font-bold"
                        >
                          <option value="new">Mới</option>
                          <option value="replied">Đã phản hồi</option>
                          <option value="archived">Lưu trữ</option>
                        </select>
                      </div>
                      <div className="text-xs font-semibold text-[#1976D2]">{ct.subject}</div>
                      <p className="text-xs sm:text-sm text-[#253347]">{ct.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ARTICLES TAB */}
        {tab === "articles" && (
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-extrabold text-[#12345A]">Quản Lý Bài Viết SEO ({articles.length})</h1>
              <button
                type="button"
                onClick={() =>
                  setEditingArticle({
                    title: "",
                    slug: "",
                    categorySlug: "kien-thuc-xop-pe-foam",
                    categoryName: "Kiến thức Xốp PE Foam",
                    excerpt: "",
                    content: "## Tiêu đề chính\nNội dung bài viết...",
                    featuredImage: "/images/blog/xop-dong-goi-tmdt.jpg",
                    status: "published",
                    seoTitle: "",
                    seoDescription: "",
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] text-white px-4 py-2 text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                Tạo bài viết
              </button>
            </div>

            <div className="divide-y divide-[#eef2f6]">
              {articles.map((a) => (
                <div key={a.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-[#12345A]">{a.title}</div>
                    <div className="text-xs text-[#5b6b7f]">
                      /tin-tuc/{a.slug} &bull; {a.categoryName} &bull;{" "}
                      <span
                        className={
                          a.status === "published" ? "text-emerald-600 font-bold" : "text-amber-600 font-bold"
                        }
                      >
                        {a.status === "published" ? "Đã xuất bản" : "Bản nháp"}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingArticle(a)}
                      className="p-1.5 text-[#1976D2] hover:bg-blue-50 rounded-lg"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    {authState.user?.role === "admin" && (
                      <button
                        type="button"
                        onClick={() => removeArticle(a.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEDIA TAB */}
        {tab === "media" && (
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-extrabold text-[#12345A]">
                  Thư Viện Hình Ảnh ({mediaItems.length} tệp)
                </h1>
                <p className="text-xs text-[#5b6b7f]">
                  Quản lý ảnh thật tại public/images và ảnh tải lên trong public/uploads.
                </p>
              </div>
              <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] text-white px-4 py-2 text-xs font-bold cursor-pointer">
                <Upload className="w-4 h-4" />
                Tải ảnh mới lên thư viện
                <input
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={(e) => handleUploadFiles(e.target.files, "product", () => {})}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {mediaItems.map((m) => (
                <div
                  key={m.url}
                  className="rounded-xl border border-[#dce3ec] overflow-hidden bg-[#F8FAFC] flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-white">
                    <Image src={m.url} alt={m.url} fill sizes="200px" className="object-cover" />
                  </div>
                  <div className="p-2.5 text-[11px] space-y-1 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[#12345A] truncate" title={m.url}>
                        {m.url}
                      </div>
                      <div className="text-[#5b6b7f]">
                        {Math.round(m.sizeBytes / 1024)} KB &bull;{" "}
                        {m.usedIn.length > 0 ? `${m.usedIn.length} liên kết` : "Chưa gán"}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(m.url);
                        notify(`Đã sao chép: ${m.url}`);
                      }}
                      className="mt-1 w-full inline-flex items-center justify-center gap-1 rounded-lg border border-[#dce3ec] bg-white py-1 text-[11px] font-bold text-[#12345A] hover:border-[#1976D2]"
                    >
                      <Copy className="w-3 h-3" />
                      Copy URL
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === "settings" && settings && (
          <div className="space-y-6 max-w-3xl">
            <form onSubmit={saveSettings} className="bg-white rounded-2xl border border-[#dce3ec] p-6 space-y-4">
              <h1 className="text-xl font-extrabold text-[#12345A]">Cấu Hình Thông Tin Website</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Tên công ty</label>
                  <input
                    type="text"
                    value={settings.companyName}
                    onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Hotline chính</label>
                  <input
                    type="text"
                    value={settings.hotlinePrimary}
                    onChange={(e) => setSettings({ ...settings, hotlinePrimary: e.target.value })}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Hotline phụ</label>
                  <input
                    type="text"
                    value={settings.hotlineSecondary}
                    onChange={(e) => setSettings({ ...settings, hotlineSecondary: e.target.value })}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Số Zalo</label>
                  <input
                    type="text"
                    value={settings.zaloPhone}
                    onChange={(e) => setSettings({ ...settings, zaloPhone: e.target.value })}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Logo URL</label>
                  <input
                    type="text"
                    value={settings.logoUrl}
                    onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Địa chỉ văn phòng</label>
                <input
                  type="text"
                  value={settings.officeAddress}
                  onChange={(e) => setSettings({ ...settings, officeAddress: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Địa chỉ nhà máy</label>
                <input
                  type="text"
                  value={settings.factoryAddress}
                  onChange={(e) => setSettings({ ...settings, factoryAddress: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Giờ làm việc (chỉ hiện khi xác nhận)</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={settings.workingHours}
                    onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                    placeholder="Vd: Thứ 2 - Thứ 7 (08:00 - 17:30)"
                    className="flex-1 rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={Boolean(settings.showVerifiedHours)}
                      onChange={(e) =>
                        setSettings({ ...settings, showVerifiedHours: e.target.checked })
                      }
                    />
                    Hiển thị
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Tiêu đề Hero trang chủ</label>
                <input
                  type="text"
                  value={settings.heroTitle}
                  onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">SEO Title mặc định</label>
                <input
                  type="text"
                  value={settings.defaultSeoTitle}
                  onChange={(e) => setSettings({ ...settings, defaultSeoTitle: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Meta Description mặc định</label>
                <textarea
                  rows={2}
                  value={settings.defaultSeoDescription}
                  onChange={(e) =>
                    setSettings({ ...settings, defaultSeoDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#F28C28] text-white px-6 py-2.5 text-sm font-bold"
              >
                Lưu cấu hình
              </button>
            </form>

            {authState.user?.role === "admin" && (
              <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-extrabold text-[#12345A] flex items-center gap-2">
                    <Database className="w-5 h-5 text-[#1976D2]" />
                    Sao Lưu Cơ Sở Dữ Liệu SQLite (WAL Backup)
                  </h2>
                  <p className="text-xs text-[#5b6b7f] mt-1">
                    Tải xuống bản sao lưu toàn vẹn dữ liệu sản phẩm, bài viết, báo giá và cấu hình.
                  </p>
                </div>
                <a
                  href="/api/admin/backup"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#12345A] hover:bg-[#1976D2] text-white px-4 py-2.5 text-xs font-bold"
                >
                  <Download className="w-4 h-4" />
                  Tải Backup (.db)
                </a>
              </div>
            )}
          </div>
        )}

        {/* ACCOUNTS & NOTIFICATION LOGS TAB */}
        {tab === "accounts" && (
          <div className="space-y-6">
            {authState.user?.role === "admin" ? (
              <>
                <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
                  <h1 className="text-xl font-extrabold text-[#12345A]">Tài Khoản Quản Trị &amp; Phân Quyền</h1>
                  <div className="divide-y divide-[#eef2f6]">
                    {staffUsers.map((u) => (
                      <div key={u.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="font-bold text-sm text-[#12345A]">
                            {u.fullName} <span className="font-mono text-xs text-[#5b6b7f]">(@{u.username})</span>
                          </div>
                          <div className="text-xs text-[#5b6b7f]">
                            Quyền: <strong className="uppercase">{u.role}</strong> &bull;{" "}
                            {u.isActive ? (
                              <span className="text-emerald-600 font-bold">Đang hoạt động</span>
                            ) : (
                              <span className="text-rose-600 font-bold">Đã khóa</span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {resetPwUserId === u.id ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="password"
                                value={resetPwVal}
                                onChange={(e) => setResetPwVal(e.target.value)}
                                placeholder="Mật khẩu mới >= 12 ký tự"
                                className="rounded-lg border border-[#dce3ec] px-2.5 py-1 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => handleResetPassword(u.id)}
                                className="rounded-lg bg-[#12345A] text-white px-2.5 py-1 text-xs font-bold"
                              >
                                Lưu
                              </button>
                              <button
                                type="button"
                                onClick={() => setResetPwUserId(null)}
                                className="text-xs text-[#5b6b7f]"
                              >
                                Hủy
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setResetPwUserId(u.id)}
                              className="rounded-lg border border-[#dce3ec] px-3 py-1.5 text-xs font-bold text-[#12345A]"
                            >
                              Đổi mật khẩu
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handleCreateStaff}
                  className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4 max-w-2xl"
                >
                  <h2 className="text-base font-extrabold text-[#12345A]">Thêm Nhân Viên Quản Trị / Biên Tập</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={newStaff.username}
                      onChange={(e) => setNewStaff({ ...newStaff, username: e.target.value })}
                      placeholder="Tên đăng nhập (vd: sale.namphat)"
                      className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={newStaff.fullName}
                      onChange={(e) => setNewStaff({ ...newStaff, fullName: e.target.value })}
                      placeholder="Họ tên nhân viên"
                      className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                    />
                    <input
                      type="password"
                      required
                      minLength={12}
                      value={newStaff.password}
                      onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                      placeholder="Mật khẩu mạnh >= 12 ký tự"
                      className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                    />
                    <select
                      value={newStaff.role}
                      onChange={(e) =>
                        setNewStaff({ ...newStaff, role: e.target.value as "admin" | "editor" })
                      }
                      className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm"
                    >
                      <option value="editor">Editor (SP, Bài viết, Báo giá)</option>
                      <option value="admin">Admin (Toàn quyền)</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#12345A] text-white px-5 py-2.5 text-xs font-bold"
                  >
                    Tạo tài khoản nhân viên
                  </button>
                </form>
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 text-sm text-[#5b6b7f]">
                Bạn đang đăng nhập với quyền <strong>Editor</strong>. Chỉ tài khoản <strong>Admin</strong>{" "}
                mới có quyền quản lý người dùng.
              </div>
            )}

            <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-3">
              <h2 className="text-base font-extrabold text-[#12345A]">
                Nhật Ký Thông Báo Email SMTP ({notificationLogs.length})
              </h2>
              {notificationLogs.length === 0 ? (
                <p className="text-xs text-[#5b6b7f]">Chưa có nhật ký gửi thông báo nào.</p>
              ) : (
                <div className="divide-y divide-[#eef2f6] text-xs">
                  {notificationLogs.map((log) => (
                    <div key={log.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span
                          className={`mr-2 px-2 py-0.5 rounded font-bold ${
                            log.status === "sent"
                              ? "bg-emerald-50 text-emerald-700"
                              : log.status === "failed"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {log.status.toUpperCase()}
                        </span>
                        <strong className="text-[#12345A]">{log.subject}</strong> &rarr; {log.recipient}
                        {log.errorMessage && (
                          <div className="text-rose-600 mt-0.5">{log.errorMessage}</div>
                        )}
                      </div>
                      <span className="text-[#5b6b7f]">{formatDateVi(log.createdAt)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* QUOTE DETAIL & PDF PRINT MODAL */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#eef2f6] pb-3">
              <div>
                <div className="text-xs font-bold text-[#1976D2]">PHIẾU CHI TIẾT YÊU CẦU BÁO GIÁ</div>
                <h3 className="text-lg font-extrabold text-[#12345A] font-mono">
                  {selectedQuote.quoteCode}
                </h3>
              </div>
              <div className="flex gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#12345A] text-white px-3 py-1.5 text-xs font-bold"
                >
                  <Printer className="w-4 h-4" />
                  In / PDF
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuote(null)}
                  className="rounded-xl border border-[#dce3ec] px-3 py-1.5 text-xs font-bold"
                >
                  Đóng
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-[#F5F7FA] p-4 rounded-xl">
              <div><strong>Khách hàng:</strong> {selectedQuote.fullName}</div>
              <div><strong>Công ty:</strong> {selectedQuote.companyName || "—"}</div>
              <div><strong>Điện thoại:</strong> {selectedQuote.phone}</div>
              <div><strong>Email:</strong> {selectedQuote.email || "—"}</div>
              <div className="sm:col-span-2"><strong>Địa chỉ:</strong> {selectedQuote.address || "—"}</div>
              <div><strong>Quy cách mong muốn:</strong> {selectedQuote.desiredSpec || "—"}</div>
              <div><strong>Số lượng dự kiến:</strong> {selectedQuote.estimatedQuantity || "—"}</div>
            </div>

            {selectedQuote.items.length > 0 && (
              <table className="w-full text-xs border border-[#dce3ec]">
                <thead className="bg-[#12345A] text-white">
                  <tr>
                    <th className="py-2 px-3 text-left">SKU</th>
                    <th className="py-2 px-3 text-left">Tên sản phẩm</th>
                    <th className="py-2 px-3 text-left">Quy cách</th>
                    <th className="py-2 px-3 text-right">SL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce3ec]">
                  {selectedQuote.items.map((it, i) => (
                    <tr key={i}>
                      <td className="py-2 px-3 font-mono">{it.sku}</td>
                      <td className="py-2 px-3 font-semibold">{it.name}</td>
                      <td className="py-2 px-3">{it.selectedSpec}</td>
                      <td className="py-2 px-3 text-right font-bold">{it.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {selectedQuote.notes && (
              <div className="text-xs bg-amber-50 border border-amber-200 p-3 rounded-xl">
                <strong>Ghi chú khách hàng:</strong> {selectedQuote.notes}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRODUCT MODAL V2 */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveProduct}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold text-[#12345A]">
              {editingProduct.id ? "Cập Nhật Sản Phẩm" : "Thêm Sản Phẩm Mới"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Tên sản phẩm *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Mã SKU *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.sku || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Slug URL</label>
                <input
                  type="text"
                  value={editingProduct.slug || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, slug: e.target.value })}
                  placeholder="tu-dong-neu-de-trong"
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Danh mục</label>
                <select
                  value={editingProduct.categorySlug || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, categorySlug: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Mô tả ngắn</label>
              <textarea
                rows={2}
                value={editingProduct.shortDescription || ""}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, shortDescription: e.target.value })
                }
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Mô tả chi tiết</label>
              <textarea
                rows={3}
                value={editingProduct.description || ""}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, description: e.target.value })
                }
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>

            {/* Dynamic Specs Editor */}
            <div className="rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#12345A]">Thông số kỹ thuật</span>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProduct({
                      ...editingProduct,
                      specs: [...(editingProduct.specs || []), { label: "", value: "" }],
                    })
                  }
                  className="text-xs font-bold text-[#1976D2]"
                >
                  + Thêm dòng thông số
                </button>
              </div>
              {(editingProduct.specs || []).map((sp, i) => (
                <div key={i} className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={sp.label}
                    placeholder="Tên thông số"
                    onChange={(e) => {
                      const next = [...(editingProduct.specs || [])];
                      next[i] = { ...next[i], label: e.target.value };
                      setEditingProduct({ ...editingProduct, specs: next });
                    }}
                    className="col-span-5 rounded-lg border border-[#dce3ec] bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={sp.value}
                    placeholder="Giá trị"
                    onChange={(e) => {
                      const next = [...(editingProduct.specs || [])];
                      next[i] = { ...next[i], value: e.target.value };
                      setEditingProduct({ ...editingProduct, specs: next });
                    }}
                    className="col-span-6 rounded-lg border border-[#dce3ec] bg-white px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = (editingProduct.specs || []).filter((_, idx) => idx !== i);
                      setEditingProduct({ ...editingProduct, specs: next });
                    }}
                    className="col-span-1 text-rose-600 text-xs font-bold"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Quy cách biến thể (phân cách bằng dấu phẩy)
              </label>
              <input
                type="text"
                value={(editingProduct.specVariants || []).join(", ")}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    specVariants: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>

            {/* Multi-image Sort + Alt Editor */}
            <div className="rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#12345A]">
                  Hình ảnh, Thứ tự hiển thị &amp; Alt ảnh SEO
                </span>
                <label className="inline-flex items-center gap-1 rounded-lg bg-[#1976D2] text-white px-3 py-1 text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Tải nhiều ảnh
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp"
                    className="hidden"
                    onChange={(e) =>
                      handleUploadFiles(e.target.files, "product", (urls) =>
                        setEditingProduct({
                          ...editingProduct,
                          images: [...(editingProduct.images || []), ...urls],
                          imageAlts: [
                            ...(editingProduct.imageAlts || []),
                            ...urls.map(() => editingProduct.name || "Sản phẩm Nam Phát"),
                          ],
                        })
                      )
                    }
                  />
                </label>
              </div>
              {(editingProduct.images || []).map((imgUrl, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-white p-2 rounded-lg border border-[#dce3ec]">
                  <input
                    type="text"
                    value={imgUrl}
                    onChange={(e) => {
                      const next = [...(editingProduct.images || [])];
                      next[idx] = e.target.value;
                      setEditingProduct({ ...editingProduct, images: next });
                    }}
                    className="col-span-5 rounded border border-[#dce3ec] px-2 py-1 text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={(editingProduct.imageAlts || [])[idx] || ""}
                    placeholder="Alt ảnh chuẩn SEO"
                    onChange={(e) => {
                      const next = [...(editingProduct.imageAlts || [])];
                      next[idx] = e.target.value;
                      setEditingProduct({ ...editingProduct, imageAlts: next });
                    }}
                    className="col-span-5 rounded border border-[#dce3ec] px-2 py-1 text-xs"
                  />
                  <div className="col-span-2 flex justify-end gap-1">
                    <button type="button" onClick={() => moveImageOrder(idx, -1)} className="p-1 hover:bg-[#F5F7FA] rounded">
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => moveImageOrder(idx, 1)} className="p-1 hover:bg-[#F5F7FA] rounded">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct({
                          ...editingProduct,
                          images: (editingProduct.images || []).filter((_, j) => j !== idx),
                          imageAlts: (editingProduct.imageAlts || []).filter((_, j) => j !== idx),
                        });
                      }}
                      className="p-1 text-rose-600 font-bold text-xs"
                    >
                      X
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Slug sản phẩm liên quan (phân cách bằng dấu phẩy)
              </label>
              <input
                type="text"
                value={(editingProduct.relatedProductSlugs || []).join(", ")}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    relatedProductSlugs: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="vd: cuon-xop-hoi-bong-bong-2-lop, mang-pe-quan-pallet-cong-nghiep"
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">SEO Title</label>
                <input
                  type="text"
                  value={editingProduct.seoTitle || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, seoTitle: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">SEO Description</label>
                <input
                  type="text"
                  value={editingProduct.seoDescription || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, seoDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex gap-4 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.isFeatured)}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })
                  }
                />
                Sản phẩm nổi bật
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.isNew)}
                  onChange={(e) => setEditingProduct({ ...editingProduct, isNew: e.target.checked })}
                />
                Sản phẩm mới
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-xl border border-[#dce3ec] px-4 py-2 text-sm font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#12345A] text-white px-5 py-2 text-sm font-bold"
              >
                Lưu sản phẩm
              </button>
            </div>
          </form>
        </div>
      )}

      {/* CATEGORY MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={saveCategory} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#12345A]">
              {editingCategory.id ? "Sửa Danh Mục" : "Thêm Danh Mục Mới"}
            </h3>
            <div>
              <label className="block text-xs font-bold mb-1">Tên danh mục *</label>
              <input
                type="text"
                required
                value={editingCategory.name || ""}
                onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Slug URL</label>
              <input
                type="text"
                value={editingCategory.slug || ""}
                onChange={(e) => setEditingCategory({ ...editingCategory, slug: e.target.value })}
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Mô tả danh mục</label>
              <textarea
                rows={3}
                value={editingCategory.description || ""}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, description: e.target.value })
                }
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="rounded-xl border border-[#dce3ec] px-4 py-2 text-sm font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#12345A] text-white px-5 py-2 text-sm font-bold"
              >
                Lưu danh mục
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ARTICLE MODAL */}
      {editingArticle && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveArticle}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4"
          >
            <h3 className="text-lg font-extrabold text-[#12345A]">
              {editingArticle.id ? "Chỉnh Sửa Bài Viết" : "Tạo Bài Viết SEO Mới"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Tiêu đề H1 *</label>
                <input
                  type="text"
                  required
                  value={editingArticle.title || ""}
                  onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Slug URL</label>
                <input
                  type="text"
                  value={editingArticle.slug || ""}
                  onChange={(e) => setEditingArticle({ ...editingArticle, slug: e.target.value })}
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Chuyên mục</label>
                <select
                  value={editingArticle.categorySlug || "kien-thuc-xop-pe-foam"}
                  onChange={(e) => {
                    const map: Record<string, string> = {
                      "kien-thuc-xop-pe-foam": "Kiến thức Xốp PE Foam",
                      "kien-thuc-xop-hoi": "Kiến thức Xốp Hơi",
                      "vat-lieu-cach-nhiet": "Vật liệu Cách nhiệt",
                    };
                    setEditingArticle({
                      ...editingArticle,
                      categorySlug: e.target.value,
                      categoryName: map[e.target.value] || "Tin tức",
                    });
                  }}
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                >
                  <option value="kien-thuc-xop-pe-foam">Kiến thức Xốp PE Foam</option>
                  <option value="kien-thuc-xop-hoi">Kiến thức Xốp Hơi</option>
                  <option value="vat-lieu-cach-nhiet">Vật liệu Cách nhiệt</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Trạng thái</label>
                <select
                  value={editingArticle.status || "published"}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      status: e.target.value as "published" | "draft",
                    })
                  }
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                >
                  <option value="published">Xuất bản</option>
                  <option value="draft">Bản nháp</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Mô tả ngắn</label>
              <textarea
                rows={2}
                value={editingArticle.excerpt || ""}
                onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })}
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">
                Nội dung bài viết (hỗ trợ ## H2 và ### H3 tạo mục lục tự động)
              </label>
              <textarea
                rows={6}
                value={editingArticle.content || ""}
                onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Ảnh đại diện</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editingArticle.featuredImage || ""}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, featuredImage: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-[#dce3ec] px-3 py-2 text-xs"
                />
                <label className="inline-flex items-center gap-1 rounded-xl bg-[#F5F7FA] border border-[#dce3ec] px-3 py-2 text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    className="hidden"
                    onChange={(e) =>
                      handleUploadFiles(e.target.files, "article", (urls) =>
                        setEditingArticle({ ...editingArticle, featuredImage: urls[0] })
                      )
                    }
                  />
                </label>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">SEO Title</label>
                <input
                  type="text"
                  value={editingArticle.seoTitle || ""}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, seoTitle: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Meta Description</label>
                <input
                  type="text"
                  value={editingArticle.seoDescription || ""}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, seoDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#dce3ec] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="rounded-xl border border-[#dce3ec] px-4 py-2 text-sm font-bold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#12345A] text-white px-5 py-2 text-sm font-bold"
              >
                Lưu bài viết
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
