import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";

const Cart = () => {
  const { items, removeItem, updateQuantity, clearCart, total } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6 fade-in">
            <h1 className="section-title">Košík</h1>
            <p className="text-muted-foreground">
              Tu vidíš položky, ktoré si vložil do košíka. Môžeš upraviť množstvo alebo pokračovať k pokladni.
            </p>
          </div>

          <div className="mt-12 bg-card p-8">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-6">Váš košík je zatiaľ prázdny.</p>
                <Link to="/" className="btn-primary">Pokračovať v nákupe</Link>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid gap-6">
                  {items.map((it) => (
                    <div key={`${it.id}-${it.size}`} className="flex items-center gap-4">
                      <div className="w-24 h-24 bg-slate-100 overflow-hidden">
                        {it.image ? (
                          <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">No image</div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{it.name}</div>
                            <div className="text-sm text-muted-foreground">Veľkosť: {it.size}</div>
                          </div>
                          <div className="text-lg font-medium">€{it.price.toFixed(2).replace('.', ',')}</div>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(it.id, it.size, it.quantity - 1)}
                            className="px-3 py-1 border"
                          >
                            -
                          </button>
                          <div className="px-3 py-1 border">{it.quantity}</div>
                          <button
                            onClick={() => updateQuantity(it.id, it.size, it.quantity + 1)}
                            className="px-3 py-1 border"
                          >
                            +
                          </button>

                          <button
                            onClick={() => removeItem(it.id, it.size)}
                            className="ml-4 text-sm text-red-600"
                          >
                            Odstrániť
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t flex items-center justify-between">
                  <div className="text-lg font-medium">Spolu</div>
                  <div className="text-2xl font-heading">€{total.toFixed(2).replace('.', ',')}</div>
                </div>

                <div className="flex gap-4">
                  <Link to="/checkout" className="btn-primary flex-1 text-center">Pokladňa</Link>
                  <button onClick={() => clearCart()} className="w-36 border">Vymazať</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cart;
