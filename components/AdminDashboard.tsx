// Protected Admin Dashboard for managing Leads (search, filter, status, notes, CSV) and Products.
"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/validation";

export interface AdminLeadRow {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  property_type: string | null;
  area: string | null;
  need: string;
  timing: string | null;
  message: string | null;
  signedPhotoUrls: string[];
  source: string | null;
  utm_source: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  status: LeadStatus;
  notes: string;
}

export interface AdminProductRow {
  id: string;
  name: string;
  category: "curtains" | "sofas";
  slug: string;
  edition: string;
  starting_price_label: string;
  description: string;
  is_active: boolean;
}

interface AdminDashboardProps {
  adminEmail: string;
  initialLeads: AdminLeadRow[];
  initialProducts: AdminProductRow[];
}

function escapeCsvCell(value: string | null | undefined): string {
  const str = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminDashboard({
  adminEmail,
  initialLeads,
  initialProducts,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<"leads" | "products">("leads");
  const [leads, setLeads] = useState<AdminLeadRow[]>(initialLeads);
  const [products, setProducts] = useState<AdminProductRow[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [feedback, setFeedback] = useState("");

  // New Product form state
  const [prodName, setProdName] = useState("");
  const [prodCategory, setProdCategory] = useState<"curtains" | "sofas">("curtains");
  const [prodSlug, setProdSlug] = useState("");
  const [prodEdition, setProdEdition] = useState("Custom & Ready-Made");
  const [prodPrice, setProdPrice] = useState("Starting from AED [EDIT ME]");
  const [prodDesc, setProdDesc] = useState("");
  const [prodPhoto, setProdPhoto] = useState<File | null>(null);
  const [creatingProduct, setCreatingProduct] = useState(false);

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        (lead.area ?? "").toLowerCase().includes(q) ||
        lead.need.toLowerCase().includes(q)
      );
    });
  }, [leads, search, statusFilter]);

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  async function handleUpdateLead(
    id: string,
    patch: { status?: LeadStatus; notes?: string }
  ) {
    setFeedback("");
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });

    if (!res.ok) {
      setFeedback("Failed to update lead.");
      return;
    }

    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...patch } : l))
    );
    setFeedback("Lead updated.");
  }

  function handleExportCsv() {
    const headers = [
      "Created At",
      "Name",
      "Phone",
      "Email",
      "Need",
      "Property Type",
      "Area",
      "Timing",
      "Status",
      "Source",
      "UTM Source",
      "UTM Campaign",
      "Notes",
    ];
    const rows = filteredLeads.map((l) =>
      [
        escapeCsvCell(l.created_at),
        escapeCsvCell(l.name),
        escapeCsvCell(l.phone),
        escapeCsvCell(l.email),
        escapeCsvCell(l.need),
        escapeCsvCell(l.property_type),
        escapeCsvCell(l.area),
        escapeCsvCell(l.timing),
        escapeCsvCell(l.status),
        escapeCsvCell(l.source),
        escapeCsvCell(l.utm_source),
        escapeCsvCell(l.utm_campaign),
        escapeCsvCell(l.notes),
      ].join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `casa-luxe-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCreateProduct(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCreatingProduct(true);
    setFeedback("");

    try {
      const fd = new FormData();
      fd.append("name", prodName);
      fd.append("category", prodCategory);
      fd.append("slug", prodSlug);
      fd.append("edition", prodEdition);
      fd.append("starting_price_label", prodPrice);
      fd.append("description", prodDesc);
      if (prodPhoto) {
        fd.append("photo", prodPhoto);
      }

      const res = await fetch("/api/admin/products", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as {
        product?: AdminProductRow;
        error?: string;
      };
      if (!res.ok || !json.product) {
        setFeedback(json.error ?? "Unable to create product.");
        return;
      }

      setProducts((prev) => [json.product!, ...prev]);
      setProdName("");
      setProdSlug("");
      setProdDesc("");
      setProdPhoto(null);
      setFeedback("Product created.");
    } finally {
      setCreatingProduct(false);
    }
  }

  async function handleUpdateProduct(
    id: string,
    patch: Partial<AdminProductRow>
  ) {
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      setFeedback("Failed to update product.");
      return;
    }
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
    setFeedback("Product updated.");
  }

  async function handleDeleteProduct(id: string) {
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      setFeedback("Failed to delete product.");
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setFeedback("Product deleted.");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D6CDBF] pb-6">
        <div>
          <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
            Signed in as {adminEmail}
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl uppercase tracking-[0.04em] text-[#0A0A0A]">
            Casa Luxe Admin
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTab("leads")}
            className={`px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] border cursor-pointer rounded-none ${
              tab === "leads"
                ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                : "bg-white text-[#0A0A0A] border-[#D6CDBF]"
            }`}
          >
            Leads ({leads.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("products")}
            className={`px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] border cursor-pointer rounded-none ${
              tab === "products"
                ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                : "bg-white text-[#0A0A0A] border-[#D6CDBF]"
            }`}
          >
            Products ({products.length})
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="px-4 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] border border-[#0A0A0A]/30 text-[#6A6A6A] hover:text-[#0A0A0A] cursor-pointer rounded-none"
          >
            Sign Out
          </button>
        </div>
      </div>

      {feedback && (
        <p className="mt-4 text-xs font-light text-[#9A7B4F]">{feedback}</p>
      )}

      {/* LEADS TAB */}
      {tab === "leads" && (
        <div className="mt-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-end mb-8">
            <div className="flex-1 max-w-sm">
              <label
                htmlFor="lead-search"
                className="block text-[10px] font-light uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Search Leads
              </label>
              <input
                id="lead-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name, phone, area, need..."
                className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none rounded-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter leads by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-[#D6CDBF] bg-white px-4 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] rounded-none"
              >
                <option value="all">All Statuses</option>
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleExportCsv}
                className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-5 py-2.5 text-[11px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors cursor-pointer rounded-none"
              >
                Export CSV
              </button>
            </div>
          </div>

          {filteredLeads.length === 0 ? (
            <p className="text-sm font-light text-[#6A6A6A] py-12">
              No leads match your current filter.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredLeads.map((lead) => {
                const waDigits = lead.phone.replace(/[^\d]/g, "");
                return (
                  <div
                    key={lead.id}
                    className="bg-[#EBE5DB] border border-[#D6CDBF] p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-light uppercase tracking-[0.14em] text-[#9A7B4F]">
                          {new Date(lead.created_at).toLocaleString()} —{" "}
                          {lead.need}
                          {lead.property_type ? ` (${lead.property_type})` : ""}
                        </p>
                        <h2 className="mt-1 font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
                          {lead.name}
                        </h2>
                        <p className="mt-1 text-xs font-light text-[#6A6A6A]">
                          {lead.area || "Area not specified"}
                          {lead.timing ? ` • ${lead.timing}` : ""}
                          {lead.source ? ` • Page: ${lead.source}` : ""}
                          {lead.utm_source ? ` • UTM: ${lead.utm_source}` : ""}
                        </p>
                        {lead.message && (
                          <p className="mt-2 text-xs font-light text-[#0A0A0A]">
                            &ldquo;{lead.message}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={`tel:${lead.phone}`}
                          className="border border-[#0A0A0A] px-3.5 py-2 text-[10px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors rounded-none"
                        >
                          Call {lead.phone}
                        </a>
                        <a
                          href={`https://wa.me/${waDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#0A0A0A] text-white border border-[#0A0A0A] px-3.5 py-2 text-[10px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors rounded-none"
                        >
                          WhatsApp
                        </a>
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) =>
                            handleUpdateLead(lead.id, {
                              status: e.target.value as LeadStatus,
                            })
                          }
                          className="border border-[#0A0A0A]/40 bg-white px-3 py-2 text-[10px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] rounded-none"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {lead.signedPhotoUrls.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {lead.signedPhotoUrls.map((url, idx) => (
                          <a
                            key={url}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-[#D6CDBF] bg-white px-3 py-1.5 text-[10px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] hover:border-[#0A0A0A]"
                          >
                            Photo {idx + 1}
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#D6CDBF]">
                      <input
                        type="text"
                        aria-label={`Notes for ${lead.name}`}
                        value={lead.notes}
                        onChange={(e) =>
                          setLeads((prev) =>
                            prev.map((item) =>
                              item.id === lead.id
                                ? { ...item, notes: e.target.value }
                                : item
                            )
                          )
                        }
                        placeholder="Add internal notes..."
                        className="flex-1 border-0 border-b border-[#0A0A0A]/25 bg-transparent py-1.5 text-xs font-light text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none rounded-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateLead(lead.id, { notes: lead.notes })
                        }
                        className="border border-[#0A0A0A] px-4 py-1.5 text-[10px] font-light uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer rounded-none"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* PRODUCTS TAB */}
      {tab === "products" && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <form
            onSubmit={handleCreateProduct}
            className="lg:col-span-5 bg-[#EBE5DB] border border-[#D6CDBF] p-6 space-y-5 h-fit"
          >
            <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#0A0A0A]">
              Add Product
            </h2>
            <div>
              <label
                htmlFor="prod-name"
                className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Name *
              </label>
              <input
                id="prod-name"
                type="text"
                required
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light focus:border-[#0A0A0A] focus:outline-none rounded-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="prod-cat"
                  className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  Category
                </label>
                <select
                  id="prod-cat"
                  value={prodCategory}
                  onChange={(e) =>
                    setProdCategory(e.target.value as "curtains" | "sofas")
                  }
                  className="mt-1 w-full border border-[#D6CDBF] bg-white px-3 py-2 text-xs font-light rounded-none"
                >
                  <option value="curtains">Curtains</option>
                  <option value="sofas">Sofas</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="prod-slug"
                  className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
                >
                  Slug *
                </label>
                <input
                  id="prod-slug"
                  type="text"
                  required
                  value={prodSlug}
                  onChange={(e) => setProdSlug(e.target.value)}
                  placeholder="wave-sheer-01"
                  className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light focus:border-[#0A0A0A] focus:outline-none rounded-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="prod-edition"
                className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Edition
              </label>
              <input
                id="prod-edition"
                type="text"
                value={prodEdition}
                onChange={(e) => setProdEdition(e.target.value)}
                className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light focus:border-[#0A0A0A] focus:outline-none rounded-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-price"
                className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Starting Price Label
              </label>
              <input
                id="prod-price"
                type="text"
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light focus:border-[#0A0A0A] focus:outline-none rounded-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-desc"
                className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Description
              </label>
              <input
                id="prod-desc"
                type="text"
                value={prodDesc}
                onChange={(e) => setProdDesc(e.target.value)}
                className="mt-1 w-full border-0 border-b border-[#0A0A0A]/30 bg-transparent py-2 text-sm font-light focus:border-[#0A0A0A] focus:outline-none rounded-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-photo"
                className="block text-[10px] uppercase tracking-[0.14em] text-[#6A6A6A]"
              >
                Product Photo (Optional)
              </label>
              <input
                id="prod-photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setProdPhoto(e.target.files?.[0] ?? null)}
                className="mt-2 block w-full text-xs font-light text-[#6A6A6A]"
              />
            </div>

            <button
              type="submit"
              disabled={creatingProduct}
              className="w-full bg-[#0A0A0A] text-white border border-[#0A0A0A] py-3.5 text-[11px] font-light uppercase tracking-[0.14em] hover:bg-transparent hover:text-[#0A0A0A] transition-colors cursor-pointer rounded-none"
            >
              {creatingProduct ? "Saving..." : "Add Product"}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {products.length === 0 ? (
              <p className="text-sm font-light text-[#6A6A6A]">
                No database products yet. Add your first product on the left.
              </p>
            ) : (
              products.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white border border-[#D6CDBF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A7B4F]">
                      {prod.category} • {prod.slug}
                    </p>
                    <h3 className="mt-1 font-serif text-xl uppercase text-[#0A0A0A]">
                      {prod.name}
                    </h3>
                    <p className="mt-1 text-xs font-light text-[#6A6A6A]">
                      {prod.starting_price_label}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateProduct(prod.id, {
                          is_active: !prod.is_active,
                        })
                      }
                      className="border border-[#D6CDBF] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#0A0A0A] cursor-pointer rounded-none"
                    >
                      {prod.is_active ? "Active" : "Hidden"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="border border-[#0A0A0A] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white cursor-pointer rounded-none"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
