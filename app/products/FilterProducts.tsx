"use client";

import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { Category } from "../generated/prisma";
import cogoToast from "@successtar/cogo-toast";

type Props = {
  categories: Category[];
};

const FilterProducts = ({ categories }: Props) => {
  const [open, setOpen] = React.useState(false);
  const [catName, setCatName] = React.useState("");
  const router = useRouter();
  const searchParam = useSearchParams();
  const category = searchParam.get("query");

  React.useEffect(() => {
    if (category && !categories.find((cat) => cat.name === category)) {
      cogoToast.error(`category ${category} does not exists`);
      router.push("/products");
    }
  }, [category, categories, router]);

  if (categories.length < 1) return <p>there is no categories</p>;

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[200px] justify-between"
          >
            {catName
              ? categories.find((category) => category.name === catName)?.name
              : "Select category..."}
            <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="Search category..." />
            <CommandList>
              <CommandEmpty>No category found.</CommandEmpty>
              <CommandGroup>
                <CommandItem
                  value="All categories"
                  onSelect={() => {
                    setCatName("");
                    setOpen(false);
                    router.push("/products");
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      catName === "" ? "opacity-100" : "opacity-0"
                    )}
                  />
                  All categories
                </CommandItem>
                {categories.map((category) => (
                  <CommandItem
                    key={category.id}
                    value={category.name}
                    onSelect={(currentName) => {
                      setCatName(currentName === catName ? "" : currentName);
                      setOpen(false);
                      router.push(
                        `?query=${encodeURIComponent(category.name)}`
                      );
                    }}
                  >
                    <CheckIcon
                      className={cn(
                        "mr-2 h-4 w-4",
                        catName === category.name ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {category.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </>
  );
};

export default FilterProducts;
