import { Link } from "react-router-dom";
import { Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-heading text-2xl font-semibold mb-4">SECOND LOOP</h3>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Transformujeme staré uteráky na jedinečné kúsky udržateľnej módy. 
              Každý produkt má svoj príbeh a pomáha chrániť našu planétu.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider uppercase">Navigácia</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Produkty
                </Link>
              </li>
              <li>
                <Link to="/proces" className="text-muted-foreground hover:text-foreground transition-colors">
                  Náš Proces
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-muted-foreground hover:text-foreground transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wider uppercase">Kontakt</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=secondloop.bratislava@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  secondloop.bratislava@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Instagram className="w-4 h-4" />
                <a
                  href="https://www.instagram.com/secondloop.bratislava/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  @secondloop.bratislava
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 SECOND LOOP. Všetky práva vyhradené.
          </p>
          <p className="text-sm text-muted-foreground">
            Udržateľná móda zo Slovenska
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
