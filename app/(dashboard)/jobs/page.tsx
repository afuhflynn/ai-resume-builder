"use client";

import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { Briefcase, Plus, Search, Calendar, MapPin, DollarSign, Users, FileText, Trash2, Pencil, Building } from "lucide-react";
import Link from "next/link";

interface JobContact {
  id: string;
  name: string;
  role?: string;
  email?: string;
  phone?: string;
}

interface JobApplication {
  id: string;
  company: string;
  position: string;
  status: string;
  priority: string | null;
  location: string | null;
  salaryRange: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string | null;
  notes: string | null;
  contacts: JobContact[];
  interviewDate: string | null;
  appliedDate: string;
  updatedAt: string;
  resume?: { id: string; title: string; thumbnailUrl?: string | null } | null;
}

const STATUSES = ["Applied", "Interviewing", "Offer", "Rejected", "Accepted", "Withdrawn"] as const;
const PRIORITIES = ["Low", "Medium", "High"] as const;
const STATUS_COLORS: Record<string, string> = {
  Applied: "bg-slate-100 text-slate-700 border-slate-200",
  Interviewing: "bg-blue-100 text-blue-700 border-blue-200",
  Offer: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
  Accepted: "bg-green-100 text-green-700 border-green-200",
  Withdrawn: "bg-zinc-100 text-zinc-700 border-zinc-200",
};
const PRIORITY_COLORS: Record<string, string> = {
  Low: "bg-gray-100 text-gray-600",
  Medium: "bg-amber-100 text-amber-700",
  High: "bg-red-100 text-red-700",
};

