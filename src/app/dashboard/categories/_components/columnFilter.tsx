
"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Filter } from "lucide-react";

type ColumnFilterProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export function ColumnFilter({
  label,
  value,
  placeholder,
  onChange,
}: ColumnFilterProps) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleApply = () => {
    onChange(inputValue.trim());
    setOpen(false);
  };

  const handleClear = () => {
    setInputValue("");
    onChange("");
    setOpen(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
    >
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-8 gap-2 px-2"
        >
          {label}
          <Filter
            className={`h-4 w-4 ${
              value ? "text-primary" : "text-muted-foreground"
            }`}
          />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-64 space-y-3"
      >
        <div className="space-y-1">
          <p className="text-sm font-medium">
            Filter by {label}
          </p>

          <Input
            value={inputValue}
            placeholder={placeholder ?? `Search ${label}`}
            onChange={(event) =>
              setInputValue(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleApply();
              }
            }}
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClear}
          >
            Clear
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleApply}
          >
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
