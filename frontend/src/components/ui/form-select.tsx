import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface FormSelectProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  description?: string;
  options: SelectOption[];
  disabled?: boolean;
  allowEmpty?: boolean;
  emptyLabel?: string;
}

export const FormSelect = <T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Select an option",
  description,
  options,
  disabled = false,
  allowEmpty = false,
  emptyLabel = "Select Option",
}: FormSelectProps<T>) => {
  const safeOptions = options.filter(option => option.value !== "");
  
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <Select
            onValueChange={(value) => {
              if (value === "__empty__") {
                field.onChange("");
              } else {
                field.onChange(value);
              }
            }}
            value={field.value === "" ? "__empty__" : field.value}
            defaultValue={field.value === "" ? "__empty__" : field.value}
            disabled={disabled}
          >
            <FormControl>
              <SelectTrigger className="w-auto">
                <SelectValue placeholder={placeholder}>
                  {field.value === "" ? emptyLabel : options.find(opt => opt.value == field.value)?.label || placeholder}
                </SelectValue>
              </SelectTrigger>
            </FormControl>
            <SelectContent className="mt-9">
              {allowEmpty && (
                <SelectItem
                  key="__empty__"
                  value="__empty__"
                  className={cn(
                    "text-muted-foreground",
                    field.value === "" && "bg-accent"
                  )}
                >
                  {emptyLabel}
                </SelectItem>
              )}
              
              {safeOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className={cn(
                    field.value === option.value && "bg-accent"
                  )}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};