import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Tag, Filter, Edit, Trash2, Package } from "lucide-react";
import CreateProductModal from "@/components/products/CreateProductModal";
import { apiClient } from '@/services/api';
import { API_CONFIG, buildApiUrl } from '@/config/api';
import { toast } from "sonner";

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

const Product = () => {
  const [isAdvancedModalOpen, setIsAdvancedModalOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);

  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    try {
      const getProductsUrl = buildApiUrl(API_CONFIG.ENDPOINTS.PRODUCTS.GET);
      const response = await apiClient.get(getProductsUrl);
      
      if (response.data.success) {
        setProducts(response.data.data || []);
      }
    } catch (error: any) {
      toast.error(error);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductCreated = () => {
    fetchProducts();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground mt-2">
            Manage your products
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={() => setIsAdvancedModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Product
          </Button>
        </div>
      </div>

      {/* Products Grid/List */}
      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="font-medium">All Products</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {isLoadingProducts ? "Loading..." : `${products.length} products`}
            </span>
          </div>
        </div>
        
        <div className="divide-y">
          {isLoadingProducts ? (
            <div className="p-8 text-center text-muted-foreground">
              <div className="flex flex-col items-center gap-2">
                <Package className="h-8 w-8 animate-pulse" />
                <p>Loading products...</p>
              </div>
            </div>
          ) : products.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <div className="flex flex-col items-center gap-2">
                <Package className="h-12 w-12 opacity-20" />
                <p className="font-medium">No products found</p>
                <p className="text-sm">Create your first product to get started!</p>
              </div>
            </div>
          ) : (
            products.map((product) => (
              <div key={product.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  {/* Product Image */}
                  <div className="relative h-20 w-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <Package className="h-8 w-8 text-gray-400" />
                      </div>
                    )}
                    {product.is_sale && (
                      <div className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded">
                        SALE
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg truncate">{product.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {product.description || "No description available"}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <Package className="h-3.5 w-3.5" />
                            {product.category_name || "Uncategorized"}
                          </span>
                          <span className="text-muted-foreground">
                            ID: {product.id}
                          </span>
                          {product.rating > 0 && (
                            <span className="text-muted-foreground">
                              ⭐ {Number(product.rating).toFixed(1)} ({product.review_count} reviews)
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Price Section */}
                      <div className="text-right flex-shrink-0">
                        <div className="flex flex-col items-end gap-1">
                          {Number(product.sale_price) && Number(product.sale_price) < Number(product.price) ? (
                            <>
                              <span className="text-lg font-bold text-green-600">
                                ${product.sale_price}
                              </span>
                              <span className="text-sm text-muted-foreground line-through">
                                ${product.price}
                              </span>
                              <span className="text-xs text-green-600 font-medium">
                                Save ${(product.price - product.sale_price)}
                              </span>
                            </>
                          ) : (
                            <span className="text-lg font-bold">
                              ${product.price}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 flex-shrink-0">
                    <Button variant="outline" size="sm" className="w-20">
                      <Edit className="h-3.5 w-3.5 mr-1" />
                      Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-20 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Advanced Modal */}
      <CreateProductModal
        isOpen={isAdvancedModalOpen}
        onClose={() => setIsAdvancedModalOpen(false)}
        onSuccess={handleProductCreated}
        products={products}
      />
    </div>
  );
};

export default Product;