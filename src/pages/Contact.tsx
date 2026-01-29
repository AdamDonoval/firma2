import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Instagram, MapPin, Clock } from "lucide-react";

const CONTACT_EMAIL = "secondloop.bratislava@gmail.com";

const Contact = () => {
  const endpoint = ((import.meta as any)?.env?.VITE_CONTACT_ENDPOINT as string) || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | { ok: boolean; msg: string }>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ ok: false, msg: "Vyplňte meno, email a správu." });
      return;
    }

    // Require an endpoint for automatic sending. If not configured, show instructions to deploy webhook.
    if (!endpoint) {
      setStatus({ ok: false, msg: "Automatické odosielanie nie je nakonfigurované. Nasledujte README v /scripts/google-apps-script a nastavte VITE_CONTACT_ENDPOINT." });
      return;
    }

    setLoading(true);
    try {
      const subject = `Nová správa z webu – ${name || "neznámy"}`;
      const payload: any = { name, email, message, to: CONTACT_EMAIL, subject };
      const secret = ((import.meta as any)?.env?.VITE_CONTACT_SECRET as string) || "";
      if (secret) payload.secret = secret;

      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        const text = await resp.text();
        setStatus({ ok: false, msg: `Server error: ${text || resp.status}` });
      } else {
        setStatus({ ok: true, msg: "Správa bola odoslaná. Poslali sme potvrdenie na váš email." });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch (err: any) {
      setStatus({ ok: false, msg: `Chyba: ${err?.message || String(err)}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6 mb-16 fade-in">
              <span className="text-sm tracking-widest uppercase text-primary font-medium">
                Kontakt
              </span>
              <h1 className="section-title">Ozvite sa nám</h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Máte otázky o našich produktoch alebo chcete spolupracovať? Radi sa s vami spojíme.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <h2 className="font-heading text-2xl">Kontaktné údaje</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-medium mb-1">Email</h3>
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Instagram className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-medium mb-1">Instagram</h3>
                      <a
                        href="https://www.instagram.com/secondloop.bratislava/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        @secondloop.bratislava
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-medium mb-1">Adresa</h3>
                      <p className="text-muted-foreground">Bratislava, Slovensko</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <h3 className="font-medium mb-1">Pracovná doba</h3>
                      <p className="text-muted-foreground">Po - Pi: 9:00 - 17:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card p-8">
                <h2 className="font-heading text-2xl mb-6">Napíšte nám</h2>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Meno
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="Vaše meno"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="secondloop.bratislava@gmail.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Správa
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                      placeholder="Vaša správa..."
                    />
                  </div>

                  {status && (
                    <div className={`p-3 rounded ${status.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
                      {status.msg}
                    </div>
                  )}

                  <button type="submit" className="btn-primary w-full" disabled={loading}>
                    {loading ? "Odosielam..." : "Odoslať správu"}
                  </button>
                </form>

                <p className="text-xs text-muted-foreground mt-4">
                  Tip: Ak chcete, aby správy prišli automaticky na {CONTACT_EMAIL}, nastavte vo svojom hostingu alebo použite jednoduchý webhook (Formspree, Getform alebo vlastný Google Apps Script). Po nasadení vložte endpoint do premennej <code>VITE_CONTACT_ENDPOINT</code>.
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

export default Contact;
