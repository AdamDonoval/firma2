import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useFavorites } from "@/lib/favorites";

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6 fade-in">
            <h1 className="section-title">Obľúbené</h1>
            <p className="text-muted-foreground">
              Tu nájdeš svoje uložené produkty.
            </p>
          </div>

          <div className="mt-12 bg-card p-8">
            {favorites.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-6">Zatiaľ žiadne obľúbené položky.</p>
                <Link to="/" className="btn-primary">Prejdite na produkty</Link>
              </div>
            ) : (
              <div className="space-y-6">
                {favorites.map((f) => (
                  <div key={f.id} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-slate-100 overflow-hidden">
                        {f.image ? <img src={f.image} alt={f.name} className="w-full h-full object-cover" /> : null}
                      </div>
                      <div>
                        <div className="font-medium">{f.name}</div>
                        <div className="text-sm text-muted-foreground">€{f.price.toFixed(2).replace('.', ',')}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Link to={`/produkt/${f.id}`} className="border px-4 py-2">Zobraziť</Link>
                      <button onClick={() => removeFavorite(f.id)} className="text-sm text-red-600">Odstrániť</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Favorites;
