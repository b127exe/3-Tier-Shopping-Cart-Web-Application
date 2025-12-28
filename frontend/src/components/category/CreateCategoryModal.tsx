import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Form } from "@/components/ui/form";
import FormModal from "@/components/ui/form-modal";
import { FormInput } from "@/components/ui/form-input";
import { Tag } from "lucide-react";
import { apiClient } from '@/services/api';
import { API_CONFIG, buildApiUrl } from '@/config/api';
import { toast } from "sonner";

const categoryFormSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters")
});

type CategoryFormValues = z.infer<typeof categoryFormSchema>;

interface CreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  categories?: Array<{ id: string; name: string }>;
}

const CreateCategoryModal = ({
  isOpen,
  onClose,
  onSuccess,
  categories = [],
}: CreateCategoryModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultValues: Partial<CategoryFormValues> = {
    name: ""
  };

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const handleSubmit = async (data: CategoryFormValues) => {
    setIsSubmitting(true);
    try {
      const addCategoryUrl = buildApiUrl(API_CONFIG.ENDPOINTS.CATEGORIES.ADD);
      const response = await apiClient.post(addCategoryUrl, data);
      
      if (response.data.success) {
        toast.success(response.data.message || "Category created successfully!");
        form.reset();
        onClose();
        
        if (onSuccess) {
          onSuccess();
        }
      } else {
        toast.error(response.data.message || "Failed to create category");
      }
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message || "Failed to create category");
      } else if (error.request) {
        toast.error("No response from server. Please check your connection.");
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Category"
      description="Add a new category to organize your products"
      submitLabel={isSubmitting ? "Creating..." : "Create Category"}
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
                label="Category Name"
                placeholder="Enter category name"
                prefix={<Tag className="h-4 w-4 text-muted-foreground" />}
              />
            </div>
          </div>
        </div>
      </Form>
    </FormModal>
  );
};

export default CreateCategoryModal;