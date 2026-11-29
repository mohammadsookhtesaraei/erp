export type Category = {
  id: number;
  documentId: string;
  name: string;
  description: string | null;
};

export type CategoryFilters = {
  name: string;
  description: string;
};

export type PaginationMeta = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

export type CategoryApiItem = Category;

export type CategoriesApiResponse = {
  data: CategoryApiItem[];
  meta: {
    pagination: PaginationMeta;
  };
};

export type CategoriesParams = {
  page: number;
  pageSize: number;
  filters: CategoryFilters;
};

export type CategoriesResult = {
  items: Category[];
  meta: PaginationMeta;
};

export type BuilderQueryType = CategoriesParams;