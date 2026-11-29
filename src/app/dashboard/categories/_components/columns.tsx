"use client";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ColumnFilter } from "./columnFilter";
import { createAppColumnHelper } from "./data-table-features";

import type {
  Category,
  CategoryFilters,
} from "../_types/categories.types";

const columnHelper = createAppColumnHelper<Category>();

type GetColumnsProps = {
  filters: CategoryFilters;

  handleFilterChange: (
    key: keyof CategoryFilters,
    value: string,
  ) => void;

  onEdit: (item: Category) => void;
  onDelete: (item: Category) => void;
};

export const getColumns = ({
  filters,
  handleFilterChange,
  onEdit,
  onDelete,
}: GetColumnsProps) => {
  return columnHelper.columns([
    columnHelper.accessor("name", {
      header: () => (
        <ColumnFilter
          label="Name"
          value={filters.name}
          placeholder="Search by name"
          onChange={(value) => handleFilterChange("name", value)}
        />
      ),

      cell: (info) => (
        <span className="font-medium">
          {info.getValue()}
        </span>
      ),
    }),

    columnHelper.accessor("description", {
      header: () => (
        <ColumnFilter
          label="Description"
          value={filters.description}
          placeholder="Search by description"
          onChange={(value) =>
            handleFilterChange("description", value)
          }
        />
      ),

      cell: (info) => (
        <span className="text-muted-foreground">
          {info.getValue() || "-"}
        </span>
      ),
    }),

    columnHelper.display({
      id: "actions",

      header: "Actions",

      cell: ({ row }) => {
        const category = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="sm"
              >
                ...
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => onEdit(category)}
              >
                Edit
              </DropdownMenuItem>

              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(category)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    }),
  ]);
};