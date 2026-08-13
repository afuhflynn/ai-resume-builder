// hooks to communicate with the api
// using tanstack query for caching and mutations

import { api } from "@/lib/api-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { trackResumeAction } from "@/lib/analytics";

export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => api.user.get(id),
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    retry: 1,
    retryDelay: 1000,
  });
}

export function useUpdateUser(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => api.user.updateProfile(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user", id] });
    },
  });
}

export function useUpdateUserPassword(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => api.user.updatePassword(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user", id] });
    },
  });
}

export function useUpdateUserAvatar(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => api.user.updateAvatar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user", id] });
    },
  });
}

export function useResumes(page: number, limit: number) {
  return useQuery({
    queryKey: ["resumes", page, limit],
    queryFn: () => api.resume.getAll({ page, limit }),
    staleTime: 5 * 60 * 1000, // 5 minutes – shorter for freshness
    gcTime: 10 * 60 * 1000, // 10 minutes – gc > stale to avoid premature eviction
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    retry: 1,
    retryDelay: 1000,
  });
}

export function useResume(id: string) {
  return useQuery({
    queryKey: ["resume", id],
    queryFn: () => api.resume.getById(id),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    retry: 1,
    retryDelay: 1000,
    enabled: !!id, // Only fetch if id exists
  });
}

export function useUpdateResume(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => api.resume.update({ id, data }),
    // Optimistic update for instant UI feedback
    onMutate: async (newData) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["resume", id] });

      // Snapshot previous value
      const previousResume = queryClient.getQueryData(["resume", id]);

      // Optimistically update to the new value
      queryClient.setQueryData(["resume", id], (old: any) => ({
        ...old,
        ...newData,
      }));

      return { previousResume };
    },
    onError: (err, newData, context) => {
      // Rollback on error
      if (context?.previousResume) {
        queryClient.setQueryData(["resume", id], context.previousResume);
      }
      toast.error(`Failed to update resume: ${err?.message}`);
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["resume", id] });
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
    },
  });
}

export function useTemplates() {
  return useQuery({
    queryKey: ["templates"],
    queryFn: () => api.template.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutes – was 24h, too stale for seed changes
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    retry: 2,
    retryDelay: 1000,
  });
}

export function useDeleteResume({
  page,
  limit,
}: {
  page: number;
  limit: number;
}) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["delete-resume", page, limit],
    mutationFn: (id: string) => api.resume.delete({ id }),
    retry: 1,
    retryDelay: 1000,
    onMutate: async (id) => {
      const prevResumes = queryClient.getQueryData<ResumesMetadata>([
        "resumes",
        page,
        limit,
      ]);
      queryClient.setQueryData(
        ["resumes", page, limit],
        (old: ResumesMetadata) => ({
          ...old,
          data: old.data.filter((resume) => resume.id !== id),
        })
      );
      return { prevResumes };
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes", page, limit] });
    },
    onError: (err, _, context) => {
      toast.error(`An error occurred deleting resume: ${err?.message}`);
      if (context?.prevResumes) {
        queryClient.setQueryData(["resumes", page, limit], context.prevResumes);
      }
    },
    onSuccess: (_data, id) => {
      toast.success("Resume deleted successfully");
      trackResumeAction({ name: "resume_deleted", props: { resumeId: id } });
    },
  });
}

export function useCreateResume() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-resume"],
    mutationFn: (data: any) => api.resume.create(data),
    retry: 1,
    retryDelay: 1000,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
    },
    onError: (err) => {
      toast.error(`An error occurred creating resume: ${err?.message}`);
    },
    onSuccess: (data) => {
      toast.success("Resume created successfully");
      const id = (data as any)?.id || (data as any)?.resumeId || (data as any)?.resume?.id;
      trackResumeAction({
        name: "resume_created",
        props: { resumeId: id, templateId: (data as any)?.templateId },
      });
      if (id) router.push(`/editor/${id}`);
    },
  });
}

export function useImportCreateResume() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-resume"],
    mutationFn: async (payload: any) => {
      // Support both { data: FormData } wrapper and direct FormData
      const formData = payload?.data instanceof FormData ? payload.data : payload instanceof FormData ? payload : payload?.data;
      if (formData instanceof FormData) {
        const res = await fetch("/api/resumes/import", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "Failed to import resume");
        }
        return res.json();
      }
      // Fallback to api-client for non-FormData
      return api.resume.importCreate(payload);
    },
    retry: 1,
    retryDelay: 1000,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
    },
    onError: (err) => {
      toast.error(`An error occurred creating resume: ${err?.message}`);
    },
    onSuccess: (data) => {
      toast.success("Resume created successfully");
      const id = (data as any)?.id || (data as any)?.resumeId || (data as any)?.resume?.id;
      trackResumeAction({
        name: "resume_created",
        props: { resumeId: id, source: "import" },
      });
      if (id) router.push(`/editor/${id}`);
    },
  });
}

export function useGenerateResume() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["create-resume"],
    mutationFn: (data: any) => api.resume.generate(data),
    retry: 1,
    retryDelay: 1000,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
    },
    onError: (err) => {
      toast.error(`An error occurred creating resume: ${err?.message}`);
    },
    onSuccess: (data) => {
      toast.success("Resume created successfully");
      const id = (data as any)?.id || (data as any)?.resumeId || (data as any)?.resume?.id;
      trackResumeAction({
        name: "resume_created",
        props: { resumeId: id, source: "ai_generate" },
      });
      if (id) router.push(`/editor/${id}`);
      else toast.error("Resume created but could not navigate");
    },
  });
}
