"use client";

// react
import { useState } from "react";

// third lib
import { toast } from "sonner";
// types

// ui components
import {
  Card,
  CardTitle,
  CardHeader,
  CardDescription,
  CardContent,
  CardAction,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BuilderQueryType, CategoriesApiResponse, CategoryFilters } from "./_types/categories.types";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/core/httpService";
import { useGetCategories } from "./_api/get-categories";

const Categories = () => {
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [filters, setFilters] = useState<CategoryFilters>({
    name: "",
    description: "",
  });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

const {data}=useGetCategories(page,pageSize,filters);
console.log(data);
 



  return (
    <div className="py-4 md:py-6 px-4 md:px-6">
      <Card className="@container/card">
        {/* cardHeader */}
        <CardHeader>
          <CardTitle>Categories</CardTitle>
          <CardDescription>
            <span>List of categories</span>
          </CardDescription>
          <CardAction>
            <Button>Add a new record</Button>
          </CardAction>
        </CardHeader>

        {/* cardContent */}
        <CardContent></CardContent>
      </Card>
    </div>
  );
};
export default Categories;
