import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Tag, Filter } from "lucide-react";
import CreateCategoryModal from "@/components/category/CreateCategoryModal";
import { apiClient } from '@/services/api';
import { API_CONFIG, buildApiUrl } from '@/config/api';

const Category = () => {
  const [isAdvancedModalOpen, setIsAdvancedModalOpen] = useState(false);
  const [categories, setCategories] = useState<Array<{ id: string; name: string }>>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);

  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const getCategoriesUrl = buildApiUrl(API_CONFIG.ENDPOINTS.CATEGORIES.GET);
      const response = await apiClient.get(getCategoriesUrl);
      
      if (response.data.success) {
        setCategories(response.data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setIsLoadingCategories(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryCreated = () => {
    fetchCategories();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-muted-foreground mt-2">
            Manage your product categories
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={() => setIsAdvancedModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Category
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="font-medium">All Categories</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {isLoadingCategories ? "Loading..." : `${categories.length} categories`}
            </span>
          </div>
        </div>
        
        <div className="divide-y">
          {isLoadingCategories ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading categories...
            </div>
          ) : categories.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No categories found. Create your first category!
            </div>
          ) : (
            categories.map((category) => (
              <div key={category.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Tag className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        ID: {category.id}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="outline" size="sm" className="text-red-600">Delete</Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Advanced Modal */}
      <CreateCategoryModal
        isOpen={isAdvancedModalOpen}
        onClose={() => setIsAdvancedModalOpen(false)}
        onSuccess={handleCategoryCreated}
        categories={categories}
      />
    </div>
  );
};

export default Category;