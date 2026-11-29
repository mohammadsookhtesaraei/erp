import { useQuery } from "@tanstack/react-query";

import axiosInstance from "@/core/httpService";

import type {
  CategoriesApiResponse,
  CategoriesResult,
  CategoryFilters,
} from "../_types/categories.types";

const buildQuery = (
  page: number,
  pageSize: number,
  filters: CategoryFilters,
) => {
  const params = new URLSearchParams();

  params.set("pagination[page]", String(page));
  params.set("pagination[pageSize]", String(pageSize));

  if (filters.name.trim()) {
    params.set("filters[name][$containsi]", filters.name.trim());
  }

  if (filters.description.trim()) {
    params.set(
      "filters[description][$containsi]",
      filters.description.trim(),
    );
  }

  return params.toString();
};

const selectCategories = (
  response: CategoriesApiResponse,
): CategoriesResult => {
  return {
    items: response.data.map((item) => ({
      id: item.id,
      documentId: item.documentId,
      name: item.name,
      description: item.description,
    })),
    meta: response.meta.pagination,
  };
};

export const useGetCategories = (
  page: number,
  pageSize: number,
  filters: CategoryFilters,
) => {
  return useQuery({
    queryKey: ["categories", page, pageSize, filters],

    queryFn: async () => {
      const query = buildQuery(page, pageSize, filters);

      const response = await axiosInstance.get<CategoriesApiResponse>(
        `/api/categories?${query}`,
      );

      return response.data;
    },

    select: selectCategories,
    placeholderData: (previousData) => previousData,
  });
};