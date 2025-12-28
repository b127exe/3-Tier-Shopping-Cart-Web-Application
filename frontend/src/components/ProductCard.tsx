import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, Star, ShoppingCart, Eye, Share2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/contexts/cart-context";

interface ProductCardProps {
  id: string;
  name: string;
  description?: string;
  sale_price: number;
  price: number;
  image_url: string;
  category_name?: string;
  rating?: number;
  review_count?: number;
  isNew?: boolean;
  is_sale?: boolean;
  discountPercentage?: number;
  isOutOfStock?: boolean;
  variant?: "default" | "compact" | "detailed" | "horizontal";
}

const ProductCard = ({
  id,
  name,
  description,
  sale_price,
  price,
  image_url,
  category_name,
  rating = 0,
  review_count = 0,
  isNew = false,
  is_sale = false,
  discountPercentage = 0,
  isOutOfStock = false,
  variant = "default",
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart(); 

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleAddToCart = () => {
    const product = {
      id,
      name,
      description,
      sale_price,
      price,
      image_url,
      category_name,
      unit_price: sale_price
    };
    
    addItem(product);
  };

  const renderRating = () => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3 w-3 ${
              i < Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">
          ({review_count})
        </span>
      </div>
    );
  };

  // Default variant
  if (variant === "default") {
    return (
      <Card
        className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
          {isNew && (
            <Badge className="bg-green-500 hover:bg-green-600">New</Badge>
          )}
          {Boolean(is_sale) && (
            <Badge className="bg-red-500 hover:bg-red-600">
              Sale {discountPercentage}%
            </Badge>
          )}
          {isOutOfStock && (
            <Badge variant="outline" className="bg-background/80">
              Out of Stock
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 z-10 rounded-full bg-background/80 backdrop-blur-sm"
          onClick={() => setIsWishlisted(!isWishlisted)}
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : ""
            }`}
          />
        </Button>

        {/* Product Image */}
        <Link to={`/products/${id}`}>
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            <img
              src={image_url}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {isHovered && (
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-background/60 backdrop-blur-sm transition-all duration-300">
                <Button size="sm" className="gap-1">
                  <Eye className="h-3 w-3" />
                  Quick View
                </Button>
                <Button size="sm" variant="secondary" className="gap-1">
                  <Share2 className="h-3 w-3" />
                  Share
                </Button>
              </div>
            )}
          </div>
        </Link>

        <CardContent className="p-4">
          {/* Category */}
          {category_name && (
            <p className="text-xs text-muted-foreground mb-1">{category_name}</p>
          )}

          {/* Product Name */}
          <Link to={`/products/${id}`}>
            <h3 className="font-semibold text-sm mb-2 line-clamp-1 hover:text-primary transition-colors">
              {name}
            </h3>
          </Link>

          {/* Rating */}
          {rating > 0 && renderRating()}

          {/* Description */}
          {description && (
            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
              {description}
            </p>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-lg font-bold">{formatPrice(sale_price)}</span>
            {price && price > sale_price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(price)}
              </span>
            )}
            {discountPercentage > 0 && (
              <Badge variant="secondary" className="ml-auto">
                Save {discountPercentage}%
              </Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button className="w-full gap-2" disabled={isOutOfStock} onClick={handleAddToCart}>
            <ShoppingCart className="h-4 w-4" />
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // Compact variant
  if (variant === "compact") {
    return (
      <Card className="group overflow-hidden">
        <div className="flex">
          <Link to={`/products/${id}`} className="flex-shrink-0">
            <div className="relative h-24 w-24 ml-1.5">
              <img
                src={image_url}
                alt={name}
                className="h-full w-full object-cover rounded-lg"
              />
              {Boolean(is_sale) && (
                <Badge className="absolute top-1 left-1 text-[10px] px-1 py-0">
                  Sale
                </Badge>
              )}
            </div>
          </Link>
          
          <div className="flex-1 p-3">
            <div className="flex justify-between items-start">
              <div>
                <Link to={`/products/${id}`}>
                  <h3 className="font-medium text-sm line-clamp-1 hover:text-primary">
                    {name}
                  </h3>
                </Link>
                {category_name && (
                  <p className="text-xs text-muted-foreground mt-1">{category_name}</p>
                )}
                {rating > 0 && (
                  <div className="flex items-center mt-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs ml-1">{rating.toFixed(1)}</span>
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart
                  className={`h-3 w-3 ${
                    isWishlisted ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </Button>
            </div>
            
            <div className="flex items-center justify-between mt-2">
              <div>
                <span className="font-bold">{formatPrice(sale_price)}</span>
                {price && price > sale_price && (
                  <span className="text-xs text-muted-foreground line-through ml-2">
                    {formatPrice(price)}
                  </span>
                )}
              </div>
              <Button size="sm" className="h-8 px-3" onClick={handleAddToCart}>
                <ShoppingCart className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // Detailed variant
  if (variant === "detailed") {
    return (
      <Card className="overflow-hidden">
        <div className="relative">
          <Link to={`/products/${id}`}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={image_url}
                alt={name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {isNew && <Badge className="bg-green-500">New</Badge>}
                {Boolean(is_sale) && (
                  <Badge className="bg-red-500">
                    -{discountPercentage}%
                  </Badge>
                )}
              </div>
            </div>
          </Link>
          
          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white shadow-md"
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white shadow-md"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="space-y-3">
            {category_name && (
              <Badge variant="outline" className="text-xs">
                {category_name}
              </Badge>
            )}
            
            <Link to={`/products/${id}`}>
              <h3 className="text-lg font-bold hover:text-primary transition-colors">
                {name}
              </h3>
            </Link>
            
            {description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            )}
            
            <div>
              {rating > 0 && (
                <div className="flex items-center gap-2">
                  {renderRating()}
                  <span className="text-sm text-muted-foreground">
                    {review_count} reviews
                  </span>
                </div>
              )}
              
              <div className="text-left">
                <div className="text-2xl font-bold">{formatPrice(sale_price)}</div>
                {price && price > sale_price && (
                  <div className="text-sm text-muted-foreground line-through">
                    {formatPrice(price)}
                  </div>
                )}
              </div>
            </div>
            
            {/* <div className="pt-3 border-t">
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="h-6 w-6 rounded-full bg-blue-500 border-2 border-white shadow"></div>
                  <div className="h-6 w-6 rounded-full bg-red-500 border-2 border-white shadow"></div>
                  <div className="h-6 w-6 rounded-full bg-green-500 border-2 border-white shadow"></div>
                </div>
                <span className="text-xs text-muted-foreground">
                  3 colors available
                </span>
              </div>
            </div> */}
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <div className="flex gap-3 w-full">
            <Button className="flex-1 gap-2" size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </Button>
            <Button variant="outline" className="flex-1" size="lg">
              Buy Now
            </Button>
          </div>
        </CardFooter>
      </Card>
    );
  }

  // Horizontal variant
  if (variant === "horizontal") {
    return (
      <Card className="overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          <Link to={`/products/${id}`} className="sm:w-1/3">
            <div className="relative aspect-square sm:aspect-square">
              <div className="h-full w-full overflow-hidden bg-gray-100">
                <img
                  src={image_url}
                  alt={name}
                  className="h-full w-full object-cover"
                />
              </div>
              {Boolean(is_sale) && (
                <Badge className="absolute top-2 left-2">Sale</Badge>
              )}
            </div>
          </Link>
          
          <div className="flex-1 p-4 sm:p-6">
            <div className="flex flex-col h-full">
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    {category_name && (
                      <p className="text-xs text-muted-foreground mb-1">
                        {category_name}
                      </p>
                    )}
                    <Link to={`/products/${id}`}>
                      <h3 className="font-bold text-lg hover:text-primary">
                        {name}
                      </h3>
                    </Link>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isWishlisted ? "fill-red-500 text-red-500" : ""
                      }`}
                    />
                  </Button>
                </div>
                
                {rating > 0 && (
                  <div className="flex items-center gap-2 mt-2">
                    {renderRating()}
                  </div>
                )}
                
                {description && (
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                    {description}
                  </p>
                )}
                
                <div className="mt-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold">
                      {formatPrice(sale_price)}
                    </span>
                    {price && price > sale_price && (
                      <>
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(price)}
                        </span>
                        <Badge variant="secondary">
                          Save {Math.round((1 - sale_price / price) * 100)}%
                        </Badge>
                      </>
                    )}
                  </div>
                  
                  {!isOutOfStock && (
                    <div className="flex items-center gap-2 mt-3 text-sm">
                      <div className="h-2 flex-1 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500" 
                          style={{ width: '75%' }}
                        ></div>
                      </div>
                      <span className="text-muted-foreground">
                        Only 12 left in stock
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button className="flex-1 gap-2" onClick={handleAddToCart}>
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </Button>
                <Button variant="outline" className="flex-1">
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return null;
};

export default ProductCard;