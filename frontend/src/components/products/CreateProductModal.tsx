import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Form } from "@/components/ui/form";
import FormModal from "@/components/ui/form-modal";
import { FormInput, FormTextarea } from "@/components/ui/form-input";
import { Image, Tag } from "lucide-react";
import { apiClient } from "@/services/api";
import { API_CONFIG, buildApiUrl } from "@/config/api";
import { toast } from "sonner";
import { FormCheckbox } from "../ui/form-checkbox";
import { FormSelect } from "../ui/form-select";

const productFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(200, "Name must be less than 200 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters")
    .optional(),

  sale_price: z.coerce
    .number({
      invalid_type_error: "Sale price must be a number",
    })
    .positive("Sale price must be greater than 0")
    .min(0.01, "Sale price must be at least 0.01")
    .optional(),

  price: z.coerce
    .number({
      required_error: "Price is required",
      invalid_type_error: "Price must be a number",
    })
    .positive("Price must be greater than 0")
    .min(0.01, "Price must be at least 0.01"),

  image_url: z
    .string()
    .url("Must be a valid URL")
    .min(1, "Image URL is required")
    .optional(),

  category_id: z.coerce
    .number({
      required_error: "Category is required",
      invalid_type_error: "Category must be a number",
    })
    .int("Category ID must be an integer")
    .positive("Category ID must be positive"),

  is_sale: z.boolean().optional().default(false),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

type Product = {
  id: string;
  name: string;
  description: string;
  sale_price: number;
  price: number;
  image_url: string;
  category_name: string;
  rating: number;
  review_count: number;
  is_sale?: boolean;
};

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  products?: Array<Product>;
}

const CreateProductModal = ({
  isOpen,
  onClose,
  onSuccess,
  products = [],
}: CreateProductModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [categories, setCategories] = useState<
    Array<{ id: string; name: string }>
  >([]);

  const defaultValues: Partial<ProductFormValues> = {
    name: "",
    description: "",
    price: undefined,
    sale_price: undefined,
    image_url: "",
    category_id: "",
    is_sale: false,
  };

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const getCategoriesUrl = buildApiUrl(API_CONFIG.ENDPOINTS.CATEGORIES.GET);
      const response = await apiClient.get(getCategoriesUrl);

      if (response.data.success) {
        setCategories(response.data.data || []);
      }
    } catch (error) {
      toast("Failed to fetch categories:");
    } finally {
      setIsLoadingCategories(false);
    }
  };

  const handleSubmit = async (data: ProductFormValues) => {
    setIsSubmitting(true);
    try {
      const addProductUrl = buildApiUrl(API_CONFIG.ENDPOINTS.PRODUCTS.ADD);
      const response = await apiClient.post(addProductUrl, data);

      if (response.data.success) {
        toast.success(response.data.message || "Product created successfully!");
        form.reset();
        onClose();

        if (onSuccess) {
          onSuccess();
        }
      } else {
        toast.error(response.data.message || "Failed to create product");
      }
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message || "Failed to create product");
      } else if (error.request) {
        toast.error("No response from server. Please check your connection.");
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: cat.name,
  }));

  useEffect(() => {
    if (isOpen) {
        fetchCategories();
    }
  }, [isOpen]);

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Product"
      description="Add a new product"
      submitLabel={isSubmitting ? "Creating..." : "Create Product"}
      isSubmitting={isSubmitting}
      size="xl"
      maxHeight="85vh"
      onSubmit={form.handleSubmit(handleSubmit)}
      disabled={!form.formState.isValid}
      className="p-6"
      formClassName="space-y-6"
    >
      <Form {...form}>
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
              <FormInput
                control={form.control}
                name="name"
                label="Product Name"
                placeholder="Enter Product name"
                prefix={<Tag className="h-4 w-4 text-muted-foreground" />}
              />
              <FormInput
                control={form.control}
                name="image_url"
                label="Product Image URL"
                placeholder="Ex. https://images.unsplash.com/product.png"
                prefix={<Image className="h-4 w-4 text-muted-foreground" />}
              />
            </div>

            <FormSelect
              control={form.control}
              name="category_id"
              label="Category"
              options={categoryOptions}
              placeholder={
                isLoadingCategories
                  ? "Loading categories..."
                  : "Select a category"
              }
              disabled={isLoadingCategories}
              description="Choose the category for this product"
            />

            <FormTextarea
              control={form.control}
              name="description"
              label="Description"
              placeholder="Enter a brief description of this product"
              rows={3}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                control={form.control}
                name="price"
                label="Unit Price"
                placeholder="Enter product unit price"
              />

              <FormInput
                control={form.control}
                name="sale_price"
                label="Sale Price"
                placeholder="Enter product sale price"
              />
            </div>

            <FormCheckbox
              control={form.control}
              name="is_sale"
              label="Sale Product"
              description="Product marked as sale product"
            />
          </div>
        </div>
      </Form>
    </FormModal>
  );
};

export default CreateProductModal;
