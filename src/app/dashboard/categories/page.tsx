"use client";

import { useState } from "react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useGetCategories } from "./_api/get-categories";
import { useDeleteCategory } from "./_api/delete-category";
import { DataTable } from "./_components/data-table";
import { getColumns } from "./_components/columns";

import type {
  Category,
  CategoryFilters,
} from "./_types/categories.types";

import {
  Sheet,
} from "@/components/ui/sheet";

import { New } from "./_components/new";

const Categories = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [filters, setFilters] = useState<CategoryFilters>({
    name: "",
    description: "",
  });

  const [selectedItem, setSelectedItem] =
    useState<Category | null>(null);

  const [sheetOpen, setSheetOpen] = useState(false);

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetCategories(page, pageSize, filters);

  const deleteCategory = useDeleteCategory();

  const handleFilterChange = (
    key: keyof CategoryFilters,
    value: string,
  ) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));

    setPage(1);
  };

  const handleEdit = (item: Category) => {
    setSelectedItem(item);
    setSheetOpen(true);
  };

const handleDelete = (item: Category) => {
  if (!item.documentId) return;

  const confirmed = window.confirm(
    `Are you sure you want to delete "${item.name}"?`
  );

  if (!confirmed) return;

  deleteCategory.mutate(item.documentId);
};

  const columns = getColumns({
    filters,
    handleFilterChange,
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  const totalPages = data?.meta.pageCount ?? 1;

  return (
    <div className="px-4 py-4 md:px-6 md:py-6">
      <Card className="@container/card">
        <CardHeader>
          <CardTitle>Categories</CardTitle>

          <CardDescription>
            List of categories
          </CardDescription>

          <CardAction>
            <Button
              type="button"
              onClick={() => {
                setSelectedItem(null);
                setSheetOpen(true);
              }}
            >
              Add a new record
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <p className="py-8 text-center text-muted-foreground">
              Loading...
            </p>
          ) : isError ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <p className="text-destructive">
                Failed to load categories.
              </p>

              <Button
                variant="outline"
                onClick={() => refetch()}
              >
                Try again
              </Button>
            </div>
          ) : (
            <>
              <DataTable
                columns={columns}
                data={data?.items ?? []}
              />

              <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="text-sm text-muted-foreground">
                  Total: {data?.meta.total ?? 0}
                </div>

                <div className="flex items-center gap-2">
                  <Select
                    value={String(pageSize)}
                    onValueChange={(value) => {
                      setPageSize(Number(value));
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="w-25">
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="20">20</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                  >
                    Previous
                  </Button>

                  <span className="min-w-22.5 text-center text-sm">
                    Page {page} of {Math.max(totalPages, 1)}
                  </span>

                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= totalPages}
                    onClick={() => setPage((current) => current + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

    <Sheet
  open={sheetOpen}
  onOpenChange={(open) => {
    setSheetOpen(open);

    if (!open) {
      setSelectedItem(null);
    }
  }}
>
  {sheetOpen && (
    <New
      item={selectedItem}
      isOpen={sheetOpen}
      onSuccess={() => {
        setSheetOpen(false);
        setSelectedItem(null);
        refetch();
      }}
    />
  )}
</Sheet>
    </div>
  );
};

export default Categories;