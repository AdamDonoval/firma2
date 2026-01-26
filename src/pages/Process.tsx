import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowDown, Building2, Scissors, Sparkles, Package } from "lucide-react";

// process step images (you added these into src/assets)
import proces1 from "@/assets/proces1.png";
import proces2 from "@/assets/proces2.png";
import proces3 from "@/assets/proces3.png";
import proces4 from "@/assets/proces4.png";

const processSteps = [
  {
    number: "01",
    icon: Building2,
    title: "Zber uterákov",
    description:
      "Spolupracujeme s hotelmi a wellness centrami po celom Slovensku. Zbierame uteráky, ktoré už nespĺňajú ich štandardy, ale stále majú kvalitný materiál. Tým zachraňujeme tony textilu pred skončením na skládke.",
    details: [
      "Partnerstvo s 3 hotelmi",
      "Mesačný zber 50 kg materiálu",
      "Prísna kontrola kvality",
    ],
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Čistenie a príprava",
    description:
      "Každý uterák prechádza dôkladným čistením pomocou ekologických prostriedkov. Triedime materiál podľa farby, hrúbky a kvality. Len najlepšie kusy postupujú do výroby.",
    details: [
      "Ekologické čistiace prostriedky",
      "Triedenie podľa 12 kategórií",
      "Dezinfekcia pri vysokých teplotách",
    ],
  },
  {
    number: "03",
    icon: Scissors,
    title: "Dizajn a strih",
    description:
      "Naši dizajnéri vytvárajú strihy, ktoré maximalizujú využitie materiálu. Každý kúsok je navrhnutý tak, aby zachoval unikátnu textúru froté a zároveň vyzeral moderne a štýlovo.",
    details: [
      "Minimálny odpad pri strihu",
      "Originálne dizajny",
      "Zachovanie charakteru materiálu",
    ],
  },
  {
    number: "04",
    icon: Package,
    title: "Ručná výroba",
    description:
      "Všetky naše produkty sú šité ručne v našej dielni v Bratislave. Každý kúsok prechádza finálnou kontrolou kvality pred tým, ako opustí našu dielňu.",
    details: [
      "Lokálna výroba na Slovensku",
      "Kvalitné šitie",
      "Individuálna kontrola",
    ],
  },
];

const stats = [
  { value: "2,500+", label: "Zachránených uterákov" },
  { value: "85%", label: "Zníženie odpadu" },
  { value: "100%", label: "Ekologická výroba" },
  { value: "3", label: "Hotelových partnerov" },
];

const Process = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6 fade-in">
            <span className="text-sm tracking-widest uppercase text-primary font-medium">
              Náš proces
            </span>
            <h1 className="section-title">
              Z uteráka na<br />
              <span className="italic font-bold">módny kúsok</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Objavte, ako transformujeme vyradené hotelové uteráky na jedinečné
              kúsky udržateľnej módy. Každý krok je premyslený s ohľadom na
              kvalitu a životné prostredie.
            </p>
            <ArrowDown className="w-6 h-6 mx-auto text-muted-foreground animate-bounce mt-8" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-4xl md:text-5xl font-semibold text-primary">
                  {stat.value}
                </div>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="space-y-32">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    <span className="font-heading text-6xl text-muted-foreground/30">
                      {step.number}
                    </span>
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl">{step.title}</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-foreground/80">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="aspect-square bg-card flex items-center justify-center overflow-hidden">
                    {/* show the matching process image for the step */}
                    <img
                      src={[proces1, proces2, proces3, proces4][index]}
                      alt={`${step.title} - krok ${step.number}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="section-title">Naša misia</h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Veríme, že móda môže byť krásna a zároveň šetrná k planéte. Naším
              cieľom je ukázať, že recyklácia nie je kompromis – je to príležitosť
              vytvoriť niečo výnimočné. Každý uterák má svoj príbeh a my mu dávame
              nový začiatok.
            </p>
            <p className="text-primary-foreground/60 italic font-heading text-xl">
              "Každý kúsok, ktorý vytvoríme, je malým krokom k lepšej budúcnosti."
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Process;
