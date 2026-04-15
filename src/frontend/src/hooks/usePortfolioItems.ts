import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { PortfolioItem } from "../types";

type BackendActor = {
  getPortfolioItems: () => Promise<PortfolioItem[]>;
  addPortfolioItem: (item: Omit<PortfolioItem, "id">) => Promise<bigint>;
};

export function usePortfolioItems() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PortfolioItem[]>({
    queryKey: ["portfolioItems"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as unknown as BackendActor).getPortfolioItems();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useAddPortfolioItem() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: Omit<PortfolioItem, "id">) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as BackendActor).addPortfolioItem(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["portfolioItems"] });
    },
  });
}
