import { Link } from "react-router-dom";

interface ProductCardProps {
  id: number;
  image: string;
  name: string;
  price: number;
  className?: string;
}

const ProductCard = ({ id, image, name, price, className = "" }: ProductCardProps) => {
  return (
    <div className={`product-card group ${className}`}>
      <Link to={`/produkt/${id}`} className="block">
        <div className="product-card-image aspect-[4/5] mb-4">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
        <div className="space-y-2">
          <h3 className="font-body text-sm md:text-base">{name}</h3>
          <p className="text-muted-foreground">€{price.toFixed(2).replace('.', ',')}</p>
        </div>
      </Link>

      <div className="mt-4">
        {/* separate navigational control to avoid nested clickable elements */}
        <Link to={`/produkt/${id}`} className="btn-outline w-full inline-flex items-center justify-center">
          Zobraziť detaily
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
