
// bulider type 


export type BuilderQueryType={
  page:number,
  pageSize:number,
  filters:CategoryFilters
}

// Raw item exactly as Strapi returns it
export type CategoryApiItem = {
  id: number;
  documentId: string;
  name: string;
  description: string | null;
};

// Pagination info returned by Strapi
export type PaginationMeta = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

// Full response of GET /api/categories
export type CategoriesApiResponse = {
  data: CategoryApiItem[];
  meta: {
    pagination: PaginationMeta;
  };
};

// Item shape that the table and the page use
export type Category = {
  id: number;
  documentId: string;
  name: string;
  description: string | null;
};

// Filter fields of the table
export type CategoryFilters = {
  name: string;
  description: string;
};

// Parameters that build the query
export type CategoriesParams = {
  page: number;
  pageSize: number;
  filters: CategoryFilters;
};

// What the useCategories hook returns after `select`
export type CategoriesResult = {
  items: Category[];
  meta: PaginationMeta;
};