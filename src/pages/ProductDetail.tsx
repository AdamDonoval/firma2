import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";
import { useFavorites } from "@/lib/favorites";

// NOTE: you added images named `gate1-4` into `src/assets/`.
// We'll import them here so the Cozy Bathrobe (product id 4) uses them.
// If you placed them in `public/` instead, change these imports to string paths like "/images/gate1.jpg".
import gate1 from "@/assets/gate1.jpeg";
import gate2 from "@/assets/gate2.jpeg";
import gate3 from "@/assets/gate3.jpeg";
import gate4 from "@/assets/gate4.jpeg";
import t1 from "@/assets/t1.png";
import t2 from "@/assets/t2.png";
import t3 from "@/assets/t3.png";
import c1 from "@/assets/c1.png";
import c2 from "@/assets/c2.png";
import c3 from "@/assets/c3.png";
import z1 from "@/assets/z1.png";
import z2 from "@/assets/z2.png";
import s1 from "@/assets/s1.png";

interface Product {
  id: number;
  name: string;
  price: number;
  images: string[];
  description: string;
  sizes: string[];
  details: string;
  materials: string;
}
const products: Record<number, Product> = {
  1: {
    id: 1,
    name: "Shorts - Color Rust",
    price: 69.99,
    images: [c1, c2, c3],
    description:
      "Pohodlné letné šortky z recyklovaného materiálu. Ideálne pre plážové dni a relaxáciu.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    details:
      "Pánske a dámske šortky s moderným dizajnom. Vyrobené z ekologického materiálu, ktorý je mäkký a priedušný.",
    materials: "100% recyklovaný bavlnený textil z hotelových uterákov",
  },
  2: {
    id: 2,
    name: "Shorts - Color Olive",
    price: 69.99,
    images: [z1, z2],
    description:
      "Pohodlné letné šortky z recyklovaného materiálu. Ideálne pre plážové dni a relaxáciu.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    details:
      "Pánske a dámske šortky s moderným dizajnom. Vyrobené z ekologického materiálu, ktorý je mäkký a priedušný.",
    materials: "100% recyklovaný bavlnený textil",
  },
  3: {
    id: 3,
    name: "Shorts - Color Grey",
    price: 69.99,
    images: [s1],
    description:
      "Pohodlné letné šortky z recyklovaného materiálu. Ideálne pre plážové dni a relaxáciu.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    details:
      "Pánske a dámske šortky s moderným dizajnom. Vyrobené z ekologického materiálu, ktorý je mäkký a priedušný.",
    materials: "100% recyklovaný bavlnený textil",
  },
  4: {
    id: 4,
    name: "Summer Bag",
    price: 59.99,
    images: [t1, t2, t3],
    description:
      "Priestranná taška ideálna pre plážové výlety. Vyrobená z odolného recyklovaného materiálu.",
    sizes: ["One Size"],
    details:
      "Dokonalá taška na pláž alebo na nákupy. Má silné rukoväte a dostatočný priestor pre všetky veci, ktoré potrebujete.",
    materials: "100% recyklovaný bavlnený textil",
  },
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || "1");
  const product = products[productId];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { favorites, toggleFavorite, isFavorited } = useFavorites();
  const isFavorite = isFavorited(product.id);
  const navigate = useNavigate();
  const { addItem } = useCart();

  // Scroll handled globally by `ScrollToTop` component mounted in App.tsx
  useEffect(() => {
    // keep a local safety scroll in case ScrollToTop isn't active
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-24 text-center">
          <h1 className="section-title mb-4">Produkt nenájdený</h1>
          <p className="text-muted-foreground mb-8">
            Oľutujeme, tento produkt sa nepodarilo nájsť.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Späť na úvodnú stránku
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handlePrevImage = () => {
    setSelectedImage((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setSelectedImage((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleAddToCart = () => {
    const isShort = [1, 2, 3].includes(product.id);
    if (isShort) {
      if (selectedSize) {
        addItem({ id: product.id, name: product.name, price: product.price, size: selectedSize, image: product.images[0] }, 1);
        navigate("/cart");
      } else {
        alert("Prosím, vyberte rozmer!");
      }
      return;
    }

    // Non-short products use a single size or default
    const sizeLabel = product.sizes.includes("One Size") ? "Jeden rozmer" : (selectedSize ?? product.sizes[0] ?? "");
    addItem({ id: product.id, name: product.name, price: product.price, size: sizeLabel, image: product.images[0] }, 1);
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <section className="pt-24 md:pt-32">
        <div className="container mx-auto px-6 mb-8">
          <Link
            to="/#produkty"
            className="nav-link inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Späť na produkty
          </Link>
        </div>
      </section>

      {/* Product Detail */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images Gallery */}
            <div className="space-y-6 fade-in">
              {/* Main Image */}
              <div className="relative aspect-[4/5] bg-card overflow-hidden group">
                <img
                  src={product.images[selectedImage]}
                  alt={`${product.name} - pohľad ${selectedImage + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Navigation Buttons */}
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 transition-all"
                  aria-label="Predchádzajúca fotka"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 transition-all"
                  aria-label="Ďalšia fotka"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-background/80 px-3 py-1 text-sm">
                  {selectedImage + 1} / {product.images.length}
                </div>
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-[4/5] overflow-hidden transition-all ${
                      selectedImage === index
                        ? "ring-2 ring-primary"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Miniatura ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8 fade-in stagger-2">
              <div className="space-y-4">
                <span className="text-sm tracking-widest uppercase text-primary font-medium">
                  Produkt
                </span>
                <h1 className="section-title text-4xl md:text-5xl">
                  {product.name}
                </h1>
                <p className="text-2xl font-heading text-primary">
                  €{product.price.toFixed(2).replace(".", ",")}
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Size Selection: shorts (ids 1-3) get full selector, others show single-size button */}
              {([1, 2, 3].includes(product.id)) ? (
                <div className="space-y-4">
                  <label className="text-sm tracking-widest uppercase font-medium">
                    Vyberte rozmer
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-3 border transition-all ${
                          selectedSize === size
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-foreground hover:border-primary"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <label className="text-sm tracking-widest uppercase font-medium">
                    Veľkosť
                  </label>
                  <div>
                    <button className="w-full py-4 text-center font-medium border border-foreground bg-background/10">
                      {product.sizes.includes("One Size") ? "Jeden rozmer" : "Jeden rozmer"}
                    </button>
                  </div>
                </div>
              )}

              {/* Details */}
              <div className="space-y-4 pt-8 border-t">
                <div>
                  <h3 className="font-medium mb-2">O produkte</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {product.details}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Materiál</h3>
                  <p className="text-muted-foreground text-sm">
                    {product.materials}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4 pt-8">
                <button
                  onClick={handleAddToCart}
                  className="btn-primary w-full"
                >
                  Pridať do košíka
                </button>
                <button
                  onClick={() => toggleFavorite({ id: product.id, name: product.name, price: product.price, image: product.images[0] })}
                  className="w-full border border-foreground px-8 py-3 text-sm tracking-wider uppercase font-medium hover:bg-foreground hover:text-background transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorite ? "fill-current" : ""
                    }`}
                  />
                  {isFavorite ? "Odobrat z obľúbených" : "Dodať k obľúbeným"}
                </button>
              </div>

              {/* Eco Info */}
              <div className="bg-secondary/30 p-6 space-y-2">
                <p className="text-sm font-medium">♻️ 100% Ekologický produkt</p>
                <p className="text-sm text-muted-foreground">
                  Tento produkt je vyrobený z 100% recyklovaného materiálu,
                  čím prispievame k zmenšovaniu textilného odpadu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;
