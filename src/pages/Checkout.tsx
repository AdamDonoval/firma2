import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";
import { loadStripe } from '@stripe/stripe-js';

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [method, setMethod] = useState("card");
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const validate = () => {
    if (!name.trim() || !email.trim() || !address.trim() || !city.trim() || !postal.trim()) {
      return false;
    }
    if (items.length === 0) return false;
    return true;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      alert("Prosím vyplňte všetky povinné polia a uistite sa, že máte v košíku aspoň jednu položku.");
      return;
    }

    setPlacing(true);
    // If paying by card, redirect to Stripe Checkout
    if (method === 'card') {
      try {
        const publishable = ((import.meta as any)?.env?.VITE_STRIPE_PUBLISHABLE as string) || '';
        if (!publishable) {
          alert('Stripe publishable key not configured (VITE_STRIPE_PUBLISHABLE).');
          setPlacing(false);
          return;
        }

        const resp = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: items.map((it) => ({ name: it.name, price: it.price, quantity: it.quantity })),
            success_url: `${window.location.origin}/checkout?success=true`,
            cancel_url: `${window.location.origin}/checkout?canceled=true`,
            metadata: { customer_name: name, customer_email: email },
          }),
        });

        const data = await resp.json();
        if (!resp.ok) {
          alert(`Platobná brána error: ${data?.error || 'unknown'}`);
          setPlacing(false);
          return;
        }

        const stripe = await loadStripe(publishable);
        if (!stripe) {
          alert('Chyba pri načítaní Stripe.');
          setPlacing(false);
          return;
        }

        await stripe.redirectToCheckout({ sessionId: data.id });
        // redirectToCheckout will leave the page
        return;
      } catch (err: any) {
        console.error('Stripe checkout error', err);
        alert('Chyba pri vytváraní platobnej relácie. Skúste znova.');
        setPlacing(false);
        return;
      }
    }

    // simulate API call for non-card payments
    await new Promise((r) => setTimeout(r, 900));
    const id = `SL-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
    setOrderId(id);
    clearCart();
    setPlacing(false);
    // keep on confirmation screen; or navigate away after a moment
  };

  if (orderId) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-32 pb-24">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center space-y-6 fade-in">
              <h1 className="section-title">Objednávka prijatá</h1>
              <p className="text-muted-foreground">
                Ďakujeme, {name.split(" ")[0] || "zákazník"}! Vaša objednávka bola prijatá.
              </p>
              <div className="bg-card p-6 mt-6">
                <p className="font-medium">ID objednávky: <span className="font-mono">{orderId}</span></p>
                <p className="text-sm text-muted-foreground mt-2">Poslali sme potvrdenie na e-mail: {email}</p>
                <p className="text-sm text-muted-foreground mt-2">Suma: €{total.toFixed(2).replace('.', ',')}</p>
              </div>

              <div className="mt-8 flex justify-center gap-4">
                <Link to="/" className="btn-primary">Pokračovať v nákupe</Link>
                <button onClick={() => navigate("/")} className="border px-4 py-2">Domov</button>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-8">
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              <h2 className="section-title">Doručovacie údaje</h2>

              <div className="grid grid-cols-1 gap-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Meno a priezvisko *" className="input" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail *" className="input" />
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Ulica a číslo *" className="input" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Mesto *" className="input" />
                  <input value={postal} onChange={(e) => setPostal(e.target.value)} placeholder="PSČ *" className="input" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Spôsob platby</label>
                <select value={method} onChange={(e) => setMethod(e.target.value)} className="input mt-2">
                  <option value="card">Karta (simulovaná)</option>
                  <option value="cash">Dobierka (platba pri prevzatí)</option>
                </select>
              </div>

              <div className="pt-6">
                <button type="submit" className="btn-primary w-full" disabled={placing}>
                  {placing ? "Spracúvam..." : `Zaplať €${total.toFixed(2).replace('.', ',')}`}
                </button>
              </div>
            </form>

            <aside className="bg-card p-6">
              <h3 className="font-medium mb-4">Prehľad objednávky</h3>
              {items.length === 0 ? (
                <p className="text-muted-foreground">Váš košík je prázdny.</p>
              ) : (
                <div className="space-y-4">
                  {items.map((it) => (
                    <div key={`${it.id}-${it.size}`} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{it.name}</div>
                        <div className="text-sm text-muted-foreground">Veľkosť: {it.size} × {it.quantity}</div>
                      </div>
                      <div>€{(it.price * it.quantity).toFixed(2).replace('.', ',')}</div>
                    </div>
                  ))}

                  <div className="pt-4 border-t flex items-center justify-between">
                    <div className="font-medium">Spolu</div>
                    <div className="font-heading">€{total.toFixed(2).replace('.', ',')}</div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Checkout;
