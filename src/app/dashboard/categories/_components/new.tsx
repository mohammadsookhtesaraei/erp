
"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

import axiosInstance from "@/core/httpService";

import {
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import type { Category } from "../_types/categories.types";

const formSchema = z.object({
  name: z.string().trim().min(1, "Category name is required"),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type NewProps = {
  item?: Category | null;
  onSuccess?: () => void;
  isOpen: boolean;
};

export function New({
  item = null,
  onSuccess,
  isOpen,
}: NewProps) {
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    form.reset({
      name: item?.name ?? "",
      description: item?.description ?? "",
    });
  }, [item, isOpen, form]);

  const onSubmit = async (values: FormValues) => {
    setLoading(true);

    try {
      const payload = {
        data: {
          name: values.name,
          description: values.description?.trim() || null,
        },
      };

      if (item?.documentId) {
        await axiosInstance.put(
          `/api/categories/${item.documentId}`,
          payload
        );

        toast.success("Category updated successfully");
      } else {
        await axiosInstance.post("/api/categories", payload);

        toast.success("Category created successfully");
      }

      onSuccess?.();
    } catch (error) {
      console.error("Category save error:", error);
      toast.error("Failed to save category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SheetContent>
      <SheetHeader>
        <SheetTitle>
          {item ? "Edit category" : "Add category"}
        </SheetTitle>
      </SheetHeader>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 px-6 py-4"
      >
        <Controller
          control={form.control}
          name="name"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="category-name">
                Name
              </FieldLabel>

              <FieldContent>
                <Input
                  {...field}
                  id="category-name"
                  placeholder="Category name"
                  type="text"
                  disabled={loading}
                  aria-invalid={fieldState.invalid}
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </FieldContent>
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="description"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="category-description">
                Description
              </FieldLabel>

              <FieldContent>
                <Textarea
                  {...field}
                  id="category-description"
                  placeholder="Category description"
                  className="resize-none"
                  disabled={loading}
                  aria-invalid={fieldState.invalid}
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </FieldContent>
            </Field>
          )}
        />

        <Button
          type="submit"
          disabled={loading}
          className="w-full"
        >
          {loading
            ? "Saving..."
            : item
              ? "Update category"
              : "Create category"}
        </Button>
      </form>
    </SheetContent>
  );
}
