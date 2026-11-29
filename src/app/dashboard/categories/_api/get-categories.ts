import axiosInstance from "@/core/httpService";

import { useQuery } from "@tanstack/react-query";


import { CategoriesApiResponse, CategoryFilters } from "../_types/categories.types";



// create querystring with pagination and filters
const buildQuery = (page: number, pageSize: number, filters: CategoryFilters) => {
    const query = new URLSearchParams()
    query.set("pagination[page]", String(page));
    query.set("pagination[pageSize]", String(pageSize));


    if (filters.name) {
        query.set("filters[name][$containsi]", filters.name);
    }

    if (filters.description) {
        query.set("filters[description][$containsi]", filters.description);
    }

    return query.toString();
};

// select category 

// اینو بیرون مینویسم چون با هر بار رندر ممکنه از اول ساخته بشه
const selectCategories = (res: CategoriesApiResponse) => ({
    items: res.data.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        documentId: item.documentId,
    })),
    meta: res.meta.pagination,
});

// hook
export const useGetCategories = (page: number, pageSize: number, filters: CategoryFilters) => {

    const {data, isLoading, isError, refetch  } = useQuery({
        queryKey: ["categories", page, pageSize, filters],
        queryFn: async () => {
            const response = await axiosInstance.get<CategoriesApiResponse>(
                `/api/categories?${buildQuery(page, pageSize, filters)}`
            );
            return response.data;
        },
        select: selectCategories
    });



    return {data, isLoading, isError, refetch }


}