async function fetchJobs(params: { q?: string; status?: string; priority?: string; page?: number; limit?: number }) {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.status) sp.set("status", params.status);
  if (params.priority) sp.set("priority", params.priority);
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  const res = await fetch(`/api/job-applications?${sp.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
}

export default function JobsPage() {
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<JobApplication | null>(null);
  const [form, setForm] = useState({
    company: "",
    position: "",
    status: "Applied",
    priority: "Medium",
    location: "",
    salaryMin: "",
    salaryMax: "",
    currency: "USD",
    notes: "",
    resumeId: "",
    interviewDate: "",
    contacts: [] as JobContact[],
  });

  const queryClient = useQueryClient();

  const { data, isPending } = useQuery({
    queryKey: ["job-applications", q, statusFilter, priorityFilter],
    queryFn: () =>
      fetchJobs({
        q: q || undefined,
        status: statusFilter !== "all" ? statusFilter : undefined,
        priority: priorityFilter !== "all" ? priorityFilter : undefined,
        limit: 100,
      }),
  });

  const jobs: JobApplication[] = data?.data || [];

  const grouped = useMemo(() => {
    const g: Record<string, JobApplication[]> = {};
    STATUSES.forEach((s) => (g[s] = []));
    jobs.forEach((j) => {
      if (!g[j.status]) g[j.status] = [];
      g[j.status].push(j);
    });
    return g;
  }, [jobs]);

  const createMutation = useMutation({
    mutationFn: async (payload: any) => {
      const res = await fetch("/api/job-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to create");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job-applications"] });
      toast.success("Application added");
      setDialogOpen(false);
      resetForm();
    },
    onError: (e: any) => toast.error(e.message || "Failed"),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: any }) => {
      const res = await fetch(`/api/job-applications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to update");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job-applications"] });
      toast.success("Application updated");
      setDialogOpen(false);
      setEditing(null);
      resetForm();
    },
    onError: (e: any) => toast.error(e.message),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/job-applications/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job-applications"] });
      toast.success("Deleted");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const resetForm = () => {
    setForm({
      company: "",
      position: "",
      status: "Applied",
      priority: "Medium",
      location: "",
      salaryMin: "",
      salaryMax: "",
      currency: "USD",
      notes: "",
      resumeId: "",
      interviewDate: "",
      contacts: [],
    });
    setEditing(null);
  };

  const openEdit = (job: JobApplication) => {
    setEditing(job);
    setForm({
      company: job.company,
      position: job.position,
      status: job.status,
      priority: job.priority || "Medium",
      location: job.location || "",
      salaryMin: job.salaryMin ? String(job.salaryMin) : "",
      salaryMax: job.salaryMax ? String(job.salaryMax) : "",
      currency: job.currency || "USD",
      notes: job.notes || "",
      resumeId: job.resume?.id || "",
      interviewDate: job.interviewDate ? job.interviewDate.slice(0, 10) : "",
      contacts: job.contacts || [],
    });
    setDialogOpen(true);
  };

  const openCreate = () => {
    resetForm();
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!form.company || !form.position) {
      toast.error("Company and position required");
      return;
    }
    const payload = {
      company: form.company,
      position: form.position,
      status: form.status,
      priority: form.priority,
      location: form.location || null,
      salaryMin: form.salaryMin ? parseInt(form.salaryMin) : null,
      salaryMax: form.salaryMax ? parseInt(form.salaryMax) : null,
      salaryRange: form.salaryMin && form.salaryMax ? `$${form.salaryMin}-$${form.salaryMax}` : null,
      currency: form.currency,
      notes: form.notes || null,
      resumeId: form.resumeId || null,
      interviewDate: form.interviewDate || null,
      contacts: form.contacts,
    };
    if (editing) updateMutation.mutate({ id: editing.id, payload });
    else createMutation.mutate(payload);
  };

  const addContact = () => {
    setForm((f) => ({
      ...f,
      contacts: [...f.contacts, { id: crypto.randomUUID(), name: "", role: "", email: "", phone: "" }],
    }));
  };

  const updateContact = (id: string, patch: Partial<JobContact>) => {
    setForm((f) => ({
      ...f,
      contacts: f.contacts.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const removeContact = (id: string) => {
    setForm((f) => ({ ...f, contacts: f.contacts.filter((c) => c.id !== id) }));
  };

  return (
    <div className="space-y-6 p-4 lg:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Briefcase className="h-7 w-7 text-primary" />
            Job Tracker
          </h1>
          <p className="text-muted-foreground">
            Track applications pipeline: Applied → Interviewing → Offer → Rejected → Accepted → Withdrawn
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant={viewMode === "kanban" ? "default" : "outline"} size="sm" onClick={() => setViewMode("kanban")}>
            Kanban
          </Button>
          <Button variant={viewMode === "table" ? "default" : "outline"} size="sm" onClick={() => setViewMode("table")}>
            Table
          </Button>
          <Button onClick={openCreate} className="gap-2">
            <Plus className="h-4 w-4" /> Add Application
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-6">
        {STATUSES.map((s) => (
          <Card key={s} className="hover:shadow-sm transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs uppercase tracking-wider flex items-center justify-between">
                {s}
                <Badge variant="outline" className={`text-[10px] ${STATUS_COLORS[s]}`}>
                  {grouped[s]?.length || 0}
                </Badge>
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search company, position, location..." className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            {PRIORITIES.map((p) => (
              <SelectItem key={p} value={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isPending ? (
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      ) : viewMode === "kanban" ? (
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {STATUSES.map((status) => (
            <div key={status} className="bg-muted/40 rounded-lg border flex flex-col min-h-[400px]">
              <div className="p-3 border-b bg-background rounded-t-lg flex items-center justify-between">
                <h3 className="text-sm font-semibold">{status}</h3>
                <Badge variant="secondary" className="text-[10px]">
                  {grouped[status]?.length || 0}
                </Badge>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-2 space-y-3">
                  {(grouped[status] || []).map((job) => (
                    <Card key={job.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                      <CardHeader className="p-3 pb-2">
                        <CardTitle className="text-sm flex items-start justify-between gap-2">
                          <span className="flex items-center gap-1 truncate">
                            <Building className="h-3 w-3 shrink-0" />
                            {job.company}
                          </span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${PRIORITY_COLORS[job.priority || "Medium"]}`}>{job.priority}</span>
                        </CardTitle>
                        <CardDescription className="text-xs truncate">{job.position}</CardDescription>
                      </CardHeader>
                      <CardContent className="p-3 pt-0 space-y-2">
                        {job.location && (
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {job.location}
                          </div>
                        )}
                        {(job.salaryRange || job.salaryMin) && (
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-3 w-3" /> {job.salaryRange || `$${job.salaryMin}${job.salaryMax ? `-$${job.salaryMax}` : ""}`}
                          </div>
                        )}
                        {job.interviewDate && (
                          <div className="text-[11px] text-blue-600 flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Interview {new Date(job.interviewDate).toLocaleDateString()}
                          </div>
                        )}
                        {job.contacts?.length > 0 && (
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                            <Users className="h-3 w-3" /> {job.contacts.length} contacts
                          </div>
                        )}
                        {job.resume && (
                          <div className="text-[11px] flex items-center gap-1">
                            <FileText className="h-3 w-3" /> {job.resume.title}
                          </div>
                        )}
                        <div className="text-[10px] text-muted-foreground">
                          {formatDistanceToNow(new Date(job.updatedAt), { addSuffix: true })}
                        </div>
                        <div className="flex gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => openEdit(job)}>
                            <Pencil className="h-3 w-3" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => deleteMutation.mutate(job.id)}>
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {grouped[status]?.length === 0 && (
                    <div className="text-center py-8 text-xs text-muted-foreground border-2 border-dashed rounded-lg">No {status}</div>
                  )}
                </div>
                <ScrollBar />
              </ScrollArea>
            </div>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="text-left p-3 font-medium">Company</th>
                    <th className="text-left p-3 font-medium">Position</th>
                    <th className="text-left p-3 font-medium">Status</th>
                    <th className="text-left p-3 font-medium">Priority</th>
                    <th className="text-left p-3 font-medium">Location</th>
                    <th className="text-left p-3 font-medium">Salary</th>
                    <th className="text-left p-3 font-medium">Applied</th>
                    <th className="text-left p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id} className="border-t hover:bg-muted/30">
                      <td className="p-3 font-medium">{job.company}</td>
                      <td className="p-3">{job.position}</td>
                      <td className="p-3">
                        <Badge variant="outline" className={`text-[10px] ${STATUS_COLORS[job.status]}`}>
                          {job.status}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <Badge className={`text-[10px] ${PRIORITY_COLORS[job.priority || "Medium"]}`}>{job.priority}</Badge>
                      </td>
                      <td className="p-3 text-xs">{job.location}</td>
                      <td className="p-3 text-xs">{job.salaryRange}</td>
                      <td className="p-3 text-xs">{new Date(job.appliedDate).toLocaleDateString()}</td>
                      <td className="p-3 flex gap-1">
                        <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => openEdit(job)}>
                          <Pencil className="h-3 w-3" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => deleteMutation.mutate(job.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={(o) => !o && (setDialogOpen(false), resetForm())}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Application" : "Add Job Application"}</DialogTitle>
            <DialogDescription>Full tracker with contacts, salary, notes, resume link – per Q5</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Company *</Label>
                <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="e.g. Linear" />
              </div>
              <div className="space-y-1">
                <Label>Position *</Label>
                <Input value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="e.g. Senior Designer" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Priority</Label>
                <Select value={form.priority} onValueChange={(v) => setForm({ ...form, priority: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRIORITIES.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Location</Label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="San Francisco, Remote" />
              </div>
              <div className="space-y-1">
                <Label>Interview Date</Label>
                <Input type="date" value={form.interviewDate} onChange={(e) => setForm({ ...form, interviewDate: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label>Salary Min</Label>
                <Input type="number" value={form.salaryMin} onChange={(e) => setForm({ ...form, salaryMin: e.target.value })} placeholder="80000" />
              </div>
              <div className="space-y-1">
                <Label>Salary Max</Label>
                <Input type="number" value={form.salaryMax} onChange={(e) => setForm({ ...form, salaryMax: e.target.value })} placeholder="120000" />
              </div>
              <div className="space-y-1">
                <Label>Currency</Label>
                <Input value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} placeholder="USD" />
              </div>
            </div>
            <div className="space-y-1">
              <Label>Linked Resume (optional)</Label>
              <Input value={form.resumeId} onChange={(e) => setForm({ ...form, resumeId: e.target.value })} placeholder="Resume ID – link your tailored resume" />
              <p className="text-[11px] text-muted-foreground">Link a resume you used for this application</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Contacts – hiring manager, recruiter, referrals</Label>
                <Button type="button" variant="outline" size="sm" onClick={addContact} className="h-7 text-xs">
                  <Plus className="h-3 w-3 mr-1" /> Add Contact
                </Button>
              </div>
              {form.contacts.map((c) => (
                <div key={c.id} className="grid grid-cols-12 gap-2 border p-2 rounded-lg">
                  <div className="col-span-3">
                    <Input placeholder="Name" value={c.name} onChange={(e) => updateContact(c.id, { name: e.target.value })} className="h-8 text-xs" />
                  </div>
                  <div className="col-span-3">
                    <Input placeholder="Role" value={c.role || ""} onChange={(e) => updateContact(c.id, { role: e.target.value })} className="h-8 text-xs" />
                  </div>
                  <div className="col-span-4">
                    <Input placeholder="Email" value={c.email || ""} onChange={(e) => updateContact(c.id, { email: e.target.value })} className="h-8 text-xs" />
                  </div>
                  <div className="col-span-2 flex gap-1">
                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeContact(c.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
              {form.contacts.length === 0 && <p className="text-xs text-muted-foreground">No contacts added – track hiring managers for follow-up</p>}
            </div>
            <div className="space-y-1">
              <Label>Notes – interview prep, salary negotiation, etc</Label>
              <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notes, interview questions, salary notes, follow-up reminders..." rows={4} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => (setDialogOpen(false), resetForm())}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={createMutation.isPending || updateMutation.isPending}>
              {editing ? "Update" : "Add"} Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
