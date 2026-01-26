import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, Heart, User } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useFavorites } from "@/lib/favorites";

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { items } = useCart();

  const totalCount = items.reduce((s, it) => s + it.quantity, 0);
  const { favorites } = useFavorites();
  const favCount = favorites.length;

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Produkty" },
    { path: "/proces", label: "Náš Proces" },
    { path: "/kontakt", label: "Kontakt" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-heading text-xl md:text-2xl font-semibold tracking-tight">
            SECOND LOOP
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link text-sm tracking-wide ${isActive(link.path) ? "active text-foreground" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link to="/profile" className="p-2 hover:bg-muted transition-colors rounded-full" aria-label="Profil">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/favorites" className="relative p-2 hover:bg-muted transition-colors rounded-full" aria-label="Obľúbené">
              <Heart className="w-5 h-5" />
              {favCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center font-medium">{favCount}</span>
              )}
            </Link>
            <Link to="/cart" className="relative p-2 hover:bg-muted transition-colors rounded-full" aria-label="Košík">
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center font-medium">{totalCount}</span>
              )}
            </Link>
            <button
              className="md:hidden p-2 hover:bg-muted transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-border mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-3 text-sm tracking-wide ${isActive(link.path) ? "text-foreground font-medium" : "text-muted-foreground"}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
