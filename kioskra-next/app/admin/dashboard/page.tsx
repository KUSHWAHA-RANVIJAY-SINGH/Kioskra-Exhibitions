"use client";

import React, { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Download,
  FolderKanban,
  Users,
  RefreshCw,
  LogOut,
  Calendar,
  X,
  Edit,
  Trash,
  FileText,
  Upload,
} from "lucide-react";
import CloudinaryDropzone from "@/components/CloudinaryDropzone";
import RichTextEditor from "@/components/RichTextEditor";

interface LeadItem {
  _id: string;
  clientName: string;
  company?: string;
  email: string;
  phone: string;
  eventCity?: string;
  requirement?: string;
  configuredLayout?: {
    shape?: string;
    width?: number;
    depth?: number;
    height?: number;
    themeColor?: string;
    features?: string[];
    estimatedPriceRange?: string;
  };
  message?: string;
  status: "New" | "Contacted" | "Closed";
  createdAt: string;
}

interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  clientName: string;
  location: string;
  featuredImage: string;
  createdAt: string;
}

interface ExhibitionItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  subtitle: string;
  dates: string;
  monthYear: string;
  venue: string;
  shortVenue: string;
  description: string;
  officialUrl: string;
  halls?: string;
  logoType?: "img" | "mark" | "word";
  logoSrc?: string;
  logoText?: string;
  status: "Draft" | "Published";
  createdAt: string;
}

interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  publishDate: string;
  readTime: string;
  author: string;
  heroImage: string;
  excerpt: string;
  contentHtml: string;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const { status } = useSession();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"leads" | "projects" | "events" | "blogs">("leads");
  const [searchQuery, setSearchQuery] = useState("");

  // Data lists
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [exhibitions, setExhibitions] = useState<ExhibitionItem[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);

  // Loading states
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [loadingExhibitions, setLoadingExhibitions] = useState(false);
  const [loadingBlogs, setLoadingBlogs] = useState(false);

  // Modals state
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isExhibitionModalOpen, setIsExhibitionModalOpen] = useState(false);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);

  const [isEditProjectModalOpen, setIsEditProjectModalOpen] = useState(false);
  const [isEditExhibitionModalOpen, setIsEditExhibitionModalOpen] = useState(false);
  const [isEditBlogModalOpen, setIsEditBlogModalOpen] = useState(false);

  // Add Project Form State
  const [newProject, setNewProject] = useState({
    title: "",
    clientName: "",
    location: "",
    category: "Custom Stalls",
    featuredImage: "",
  });

  // Edit Project Form State
  const [editingProject, setEditingProject] = useState({
    _id: "",
    title: "",
    clientName: "",
    location: "",
    category: "Custom Stalls",
    featuredImage: "",
  });

  // Add Exhibition Form State
  const [newExhibition, setNewExhibition] = useState({
    title: "",
    category: "Healthcare",
    subtitle: "",
    dates: "02-04",
    monthYear: "OCT 2026",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description: "",
    officialUrl: "https://",
    halls: "",
    logoType: "mark" as "img" | "mark" | "word",
    logoText: "",
    status: "Published" as "Draft" | "Published",
  });

  // Edit Exhibition Form State
  const [editingExhibition, setEditingExhibition] = useState({
    _id: "",
    title: "",
    category: "Healthcare",
    subtitle: "",
    dates: "02-04",
    monthYear: "OCT 2026",
    venue: "Pragati Maidan, New Delhi",
    shortVenue: "Pragati Maidan",
    description: "",
    officialUrl: "https://",
    halls: "",
    logoType: "mark" as "img" | "mark" | "word",
    logoText: "",
    status: "Published" as "Draft" | "Published",
  });

  // Add Blog Form State
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "Exhibitor Guides",
    readTime: "8 min read",
    author: "Kioskra Team",
    heroImage: "",
    excerpt: "",
    contentHtml: "",
  });

  // Edit Blog Form State
  const [editingBlog, setEditingBlog] = useState({
    _id: "",
    title: "",
    category: "Exhibitor Guides",
    readTime: "8 min read",
    author: "Kioskra Team",
    heroImage: "",
    excerpt: "",
    contentHtml: "",
  });

  // Action feedback states
  const [actionError, setActionError] = useState("");
  const [actionSubmitting, setActionSubmitting] = useState(false);

  // Route protection
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  const fetchLeads = async () => {
    setLoadingLeads(true);
    try {
      const res = await fetch("/api/leads");
      if (res.ok) {
        const data = await res.json();
        if (data.leads) {
          setLeads(data.leads);
        }
      }
    } catch (err) {
      console.error("Failed to fetch leads:", err);
    } finally {
      setLoadingLeads(false);
    }
  };

  const fetchProjects = async () => {
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        if (data.projects) {
          setProjects(data.projects);
        }
      }
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    } finally {
      setLoadingProjects(false);
    }
  };

  const fetchExhibitions = async () => {
    setLoadingExhibitions(true);
    try {
      const res = await fetch("/api/exhibitions");
      if (res.ok) {
        const data = await res.json();
        if (data.exhibitions) {
          setExhibitions(data.exhibitions);
        }
      }
    } catch (err) {
      console.error("Failed to fetch exhibitions:", err);
    } finally {
      setLoadingExhibitions(false);
    }
  };

  const fetchBlogs = async () => {
    setLoadingBlogs(true);
    try {
      const res = await fetch("/api/blogs");
      if (res.ok) {
        const data = await res.json();
        if (data.blogs) {
          setBlogs(data.blogs);
        }
      }
    } catch (err) {
      console.error("Failed to fetch blogs:", err);
    } finally {
      setLoadingBlogs(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchLeads();
      fetchProjects();
      fetchExhibitions();
      fetchBlogs();
    }
  }, [status]);

  // Lead status update
  const handleUpdateLeadStatus = async (leadId: string, newStatus: "New" | "Contacted" | "Closed") => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((lead) => (lead._id === leadId ? { ...lead, status: newStatus } : lead))
        );
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    if (filteredLeads.length === 0) return;
    const headers = ["Client Name", "Company", "Email", "Phone", "City", "Requirement", "Status", "Date"];
    const rows = filteredLeads.map((lead) => [
      `"${lead.clientName.replace(/"/g, '""')}"`,
      `"${(lead.company || "").replace(/"/g, '""')}"`,
      `"${lead.email}"`,
      `"${lead.phone}"`,
      `"${(lead.eventCity || "").replace(/"/g, '""')}"`,
      `"${(lead.requirement || "").replace(/"/g, '""')}"`,
      `"${lead.status}"`,
      `"${new Date(lead.createdAt).toLocaleDateString("en-IN")}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8,"
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Kioskra_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper to generate URL-friendly slug
  const generateSlug = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

  // Add Project Submission
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionSubmitting(true);

    const slug = generateSlug(newProject.title);
    const payload = { ...newProject, slug, galleryImages: [], description: "" };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsProjectModalOpen(false);
        setNewProject({
          title: "",
          clientName: "",
          location: "",
          category: "Custom Stalls",
          featuredImage: "",
        });
        fetchProjects();
      } else {
        const errorData = await res.json();
        setActionError(errorData.error || "Failed to create project.");
      }
    } catch (err) {
      setActionError("Unexpected error occurred.");
    } finally {
      setActionSubmitting(false);
    }
  };

  // Edit Project Action Handlers
  const openEditProjectModal = (project: ProjectItem) => {
    setActionError("");
    setEditingProject({
      _id: project._id,
      title: project.title,
      clientName: project.clientName,
      location: project.location,
      category: project.category,
      featuredImage: project.featuredImage,
    });
    setIsEditProjectModalOpen(true);
  };

  const handleEditProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionSubmitting(true);

    try {
      const res = await fetch(`/api/projects/${editingProject._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProject),
      });

      if (res.ok) {
        setIsEditProjectModalOpen(false);
        fetchProjects();
      } else {
        const errorData = await res.json();
        setActionError(errorData.error || "Failed to update project.");
      }
    } catch (err) {
      setActionError("Unexpected error occurred.");
    } finally {
      setActionSubmitting(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm("Are you sure you want to delete this project? This cannot be undone.")) return;
    try {
      setProjects((prev) => prev.filter((p) => p._id !== projectId));
      const res = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchProjects();
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(errorData.error || "Failed to delete the project.");
        fetchProjects();
      }
    } catch (err) {
      console.error("Delete project error:", err);
      alert("Failed to delete the project.");
      fetchProjects();
    }
  };

  // Add Exhibition Submission
  const handleAddExhibition = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionSubmitting(true);

    const slug = generateSlug(newExhibition.title);
    const payload = { ...newExhibition, slug };

    try {
      const res = await fetch("/api/exhibitions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsExhibitionModalOpen(false);
        setNewExhibition({
          title: "",
          category: "Healthcare",
          subtitle: "",
          dates: "02-04",
          monthYear: "OCT 2026",
          venue: "Pragati Maidan, New Delhi",
          shortVenue: "Pragati Maidan",
          description: "",
          officialUrl: "https://",
          halls: "",
          logoType: "mark",
          logoText: "",
          status: "Published",
        });
        fetchExhibitions();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setActionError(errorData.error || "Failed to create exhibition.");
      }
    } catch (err) {
      setActionError("Unexpected error occurred.");
    } finally {
      setActionSubmitting(false);
    }
  };

  // Edit Exhibition Action Handlers
  const openEditExhibitionModal = (ex: ExhibitionItem) => {
    setActionError("");
    setEditingExhibition({
      _id: ex._id,
      title: ex.title,
      category: ex.category || "Healthcare",
      subtitle: ex.subtitle || "",
      dates: ex.dates || "02-04",
      monthYear: ex.monthYear || "OCT 2026",
      venue: ex.venue || "Pragati Maidan, New Delhi",
      shortVenue: ex.shortVenue || "Pragati Maidan",
      description: ex.description || "",
      officialUrl: ex.officialUrl || "https://",
      halls: ex.halls || "",
      logoType: ex.logoType || "mark",
      logoText: ex.logoText || "",
      status: ex.status || "Published",
    });
    setIsEditExhibitionModalOpen(true);
  };

  const handleEditExhibition = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionSubmitting(true);

    try {
      const res = await fetch(`/api/exhibitions/${editingExhibition._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingExhibition),
      });

      if (res.ok) {
        setIsEditExhibitionModalOpen(false);
        fetchExhibitions();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setActionError(errorData.error || "Failed to update exhibition.");
      }
    } catch (err) {
      setActionError("Unexpected error occurred.");
    } finally {
      setActionSubmitting(false);
    }
  };

  const handleDeleteExhibition = async (exhibitionId: string) => {
    if (!confirm("Are you sure you want to delete this exhibition? This cannot be undone.")) return;
    try {
      setExhibitions((prev) => prev.filter((e) => e._id !== exhibitionId));
      const res = await fetch(`/api/exhibitions/${exhibitionId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchExhibitions();
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(errorData.error || "Failed to delete the exhibition.");
        fetchExhibitions();
      }
    } catch (err) {
      console.error("Delete exhibition error:", err);
      alert("Failed to delete the exhibition.");
      fetchExhibitions();
    }
  };

  // Add Blog Submission
  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionSubmitting(true);

    const slug = generateSlug(newBlog.title);
    const payload = {
      ...newBlog,
      slug,
      publishDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    };

    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setIsBlogModalOpen(false);
        setNewBlog({
          title: "",
          category: "Exhibitor Guides",
          readTime: "8 min read",
          author: "Kioskra Team",
          heroImage: "",
          excerpt: "",
          contentHtml: "",
        });
        fetchBlogs();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setActionError(errorData.error || "Failed to create blog post.");
      }
    } catch (err) {
      setActionError("Unexpected error occurred.");
    } finally {
      setActionSubmitting(false);
    }
  };

  // Edit Blog Action Handlers
  const openEditBlogModal = (blog: BlogItem) => {
    setActionError("");
    setEditingBlog({
      _id: blog._id,
      title: blog.title,
      category: blog.category,
      readTime: blog.readTime,
      author: blog.author,
      heroImage: blog.heroImage,
      excerpt: blog.excerpt,
      contentHtml: blog.contentHtml,
    });
    setIsEditBlogModalOpen(true);
  };

  const handleEditBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError("");
    setActionSubmitting(true);

    try {
      const res = await fetch(`/api/blogs/${editingBlog._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingBlog),
      });

      if (res.ok) {
        setIsEditBlogModalOpen(false);
        fetchBlogs();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setActionError(errorData.error || "Failed to update blog post.");
      }
    } catch (err) {
      setActionError("Unexpected error occurred.");
    } finally {
      setActionSubmitting(false);
    }
  };

  const handleDeleteBlog = async (blogId: string) => {
    if (!confirm("Are you sure you want to delete this blog post? This cannot be undone.")) return;
    try {
      setBlogs((prev) => prev.filter((b) => b._id !== blogId));
      const res = await fetch(`/api/blogs/${blogId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchBlogs();
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(errorData.error || "Failed to delete the blog post.");
        fetchBlogs();
      }
    } catch (err) {
      console.error("Delete blog error:", err);
      alert("Failed to delete the blog post.");
      fetchBlogs();
    }
  };

  // Filtering leads based on search query
  const filteredLeads = leads.filter((lead) => {
    const q = searchQuery.toLowerCase();
    return (
      lead.clientName.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      (lead.company && lead.company.toLowerCase().includes(q)) ||
      (lead.requirement && lead.requirement.toLowerCase().includes(q))
    );
  });

  // Filtering projects based on search query
  const filteredProjects = projects.filter((project) => {
    const q = searchQuery.toLowerCase();
    return (
      project.title.toLowerCase().includes(q) ||
      project.clientName.toLowerCase().includes(q) ||
      project.location.toLowerCase().includes(q)
    );
  });

  // Filtering exhibitions based on search query
  const filteredExhibitions = exhibitions.filter((ex) => {
    const q = searchQuery.toLowerCase();
    return (
      ex.title.toLowerCase().includes(q) ||
      ex.venue.toLowerCase().includes(q) ||
      ex.location.toLowerCase().includes(q)
    );
  });

  // Filtering blogs based on search query
  const filteredBlogs = blogs.filter((b) => {
    const q = searchQuery.toLowerCase();
    return (
      b.title.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.excerpt.toLowerCase().includes(q)
    );
  });

  if (status === "loading" || status === "unauthenticated") {
    return (
      <div className="min-h-screen bg-[#F5F4F1] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#2F6BFF]"></div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-warm text-dark px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto relative">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-6 border-b border-stone gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#2F6BFF]">
            Kioskra CMS Portal
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-dark">
            Admin Management Dashboard
          </h1>
        </div>

        {/* Tab Selection & Logout */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => { setActiveTab("leads"); setSearchQuery(""); }}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "leads"
                ? "bg-dark text-white shadow-md"
                : "bg-white text-dark hover:bg-stone"
            }`}
          >
            Leads Overview ({leads.length})
          </button>
          <button
            onClick={() => { setActiveTab("projects"); setSearchQuery(""); }}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "projects"
                ? "bg-dark text-white shadow-md"
                : "bg-white text-dark hover:bg-stone"
            }`}
          >
            Projects CMS ({projects.length})
          </button>
          <button
            onClick={() => { setActiveTab("events"); setSearchQuery(""); }}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "events"
                ? "bg-dark text-white shadow-md"
                : "bg-white text-dark hover:bg-stone"
            }`}
          >
            Events CMS ({exhibitions.length})
          </button>
          <button
            onClick={() => { setActiveTab("blogs"); setSearchQuery(""); }}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "blogs"
                ? "bg-dark text-white shadow-md"
                : "bg-white text-dark hover:bg-stone"
            }`}
          >
            Blog CMS ({blogs.length})
          </button>

          <hr className="w-px h-6 bg-stone border-none hidden sm:block" />

          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-100 hover:bg-rose-200 text-rose-800 transition-all cursor-pointer border-none"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6 mb-10">
        <div className="p-6 rounded-2xl bg-white border border-stone shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#2F6BFF] flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold block">{leads.length}</span>
            <span className="text-xs text-dark/60 uppercase font-bold tracking-wider">
              Total Inquiries
            </span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-stone shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold block">{projects.length}</span>
            <span className="text-xs text-dark/60 uppercase font-bold tracking-wider">
              Portfolio Projects
            </span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-stone shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold block">{exhibitions.length}</span>
            <span className="text-xs text-dark/60 uppercase font-bold tracking-wider">
              SEO Events
            </span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-stone shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold block">{blogs.length}</span>
            <span className="text-xs text-dark/60 uppercase font-bold tracking-wider">
              Blog Articles
            </span>
          </div>
        </div>
      </div>

      {/* Leads Table Section */}
      {activeTab === "leads" && (
        <div className="bg-white rounded-3xl border border-stone p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-extrabold text-dark">Inquiries & Configured Leads</h3>
              <button
                onClick={fetchLeads}
                className="p-2 rounded-full hover:bg-stone text-dark/60 transition-colors border-none cursor-pointer"
                title="Refresh leads"
              >
                <RefreshCw className={`w-4 h-4 ${loadingLeads ? "animate-spin" : ""}`} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
              <button
                onClick={handleExportCSV}
                disabled={filteredLeads.length === 0}
                className="inline-flex items-center gap-1.5 bg-neutral-900 text-white font-semibold text-xs px-4 py-2 rounded-xl hover:bg-neutral-800 shadow-md cursor-pointer disabled:opacity-50 border-none"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>

              <div className="relative flex-grow sm:flex-grow-0">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/40" />
                <input
                  type="text"
                  placeholder="Search leads..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl bg-warm border border-stone text-xs font-semibold focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-stone text-dark/60 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Client Name</th>
                  <th className="py-3 px-4">Company</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Requirement / Configured Specs</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone/60 text-dark font-medium">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-dark/50">
                      No leads recorded yet. Submissions from the contact section or 3D Configurator will appear here.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-warm/50 transition-colors">
                      <td className="py-4 px-4 font-bold text-dark">{lead.clientName}</td>
                      <td className="py-4 px-4">{lead.company || "—"}</td>
                      <td className="py-4 px-4">
                        <div>{lead.email}</div>
                        <div className="text-[11px] text-dark/50">{lead.phone}</div>
                      </td>
                      <td className="py-4 px-4">{lead.eventCity || "—"}</td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-[#2F6BFF]">
                          {lead.requirement || "Custom Exhibition Inquiry"}
                        </div>
                        {lead.configuredLayout?.estimatedPriceRange && (
                          <div className="text-[10px] text-dark/70 font-mono mt-0.5">
                            Est: {lead.configuredLayout.estimatedPriceRange}
                          </div>
                        )}
                        {lead.message && (
                          <div className="text-[10px] text-dark/50 mt-1 max-w-sm overflow-hidden text-ellipsis line-clamp-2">
                            {lead.message}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) => handleUpdateLeadStatus(lead._id, e.target.value as any)}
                          className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border focus:outline-none cursor-pointer ${
                            lead.status === "New"
                              ? "bg-amber-50 border-amber-300 text-amber-800"
                              : lead.status === "Contacted"
                              ? "bg-blue-50 border-blue-300 text-blue-800"
                              : "bg-emerald-50 border-emerald-300 text-emerald-800"
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                      <td className="py-4 px-4 text-right text-dark/50">
                        {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Projects CMS Section */}
      {activeTab === "projects" && (
        <div className="bg-white rounded-3xl border border-stone p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-extrabold text-dark">Portfolio Projects Management</h3>
              <button
                onClick={fetchProjects}
                className="p-2 rounded-full hover:bg-stone text-dark/60 transition-colors border-none cursor-pointer"
                title="Refresh projects"
              >
                <RefreshCw className={`w-4 h-4 ${loadingProjects ? "animate-spin" : ""}`} />
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <div className="relative flex-grow sm:flex-grow-0">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/40" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl bg-warm border border-stone text-xs font-semibold focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>

              <button
                onClick={() => setIsProjectModalOpen(true)}
                className="inline-flex items-center gap-1.5 bg-[#2F6BFF] text-white font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-blue-600 shadow-md cursor-pointer border-none"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-stone text-dark/60 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Thumbnail</th>
                  <th className="py-3 px-4">Project Title</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Created Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone/60 text-dark font-medium">
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-dark/50">
                      No portfolio projects recorded yet. Click "+ Add Project" to record one.
                    </td>
                  </tr>
                ) : (
                  filteredProjects.map((project) => (
                    <tr key={project._id} className="hover:bg-warm/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-neutral-900 border border-stone">
                          <img
                            src={project.featuredImage}
                            alt={project.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold text-dark">{project.title}</td>
                      <td className="py-3 px-4 font-mono text-dark/50 text-[10px]">{project.slug}</td>
                      <td className="py-3 px-4">{project.clientName}</td>
                      <td className="py-3 px-4">{project.location}</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded bg-stone/50 font-bold uppercase text-[9px]">
                          {project.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-dark/50">
                        {new Date(project.createdAt).toLocaleDateString("en-IN")}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditProjectModal(project)}
                            className="p-1.5 rounded-lg hover:bg-stone text-dark/70 hover:text-dark transition-all cursor-pointer border-none bg-transparent"
                            title="Edit Project"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project._id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 hover:text-rose-800 transition-all cursor-pointer border-none bg-transparent"
                            title="Delete Project"
                          >
                            <Trash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Events CMS Section */}
      {activeTab === "events" && (
        <div className="bg-white rounded-3xl border border-stone p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-extrabold text-dark">SEO Exhibition Events Calendar</h3>
              <button
                onClick={fetchExhibitions}
                className="p-2 rounded-full hover:bg-stone text-dark/60 transition-colors border-none cursor-pointer"
                title="Refresh exhibitions"
              >
                <RefreshCw className={`w-4 h-4 ${loadingExhibitions ? "animate-spin" : ""}`} />
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <div className="relative flex-grow sm:flex-grow-0">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/40" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl bg-warm border border-stone text-xs font-semibold focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>

              <button
                onClick={() => setIsExhibitionModalOpen(true)}
                className="inline-flex items-center gap-1.5 bg-[#2F6BFF] text-white font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-blue-600 shadow-md cursor-pointer border-none"
              >
                <Plus className="w-4 h-4" />
                <span>Add Event</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-stone text-dark/60 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Exhibition Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Event Dates</th>
                  <th className="py-3 px-4">Venue & Location</th>
                  <th className="py-3 px-4">Official Link</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone/60 text-dark font-medium">
                {filteredExhibitions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-dark/50">
                      No exhibitions recorded yet. Click "+ Add Event" to publish one.
                    </td>
                  </tr>
                ) : (
                  filteredExhibitions.map((ex) => (
                    <tr key={ex._id} className="hover:bg-warm/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-dark text-sm">{ex.title}</div>
                        <div className="text-[10px] text-dark/50">{ex.subtitle}</div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#2F6BFF]">{ex.category}</td>
                      <td className="py-3 px-4 font-bold">
                        {ex.dates} <span className="text-[10px] text-dark/60 font-normal">{ex.monthYear}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div>{ex.venue}</div>
                        <div className="text-[10px] text-dark/50">{ex.halls}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-[10px]">
                        <a href={ex.officialUrl} target="_blank" rel="noreferrer" className="text-[#2F6BFF] hover:underline">
                          Website ↗
                        </a>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded font-bold uppercase text-[9px] ${
                          ex.status === "Published"
                            ? "bg-emerald-50 border border-emerald-300 text-emerald-800"
                            : "bg-stone border border-stone-300 text-dark/60"
                        }`}>
                          {ex.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditExhibitionModal(ex)}
                            className="p-1.5 rounded-lg hover:bg-stone text-dark/70 hover:text-dark transition-all cursor-pointer border-none bg-transparent"
                            title="Edit Exhibition"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteExhibition(ex._id)}
                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 hover:text-rose-800 transition-all cursor-pointer border-none bg-transparent"
                            title="Delete Exhibition"
                          >
                            <Trash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Blog CMS Section */}
      {activeTab === "blogs" && (
        <div className="space-y-6">

          {/* ── Page Structure Preview Banner ── */}
          <div className="bg-gradient-to-br from-[#0b0d10] to-[#111827] rounded-3xl border border-white/10 p-6 text-white shadow-xl">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2F6BFF] mb-2">LIVE PAGE STRUCTURE</p>
                <h3 className="text-lg font-extrabold mb-1">Blog Page: /blog</h3>
                <p className="text-xs text-white/50 max-w-lg">Each article you add below appears on the public blog page in this order. The <strong className="text-white">first article</strong> shows as the large Featured Article at the top.</p>
              </div>
              <a href="/blog" target="_blank" className="inline-flex items-center gap-2 bg-[#2F6BFF] hover:bg-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer">
                View Live Page ↗
              </a>
            </div>

            {/* Page layout mockup */}
            <div className="mt-5 grid grid-cols-4 gap-2 text-center text-[9px] font-bold uppercase tracking-wider">
              <div className="col-span-4 bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-white/70">
                🌑 Dark Hero — "In-depth <em>exhibitor</em> knowledge base."
              </div>
              <div className="col-span-4 bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-[#2F6BFF]">
                🔍 Sticky Filter Bar — All / Exhibitor Guides / Cost Guide / Design Tips / Planning + Search
              </div>
              <div className="col-span-2 bg-[#2F6BFF]/15 border border-[#2F6BFF]/30 rounded-xl py-3 px-3 text-[#7aa2ff]">
                ⭐ Featured Article (1st card — large 2-col layout)
              </div>
              <div className="col-span-2 grid grid-cols-2 gap-2">
                {[2, 3, 4, 5].map(n => (
                  <div key={n} className="bg-white/5 border border-white/10 rounded-xl py-2.5 text-white/40">Card {n}</div>
                ))}
              </div>
            </div>

            {/* Category colour guide */}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { cat: "Exhibitor Guides", color: "#2e66ff" },
                { cat: "Cost Guide", color: "#059669" },
                { cat: "Design Tips", color: "#7c3aed" },
                { cat: "Planning", color: "#d97706" },
              ].map(({ cat, color }) => (
                <span key={cat} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold text-white" style={{ background: color + "22", border: `1px solid ${color}55`, color }}>
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: color }} />
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* ── Articles Management Panel ── */}
          <div className="bg-white rounded-3xl border border-stone p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-extrabold text-dark">Blog Posts & Articles</h3>
                <span className="text-xs bg-stone rounded-full px-2.5 py-1 font-bold text-dark/50">
                  {filteredBlogs.length} article{filteredBlogs.length !== 1 ? "s" : ""}
                </span>
                <button
                  onClick={fetchBlogs}
                  className="p-2 rounded-full hover:bg-stone text-dark/60 transition-colors border-none cursor-pointer"
                  title="Refresh blogs"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingBlogs ? "animate-spin" : ""}`} />
                </button>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <div className="relative flex-grow sm:flex-grow-0">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/40" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-xl bg-warm border border-stone text-xs font-semibold focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>

                <button
                  onClick={() => setIsBlogModalOpen(true)}
                  className="inline-flex items-center gap-1.5 bg-[#2F6BFF] text-white font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-blue-600 shadow-md cursor-pointer border-none whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Article</span>
                </button>
              </div>
            </div>

            {/* Sort hint */}
            <p className="text-[11px] text-dark/40 mb-5 font-medium">
              Articles are sorted newest-first. The <strong className="text-dark/60">topmost article</strong> appears as the Featured Article on the public blog page.{" "}
              <a href="/blog" target="_blank" className="text-[#2F6BFF] font-bold hover:underline">View live page ↗</a>
            </p>

            {filteredBlogs.length === 0 ? (
              <div className="py-14 text-center">
                <div className="w-14 h-14 rounded-2xl bg-stone/60 flex items-center justify-center mx-auto mb-3">
                  <Plus className="w-6 h-6 text-dark/30" />
                </div>
                <p className="font-bold text-dark/40 mb-1">No articles yet</p>
                <p className="text-xs text-dark/30 mb-4">Click "+ Add Article" to publish your first article.</p>
                <button
                  onClick={() => setIsBlogModalOpen(true)}
                  className="inline-flex items-center gap-1.5 bg-[#2F6BFF] text-white font-semibold text-xs px-5 py-2.5 rounded-full hover:bg-blue-600 cursor-pointer border-none"
                >
                  <Plus className="w-4 h-4" />Add Article
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredBlogs.map((blog, idx) => {
                  const catColors: Record<string, string> = {
                    "Exhibitor Guides": "#2e66ff",
                    "Cost Guide": "#059669",
                    "Design Tips": "#7c3aed",
                    "Planning": "#d97706",
                  };
                  const catColor = catColors[blog.category] || "#2e66ff";
                  return (
                    <div
                      key={blog._id}
                      className="group flex flex-col bg-warm rounded-2xl border border-stone overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 relative"
                    >
                      {/* Featured badge for first article */}
                      {idx === 0 && (
                        <div className="absolute top-0 left-0 right-0 z-10 bg-[#2F6BFF] text-white text-[9px] font-bold uppercase tracking-wider text-center py-1 px-3">
                          ⭐ Featured Article — displays large at top of blog page
                        </div>
                      )}

                      {/* Hero image */}
                      <div className={`relative overflow-hidden bg-neutral-200 flex-shrink-0 ${idx === 0 ? "h-48 mt-6" : "h-44"}`}>
                        <img
                          src={blog.heroImage || "/images/hero_slider_1.webp"}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {/* Category badge */}
                        <span
                          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[9px] font-bold uppercase tracking-wider"
                          style={{ background: catColor }}
                        >
                          {blog.category}
                        </span>
                        {/* Action buttons */}
                        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => openEditBlogModal(blog)}
                            className="w-7 h-7 rounded-lg bg-white/90 backdrop-blur-sm text-dark/80 hover:text-dark flex items-center justify-center cursor-pointer border-none shadow"
                            title="Edit Article"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(blog._id)}
                            className="w-7 h-7 rounded-lg bg-white/90 backdrop-blur-sm text-rose-600 hover:text-rose-800 flex items-center justify-center cursor-pointer border-none shadow"
                            title="Delete Article"
                          >
                            <Trash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Card body */}
                      <div className="p-4 flex-1 flex flex-col gap-2">
                        {/* Meta */}
                        <div className="flex items-center gap-2 text-[10px] text-dark/50 font-medium flex-wrap">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" style={{ color: catColor }} />
                            {blog.publishDate}
                          </span>
                          <span>•</span>
                          <span>{blog.readTime || "5 min read"}</span>
                          <span>•</span>
                          <span>By {blog.author || "Kioskra Team"}</span>
                        </div>

                        {/* Title */}
                        <h4 className="text-sm font-extrabold text-dark line-clamp-2 leading-snug">
                          {blog.title}
                        </h4>

                        {/* Excerpt */}
                        {blog.excerpt && (
                          <p className="text-[11px] text-dark/55 line-clamp-2 leading-relaxed">
                            {blog.excerpt}
                          </p>
                        )}

                        {/* Footer */}
                        <div className="mt-auto pt-3 border-t border-stone flex items-center justify-between">
                          <span className="text-[9px] font-mono text-dark/30 truncate max-w-[55%]">
                            /blog/{blog.slug || "—"}
                          </span>
                          <a
                            href={`/blog/${blog.slug}`}
                            target="_blank"
                            className="text-[10px] font-bold hover:underline"
                            style={{ color: catColor }}
                          >
                            Preview ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}


      {/* ==================================================== */}
      {/* 1. ADD PORTFOLIO PROJECT MODAL */}
      {/* ==================================================== */}

      {isProjectModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg bg-[#191A1A] border border-white/10 rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl animate-fade-in my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsProjectModalOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold mb-1">Create Portfolio Project</h3>
            <p className="text-xs text-white/60 mb-6">Register a completed design or turnkey booth in the catalog.</p>

            {actionError && (
              <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/25 text-red-400 text-xs font-semibold text-center mb-4">
                {actionError}
              </div>
            )}

            <form onSubmit={handleAddProject} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Project Title *</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="e.g. Voltas Smart Living Pavilion"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={newProject.clientName}
                    onChange={(e) => setNewProject({ ...newProject, clientName: e.target.value })}
                    placeholder="e.g. Voltas India"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Location *</label>
                  <input
                    type="text"
                    required
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                    placeholder="e.g. Pragati Maidan, Delhi"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Category *</label>
                <select
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                >
                  <option value="Custom Stalls">Custom Stalls</option>
                  <option value="Double Decker">Double Decker</option>
                  <option value="Turnkey Solutions">Turnkey Solutions</option>
                  <option value="3D Renders">3D Renders</option>
                </select>
              </div>

              {/* Cloudinary Drag and Drop Component */}
              <CloudinaryDropzone
                label="Project Image"
                value={newProject.featuredImage}
                onChange={(url) => setNewProject({ ...newProject, featuredImage: url })}
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionSubmitting || !newProject.featuredImage}
                  className="px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2F6BFF] hover:brightness-110 text-white border-none cursor-pointer disabled:opacity-50"
                >
                  {actionSubmitting ? "Creating..." : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* 2. EDIT PORTFOLIO PROJECT MODAL */}
      {/* ==================================================== */}
      {isEditProjectModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-lg bg-[#191A1A] border border-white/10 rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl animate-fade-in my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsEditProjectModalOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold mb-1">Edit Portfolio Project</h3>
            <p className="text-xs text-white/60 mb-6">Modify details of an existing portfolio entry.</p>

            {actionError && (
              <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/25 text-red-400 text-xs font-semibold text-center mb-4">
                {actionError}
              </div>
            )}

            <form onSubmit={handleEditProject} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Project Title *</label>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.clientName}
                    onChange={(e) => setEditingProject({ ...editingProject, clientName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Location *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.location}
                    onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Category *</label>
                <select
                  value={editingProject.category}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                >
                  <option value="Custom Stalls">Custom Stalls</option>
                  <option value="Double Decker">Double Decker</option>
                  <option value="Turnkey Solutions">Turnkey Solutions</option>
                  <option value="3D Renders">3D Renders</option>
                </select>
              </div>

              {/* Cloudinary Drag and Drop Component */}
              <CloudinaryDropzone
                label="Project Image"
                value={editingProject.featuredImage}
                onChange={(url) => setEditingProject({ ...editingProject, featuredImage: url })}
              />

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsEditProjectModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionSubmitting || !editingProject.featuredImage}
                  className="px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2F6BFF] hover:brightness-110 text-white border-none cursor-pointer disabled:opacity-50"
                >
                  {actionSubmitting ? "Saving..." : "Update Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* 3. ADD EXHIBITION EVENT MODAL */}
      {/* ==================================================== */}
      {isExhibitionModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#191A1A] border border-white/10 rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl overflow-y-auto max-h-[90vh] animate-fade-in">
            <button
              onClick={() => setIsExhibitionModalOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold mb-1">Create Exhibition Event</h3>
            <p className="text-xs text-white/60 mb-6">Register a new trade show on the exhibition calendar directory.</p>

            {actionError && (
              <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/25 text-red-400 text-xs font-semibold text-center mb-4">
                {actionError}
              </div>
            )}

            <form onSubmit={handleAddExhibition} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Exhibition Title *</label>
                  <input
                    type="text"
                    required
                    value={newExhibition.title}
                    onChange={(e) => setNewExhibition({ ...newExhibition, title: e.target.value })}
                    placeholder="e.g. Medicall 2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Subtitle</label>
                  <input
                    type="text"
                    value={newExhibition.subtitle}
                    onChange={(e) => setNewExhibition({ ...newExhibition, subtitle: e.target.value })}
                    placeholder="e.g. 38th Hospital Needs Expo"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Category *</label>
                  <select
                    value={newExhibition.category}
                    onChange={(e) => setNewExhibition({ ...newExhibition, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="Healthcare">Healthcare</option>
                    <option value="Clean energy">Clean energy</option>
                    <option value="Semiconductors">Semiconductors</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Technology">Technology</option>
                    <option value="Food">Food</option>
                    <option value="Automotive">Automotive</option>
                    <option value="Textiles">Textiles</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Print">Print</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Dates (e.g. 02-04) *</label>
                  <input
                    type="text"
                    required
                    value={newExhibition.dates}
                    onChange={(e) => setNewExhibition({ ...newExhibition, dates: e.target.value })}
                    placeholder="02-04"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Month & Year *</label>
                  <input
                    type="text"
                    required
                    value={newExhibition.monthYear}
                    onChange={(e) => setNewExhibition({ ...newExhibition, monthYear: e.target.value })}
                    placeholder="OCT 2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Short Venue Name *</label>
                  <input
                    type="text"
                    required
                    value={newExhibition.shortVenue}
                    onChange={(e) => setNewExhibition({ ...newExhibition, shortVenue: e.target.value })}
                    placeholder="e.g. Yashobhoomi"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Full Venue Location *</label>
                  <input
                    type="text"
                    required
                    value={newExhibition.venue}
                    onChange={(e) => setNewExhibition({ ...newExhibition, venue: e.target.value })}
                    placeholder="e.g. Yashobhoomi (IICC), Dwarka, New Delhi"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Halls Info</label>
                  <input
                    type="text"
                    value={newExhibition.halls}
                    onChange={(e) => setNewExhibition({ ...newExhibition, halls: e.target.value })}
                    placeholder="e.g. Hall 1, 2 & 3"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Official Website URL</label>
                  <input
                    type="url"
                    value={newExhibition.officialUrl}
                    onChange={(e) => setNewExhibition({ ...newExhibition, officialUrl: e.target.value })}
                    placeholder="https://example.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Logo Badge Style</label>
                  <select
                    value={newExhibition.logoType}
                    onChange={(e) => setNewExhibition({ ...newExhibition, logoType: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="mark">Mark / Circle</option>
                    <option value="word">Word / Text</option>
                    <option value="img">Image URL</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Badge Text / Abbreviation</label>
                  <input
                    type="text"
                    value={newExhibition.logoText}
                    onChange={(e) => setNewExhibition({ ...newExhibition, logoText: e.target.value })}
                    placeholder="e.g. MC"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Status</label>
                  <select
                    value={newExhibition.status}
                    onChange={(e) => setNewExhibition({ ...newExhibition, status: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Description</label>
                <textarea
                  rows={3}
                  value={newExhibition.description}
                  onChange={(e) => setNewExhibition({ ...newExhibition, description: e.target.value })}
                  placeholder="India's premier medical equipment and healthcare exhibition showcasing upcoming products and innovations."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF] resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsExhibitionModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionSubmitting || !newExhibition.title}
                  className="px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2F6BFF] hover:brightness-110 text-white border-none cursor-pointer disabled:opacity-50"
                >
                  {actionSubmitting ? "Publishing..." : "Save Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* 4. EDIT EXHIBITION EVENT MODAL */}
      {/* ==================================================== */}
      {isEditExhibitionModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#191A1A] border border-white/10 rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl overflow-y-auto max-h-[90vh] animate-fade-in">
            <button
              onClick={() => setIsEditExhibitionModalOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold mb-1">Edit Exhibition Event</h3>
            <p className="text-xs text-white/60 mb-6">Modify trade show details in the event directory.</p>

            {actionError && (
              <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/25 text-red-400 text-xs font-semibold text-center mb-4">
                {actionError}
              </div>
            )}

            <form onSubmit={handleEditExhibition} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Exhibition Title *</label>
                  <input
                    type="text"
                    required
                    value={editingExhibition.title}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, title: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Subtitle</label>
                  <input
                    type="text"
                    value={editingExhibition.subtitle}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, subtitle: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Category *</label>
                  <select
                    value={editingExhibition.category}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="Healthcare">Healthcare</option>
                    <option value="Clean energy">Clean energy</option>
                    <option value="Semiconductors">Semiconductors</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Technology">Technology</option>
                    <option value="Food">Food</option>
                    <option value="Automotive">Automotive</option>
                    <option value="Textiles">Textiles</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Print">Print</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Dates *</label>
                  <input
                    type="text"
                    required
                    value={editingExhibition.dates}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, dates: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Month & Year *</label>
                  <input
                    type="text"
                    required
                    value={editingExhibition.monthYear}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, monthYear: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Short Venue Name *</label>
                  <input
                    type="text"
                    required
                    value={editingExhibition.shortVenue}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, shortVenue: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Full Venue Location *</label>
                  <input
                    type="text"
                    required
                    value={editingExhibition.venue}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, venue: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Halls Info</label>
                  <input
                    type="text"
                    value={editingExhibition.halls}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, halls: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Official Website URL</label>
                  <input
                    type="url"
                    value={editingExhibition.officialUrl}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, officialUrl: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Logo Badge Style</label>
                  <select
                    value={editingExhibition.logoType}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, logoType: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="mark">Mark / Circle</option>
                    <option value="word">Word / Text</option>
                    <option value="img">Image URL</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Badge Text / Abbreviation</label>
                  <input
                    type="text"
                    value={editingExhibition.logoText}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, logoText: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Status</label>
                  <select
                    value={editingExhibition.status}
                    onChange={(e) => setEditingExhibition({ ...editingExhibition, status: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Description</label>
                <textarea
                  rows={3}
                  value={editingExhibition.description}
                  onChange={(e) => setEditingExhibition({ ...editingExhibition, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF] resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsEditExhibitionModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionSubmitting || !editingExhibition.title}
                  className="px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2F6BFF] hover:brightness-110 text-white border-none cursor-pointer disabled:opacity-50"
                >
                  {actionSubmitting ? "Saving..." : "Update Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* 5. ADD BLOG POST ARTICLE MODAL */}
      {/* ==================================================== */}
      {isBlogModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#191A1A] border border-white/10 rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl my-8 max-h-[90vh] overflow-y-auto animate-fade-in">
            <button
              onClick={() => setIsBlogModalOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold mb-1">Publish Blog Article</h3>
            <p className="text-xs text-white/60 mb-6">Create an SEO-optimized blog guide for exhibition clients.</p>

            {actionError && (
              <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/25 text-red-400 text-xs font-semibold text-center mb-4">
                {actionError}
              </div>
            )}

            <form onSubmit={handleAddBlog} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Article Title *</label>
                <input
                  type="text"
                  required
                  value={newBlog.title}
                  onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                  placeholder="e.g. 10 Stall Design Secrets for Pragati Maidan 2026"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Category *</label>
                  <select
                    value={newBlog.category}
                    onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="Exhibitor Guides">Exhibitor Guides</option>
                    <option value="Cost Guide">Cost Guide</option>
                    <option value="Design Tips">Design Tips</option>
                    <option value="Planning">Planning</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Clean energy">Clean energy</option>
                    <option value="Semiconductors">Semiconductors</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Technology">Technology</option>
                    <option value="Food">Food</option>
                    <option value="Automotive">Automotive</option>
                    <option value="Textiles">Textiles</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Print">Print</option>
                    <option value="Trade">Trade</option>
                    <option value="Books">Books</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Packaging">Packaging</option>
                    <option value="Pharma">Pharma</option>
                    <option value="Smart Cities">Smart Cities</option>
                    <option value="Safety">Safety</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Read Time *</label>
                  <input
                    type="text"
                    required
                    value={newBlog.readTime}
                    onChange={(e) => setNewBlog({ ...newBlog, readTime: e.target.value })}
                    placeholder="e.g. 8 min read"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Author *</label>
                  <input
                    type="text"
                    required
                    value={newBlog.author}
                    onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
                    placeholder="e.g. Kioskra Team"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              {/* Cloudinary Drag & Drop */}
              <CloudinaryDropzone
                label="Article Hero Image"
                value={newBlog.heroImage}
                onChange={(url) => setNewBlog({ ...newBlog, heroImage: url })}
              />

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Article Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  value={newBlog.excerpt}
                  onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                  placeholder="Short summary displayed on blog catalog cards..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF] resize-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Article Content (Visual Rich Text Editor) *</label>
                <RichTextEditor
                  value={newBlog.contentHtml}
                  onChange={(val) => setNewBlog({ ...newBlog, contentHtml: val })}
                  placeholder="Write formatted article content (Headings, Bold, Lists, Links)..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsBlogModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionSubmitting || !newBlog.heroImage}
                  className="px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2F6BFF] hover:brightness-110 text-white border-none cursor-pointer disabled:opacity-50"
                >
                  {actionSubmitting ? "Publishing..." : "Save Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* 6. EDIT BLOG POST ARTICLE MODAL */}
      {/* ==================================================== */}
      {isEditBlogModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#191A1A] border border-white/10 rounded-3xl p-6 sm:p-8 text-white relative shadow-2xl my-8 max-h-[90vh] overflow-y-auto animate-fade-in">
            <button
              onClick={() => setIsEditBlogModalOpen(false)}
              className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors border-none bg-transparent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold mb-1">Edit Blog Article</h3>
            <p className="text-xs text-white/60 mb-6">Modify article content, metadata, or Cloudinary cover image.</p>

            {actionError && (
              <div className="p-3 rounded-lg bg-red-950/50 border border-red-500/25 text-red-400 text-xs font-semibold text-center mb-4">
                {actionError}
              </div>
            )}

            <form onSubmit={handleEditBlog} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Article Title *</label>
                <input
                  type="text"
                  required
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Category *</label>
                  <select
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#191A1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  >
                    <option value="Exhibitor Guides">Exhibitor Guides</option>
                    <option value="Cost Guide">Cost Guide</option>
                    <option value="Design Tips">Design Tips</option>
                    <option value="Planning">Planning</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Clean energy">Clean energy</option>
                    <option value="Semiconductors">Semiconductors</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Wellness">Wellness</option>
                    <option value="Technology">Technology</option>
                    <option value="Food">Food</option>
                    <option value="Automotive">Automotive</option>
                    <option value="Textiles">Textiles</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Print">Print</option>
                    <option value="Trade">Trade</option>
                    <option value="Books">Books</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Packaging">Packaging</option>
                    <option value="Pharma">Pharma</option>
                    <option value="Smart Cities">Smart Cities</option>
                    <option value="Safety">Safety</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Read Time *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.readTime}
                    onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Author *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.author}
                    onChange={(e) => setEditingBlog({ ...editingBlog, author: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF]"
                  />
                </div>
              </div>

              {/* Cloudinary Drag & Drop */}
              <CloudinaryDropzone
                label="Article Hero Image"
                value={editingBlog.heroImage}
                onChange={(url) => setEditingBlog({ ...editingBlog, heroImage: url })}
              />

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Article Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-[#2F6BFF] resize-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-white/80">Article Content (Visual Rich Text Editor) *</label>
                <RichTextEditor
                  value={editingBlog.contentHtml}
                  onChange={(val) => setEditingBlog({ ...editingBlog, contentHtml: val })}
                  placeholder="Write formatted article content (Headings, Bold, Lists, Links)..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsEditBlogModalOpen(false)}
                  className="px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white border-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionSubmitting || !editingBlog.heroImage}
                  className="px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2F6BFF] hover:brightness-110 text-white border-none cursor-pointer disabled:opacity-50"
                >
                  {actionSubmitting ? "Saving..." : "Update Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
