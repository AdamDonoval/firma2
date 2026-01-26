import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Recycle, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-image.jpg";
import c1 from "@/assets/c1.png";
import z1 from "@/assets/z1.png";
import s1 from "@/assets/s1.png";
import t1 from "@/assets/t1.png";

const products = [
  { id: 1, name: "Shorts - Color Rust", price: 69.99, image: c1 },
  { id: 2, name: "Shorts - Color Olive", price: 69.99, image: z1 },
  { id: 3, name: "Shorts - Color Grey", price: 69.99, image: s1 },
  { id: 4, name: "Summer Bag", price: 59.99, image: t1 },
];

const features = [
  {
    icon: Recycle,
    title: "100% Recyklované",
    description: "Každý kúsok je vyrobený z recyklovaných hotelových uterákov",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Znižujeme textilný odpad a šetríme prírodné zdroje",
  },
  {
    icon: Heart,
    title: "Ručná Výroba",
    description: "Každý produkt je jedinečný a vyrobený s láskou",
  },
];

const Index = () => {
  const handleScrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("produkty");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      // update hash without causing a jump
      window.history.pushState(null, "", "#produkty");
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div className="space-y-8 fade-in">
              <span className="text-sm tracking-widest uppercase text-primary font-medium">
                Udržateľná móda
              </span>
              <h1 className="section-title leading-tight">
                Móda z<br />
                <span className="italic font-bold">recyklovaných</span><br />
                uterákov
              </h1>
              <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
                Transformujeme vyradené hotelové uteráky na jedinečné, štýlové kúsky módy. 
                Každý produkt má svoj príbeh.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/#produkty" onClick={handleScrollToProducts} className="btn-primary inline-flex items-center gap-2">
                  Objavte kolekciu
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/proces" className="btn-outline inline-flex items-center gap-2">
                  Náš proces
                </Link>
              </div>
            </div>
            <div className="fade-in stagger-2">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={heroImage}
                  alt="Udržateľná móda z recyklovaných uterákov"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <feature.icon className="w-8 h-8 mx-auto text-primary" />
                <h3 className="font-heading text-xl">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="produkty" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-sm tracking-widest uppercase text-primary font-medium">
                Kolekcia
              </span>
              <h2 className="section-title mt-2">Naše produkty</h2>
            </div>
            <span className="text-muted-foreground hidden md:block">{products.length} produktov</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                className="fade-in"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="section-title mb-6">Zaujíma vás náš proces?</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-lg">
            Zistite, ako transformujeme staré uteráky na nové módne kúsky. 
            Od zberu až po finálny produkt.
          </p>
          <Link
            to="/proces"
            className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 text-sm tracking-wider uppercase font-medium hover:bg-background/90 transition-all"
          >
            Prečítajte si viac
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
