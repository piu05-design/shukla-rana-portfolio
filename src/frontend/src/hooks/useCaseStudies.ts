import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CaseStudy, ContactInput } from "../types";

type BackendActor = {
  getCaseStudies: () => Promise<CaseStudy[]>;
  submitContact: (input: ContactInput) => Promise<bigint>;
  addCaseStudy: (study: Omit<CaseStudy, "id">) => Promise<bigint>;
};

export function useCaseStudies() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CaseStudy[]>({
    queryKey: ["caseStudies"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as unknown as BackendActor).getCaseStudies();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useSubmitContact() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: ContactInput) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as BackendActor).submitContact(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactSubmissions"] });
    },
  });
}

export function useAddCaseStudy() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (study: Omit<CaseStudy, "id">) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as BackendActor).addCaseStudy(study);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["caseStudies"] });
    },
  });
}
