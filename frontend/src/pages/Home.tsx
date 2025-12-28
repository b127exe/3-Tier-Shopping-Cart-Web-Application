import ProductCard from "@/components/ProductCard";
import ProductGrid from "@/components/ProductGrid";
import { ProductGridSkeleton } from "@/components/ProductCardSkeleton";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_CONFIG, buildApiUrl } from "@/config/api";
import { apiClient } from "@/services/api";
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
  discountPercentage?: number;
  isNew?: boolean;
  is_sale?: boolean;
  isOutOfStock?: boolean;
};

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      const getProductsUrl = buildApiUrl(API_CONFIG.ENDPOINTS.PRODUCTS.GET);
      const response = await apiClient.get(getProductsUrl);
      
      if (response.data.success) {
        setProducts(response.data.data || []);
      }
    } catch (error: any) {
      toast.error(error);
    } finally {
      
    }
  };

  useEffect(() => {
    setTimeout(() => {
      fetchProducts();
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Our Products</h1>
      <p className="text-muted-foreground mb-8">
        Discover our curated collection of premium products
      </p>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link to="/products" className="text-primary hover:underline">
            View all →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              variant="detailed"
            />
          ))}
        </div>
      </section>

      <section>
        {isLoading ? (
          <ProductGridSkeleton />
        ) : (
          <ProductGrid
            products={products}
            title="All Products"
            showFilters={true}
            showPagination={true}
          />
        )}
      </section>

      {/* <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Product Display Variants</h2>
        <div className="space-y-6">
          <ProductCard {...products[0]} variant="horizontal" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ProductCard {...products[1]} variant="compact" />
            <ProductCard {...products[2]} variant="compact" />
            <ProductCard {...products[0]} variant="compact" />
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Home;