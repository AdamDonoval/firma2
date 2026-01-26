import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";
import { useFavorites } from "@/lib/favorites";

type ProfileData = {
  name: string;
  email: string;
  phone?: string;
};

type Address = {
  id: string;
  label: string;
  street: string;
  city: string;
  postal: string;
};

type Payment = {
  id: string;
  brand: string;
  last4: string;
};

type Order = {
  id: string;
  date: string;
  status: string;
  total: number;
  items: { id: number; name: string; qty: number; price: number }[];
};

const PROFILE_KEY = "secondloop_profile_v1";
const ADDR_KEY = "secondloop_addresses_v1";
const PAY_KEY = "secondloop_payments_v1";
const ORDERS_KEY = "secondloop_orders_v1";

const sampleOrders = (): Order[] => [
  {
    id: "ORD-1001",
    date: new Date().toISOString(),
    status: "Doručená",
    total: 129.98,
    items: [
      { id: 1, name: "Shorts - Color Rust", qty: 1, price: 69.99 },
      { id: 4, name: "Summer Bag", qty: 1, price: 59.99 },
    ],
  },
];

const Profile = () => {
  const navigate = useNavigate();
  const { items: cartItems, clearCart } = useCart();
  const { favorites, removeFavorite } = useFavorites();

  const [tab, setTab] = useState<"account" | "orders" | "addresses" | "payments" | "favorites" | "settings">("account");

  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { name: "", email: "", phone: "" } as ProfileData;
  });

  const [addresses, setAddresses] = useState<Address[]>(() => {
    try {
      const raw = localStorage.getItem(ADDR_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    try {
      const raw = localStorage.getItem(PAY_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return sampleOrders();
  });

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(ADDR_KEY, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(PAY_KEY, JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const favoritesCount = favorites.length;
  const cartCount = cartItems.reduce((s, it) => s + it.quantity, 0);

  const addAddress = (addr: Omit<Address, "id">) => {
    const a: Address = { id: String(Date.now()), ...addr };
    setAddresses((s) => [...s, a]);
  };

  const removeAddress = (id: string) => setAddresses((s) => s.filter((a) => a.id !== id));

  const addPayment = (p: Omit<Payment, "id">) => {
    const pay: Payment = { id: String(Date.now()), ...p };
    setPayments((s) => [...s, pay]);
  };

  const removePayment = (id: string) => setPayments((s) => s.filter((p) => p.id !== id));

  const placeOrder = () => {
    if (cartItems.length === 0) return alert("Košík je prázdny.");
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      date: new Date().toISOString(),
      status: "Spracováva sa",
      total: cartItems.reduce((s, it) => s + it.price * it.quantity, 0),
      items: cartItems.map((it) => ({ id: it.id, name: it.name, qty: it.quantity, price: it.price })),
    };
    setOrders((s) => [newOrder, ...s]);
    clearCart();
    navigate("/checkout");
  };

  const logout = () => {
    // Clear local profile-sessions but keep persisted products etc.
    localStorage.removeItem(PROFILE_KEY);
    clearCart();
    // remove favorites individually since the context doesn't export a clear helper
    favorites.forEach((f) => removeFavorite(f.id));
    navigate("/");
  };

  // Small helpers for inline forms
  const [addrForm, setAddrForm] = useState({ label: "Domov", street: "", city: "", postal: "" });
  const [payForm, setPayForm] = useState({ brand: "Visa", last4: "0000" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-card p-6 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Účet</div>
                  <div className="font-medium text-lg">{profile.name || "Nepomenovaný používateľ"}</div>
                  <div className="text-sm text-muted-foreground">{profile.email}</div>
                </div>

                <nav className="space-y-1">
                  <button onClick={() => setTab("account")} className={`block w-full text-left py-2 ${tab === "account" ? "font-medium" : "text-muted-foreground"}`}>Údaje účtu</button>
                  <button onClick={() => setTab("orders")} className={`block w-full text-left py-2 ${tab === "orders" ? "font-medium" : "text-muted-foreground"}`}>Objednávky</button>
                  <button onClick={() => setTab("addresses")} className={`block w-full text-left py-2 ${tab === "addresses" ? "font-medium" : "text-muted-foreground"}`}>Adresa</button>
                  <button onClick={() => setTab("payments")} className={`block w-full text-left py-2 ${tab === "payments" ? "font-medium" : "text-muted-foreground"}`}>Platobné metódy</button>
                  <Link to="/favorites" className="block w-full text-left py-2 text-muted-foreground">Obľúbené ({favoritesCount})</Link>
                  <button onClick={() => setTab("settings")} className={`block w-full text-left py-2 ${tab === "settings" ? "font-medium" : "text-muted-foreground"}`}>Nastavenia</button>
                </nav>

                <div className="pt-4 border-t">
                  <div className="text-sm text-muted-foreground">Košík</div>
                  <div className="font-medium">{cartCount} položiek</div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={placeOrder} className="btn-primary flex-1">Objednať</button>
                    <button onClick={logout} className="border px-3">Odhlásiť</button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main */}
            <main className="lg:col-span-3">
              <div className="bg-card p-6">
                {/* Account */}
                {tab === "account" && (
                  <div>
                    <h2 className="section-title">Údaje účtu</h2>
                    <p className="text-muted-foreground">Aktualizujte svoje meno a kontaktné údaje.</p>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        alert("Údaje uložené.");
                      }}
                      className="mt-6 grid grid-cols-1 gap-4"
                    >
                      <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Meno a priezvisko" className="input" />
                      <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} placeholder="E-mail" className="input" />
                      <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="Telefón" className="input" />
                      <div className="flex gap-3 mt-2">
                        <button type="submit" className="btn-primary">Uložiť</button>
                        <button type="button" onClick={() => { setProfile({ name: "", email: "", phone: "" }); localStorage.removeItem(PROFILE_KEY); }} className="border px-4">Reset</button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Orders */}
                {tab === "orders" && (
                  <div>
                    <h2 className="section-title">Objednávky</h2>
                    <p className="text-muted-foreground">História vašich objednávok.</p>

                    <div className="mt-6 space-y-4">
                      {orders.length === 0 ? (
                        <p className="text-muted-foreground">Zatiaľ žiadne objednávky.</p>
                      ) : (
                        orders.map((o) => (
                          <div key={o.id} className="p-4 border rounded-md flex items-center justify-between">
                            <div>
                              <div className="font-medium">{o.id}</div>
                              <div className="text-sm text-muted-foreground">{new Date(o.date).toLocaleString()} · {o.status}</div>
                              <div className="text-sm text-muted-foreground mt-2">{o.items.length} položiek</div>
                            </div>
                            <div className="text-right">
                              <div className="font-medium">€{o.total.toFixed(2).replace('.', ',')}</div>
                              <Link to="#" className="text-sm text-primary mt-2 inline-block">Zobraziť</Link>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Addresses */}
                {tab === "addresses" && (
                  <div>
                    <h2 className="section-title">Adresy</h2>
                    <p className="text-muted-foreground">Uložte dodacie adresy pre rýchlejšie objednávanie.</p>

                    <div className="mt-6 grid grid-cols-1 gap-4">
                      {addresses.length === 0 && <p className="text-muted-foreground">Žiadne adresy.</p>}
                      {addresses.map((a) => (
                        <div key={a.id} className="p-4 border rounded-md flex items-center justify-between">
                          <div>
                            <div className="font-medium">{a.label}</div>
                            <div className="text-sm text-muted-foreground">{a.street}, {a.city} {a.postal}</div>
                          </div>
                          <div>
                            <button onClick={() => removeAddress(a.id)} className="text-sm text-red-600">Odstrániť</button>
                          </div>
                        </div>
                      ))}

                      <div className="pt-4 border-t">
                        <h3 className="font-medium mb-2">Pridať adresu</h3>
                        <div className="grid gap-3">
                          <input placeholder="Názov (Domov / Práca)" value={addrForm.label} onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })} className="input" />
                          <input placeholder="Ulica a číslo" value={addrForm.street} onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })} className="input" />
                          <div className="grid grid-cols-2 gap-3">
                            <input placeholder="Mesto" value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} className="input" />
                            <input placeholder="PSČ" value={addrForm.postal} onChange={(e) => setAddrForm({ ...addrForm, postal: e.target.value })} className="input" />
                          </div>
                          <div className="flex gap-3">
                            <button onClick={() => { addAddress(addrForm); setAddrForm({ label: "", street: "", city: "", postal: "" }); }} className="btn-primary">Pridať</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payments */}
                {tab === "payments" && (
                  <div>
                    <h2 className="section-title">Platobné metódy</h2>
                    <p className="text-muted-foreground">Uložte karty pre rýchlejšiu platbu (simulované).</p>

                    <div className="mt-6 grid gap-4">
                      {payments.length === 0 && <p className="text-muted-foreground">Žiadne uložené karty.</p>}
                      {payments.map((p) => (
                        <div key={p.id} className="p-4 border rounded-md flex items-center justify-between">
                          <div>
                            <div className="font-medium">{p.brand} •••• {p.last4}</div>
                          </div>
                          <div>
                            <button onClick={() => removePayment(p.id)} className="text-sm text-red-600">Odstrániť</button>
                          </div>
                        </div>
                      ))}

                      <div className="pt-4 border-t">
                        <h3 className="font-medium mb-2">Pridať kartu (simulácia)</h3>
                        <div className="grid gap-3">
                          <input placeholder="Značka (Visa/Mastercard)" value={payForm.brand} onChange={(e) => setPayForm({ ...payForm, brand: e.target.value })} className="input" />
                          <input placeholder="Posledné 4 čísla" value={payForm.last4} onChange={(e) => setPayForm({ ...payForm, last4: e.target.value })} className="input" />
                          <div className="flex gap-3">
                            <button onClick={() => { addPayment(payForm); setPayForm({ brand: "Visa", last4: "0000" }); }} className="btn-primary">Pridať</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Favorites quick view */}
                {tab === "favorites" && (
                  <div>
                    <h2 className="section-title">Obľúbené produkty</h2>
                    <p className="text-muted-foreground">Rýchly prehľad vašich obľúbených položiek.</p>
                    <div className="mt-6">
                      {favorites.length === 0 ? (
                        <p className="text-muted-foreground">Žiadne obľúbené</p>
                      ) : (
                        favorites.map((f) => (
                          <div key={f.id} className="flex items-center justify-between p-3 border rounded mb-2">
                            <div>
                              <div className="font-medium">{f.name}</div>
                              <div className="text-sm text-muted-foreground">€{f.price.toFixed(2).replace('.', ',')}</div>
                            </div>
                            <div className="flex gap-2">
                              <Link to={`/produkt/${f.id}`} className="border px-3 py-1">Zobraziť</Link>
                              <button onClick={() => removeFavorite(f.id)} className="text-sm text-red-600">Odstrániť</button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Settings */}
                {tab === "settings" && (
                  <div>
                    <h2 className="section-title">Nastavenia</h2>
                    <p className="text-muted-foreground">Spravujte svoj účet a bezpečnosť.</p>

                    <div className="mt-6 grid gap-4">
                      <button onClick={() => { localStorage.removeItem(PROFILE_KEY); alert('Profilové údaje vymazané.'); setProfile({ name: "", email: "", phone: "" }); }} className="border px-4 py-2">Vymazať profilové údaje</button>
                      <button onClick={() => { localStorage.removeItem(ADDR_KEY); localStorage.removeItem(PAY_KEY); setAddresses([]); setPayments([]); }} className="border px-4 py-2">Vymazať adresy a platby</button>
                    </div>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Profile;
