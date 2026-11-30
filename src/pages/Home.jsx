import { Fragment, useEffect, useRef, useState } from "react";
import supabase from "../supabase";
import "./Home.css";
import { Link } from "react-router-dom";
import usePageMeta from "../lib/usePageMeta";
import "./HomeExtra.css";
import "./HomeFx.css";
import { MapPin, ClipboardCheck, Lock, KeyRound, ArrowRight } from "lucide-react";
import AvisSection from "../components/AvisSection";
import { AVIS_MAQUETTE } from "../data/avisMaquette";
import Dashboard from "../components/Dashboard";
import { MANDAT_CARD_SELECT } from "../utils/mandats";

// Révèle les éléments au fur et à mesure du défilement (une seule fois chacun)
function useReveal(racine) {
  useEffect(() => {
    const el = racine.current;
    if (!el) return undefined;
    const cibles = el.querySelectorAll("[data-reveal]");
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cibles.forEach((c) => c.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: "0px 0px 25% 0px" });
    cibles.forEach((c) => io.observe(c));
    return () => io.disconnect();
  });
}

const Mots = ({ texte }) => texte.split(" ").map((m, i) => (
  <Fragment key={i}>
    <span className="fx-mot"><span style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{m}</span></span>{" "}
  </Fragment>
));

function modeMaquette() {
  try {
    if (new URLSearchParams(window.location.search).has("maquette")) sessionStorage.setItem("maquette", "1");
    return sessionStorage.getItem("maquette") === "1";
  } catch { return false; }
}

export default function Home() {
  const racine = useRef(null);
  useReveal(racine);
  usePageMeta(
    "Vendez votre voiture sans effort",
    "CarActif vend votre voiture entre particuliers : estimation à domicile, annonce, visites, paiement sécurisé par séquestre et garantie 3 mois incluse. Estimation gratuite et sans engagement."
  );
  const [vehicules, setVehicules] = useState([]);
  const [heroUrl, setHeroUrl] = useState(""); // <- Ajouté pour l’URL dynamique

  useEffect(() => {
    // Fetch les véhicules récents
    const fetchVehicules = async () => {
      const { data } = await supabase.from("mandats").select(MANDAT_CARD_SELECT).eq("statut", "Publié").order("date_ajout", { ascending: false }).limit(10);
      setVehicules(data || []);
    };
    fetchVehicules();

    // Récupérer l’URL de la photo hero dans Supabase Storage
    // Correction : PAS DE DOUBLE SLASH ! 
    // Bucket = photo-profil, filename = photo-hero.jpg
    const path = "photo-hero.jpg";
    const { data } = supabase.storage.from("photo-profil").getPublicUrl(path);
    if (data?.publicUrl) setHeroUrl(data.publicUrl);
  }, []);

  return (
    <div className="home-wrapper" ref={racine}>
      <div className="home">
        <div className="hero-section fx-hero">
          {heroUrl && <div className="fx-hero-bg" style={{ backgroundImage: `url('${heroUrl}')` }} aria-hidden="true" />}
          <div className="fx-hero-voile" aria-hidden="true" />
          <div className="hero-content fx-hero-content">
            <h1><Mots texte="Vendez votre voiture sans effort" /></h1>
            <p className="fx-rise" style={{ animationDelay: "0.7s" }}>Nous venons chez vous, nous nous occupons de tout, vous gardez votre voiture jusqu'à la vente.</p>
            <div className="hero-actions fx-glass fx-rise" style={{ animationDelay: "0.85s" }}>
              <Link to="/estimation" className="hero-btn hero-btn--main fx-cta">Estimer ma voiture</Link>
              <Link to="/comment-ca-marche" className="hero-btn hero-btn--ghost">Comment ça marche</Link>
            </div>
          </div>
        </div>

        <ul className="trust-bar fx-rise" style={{ animationDelay: "1s" }}>
          <li>Estimation gratuite, sans engagement</li>
          <li>Paiement sécurisé par séquestre</li>
          <li>Garantie 3 mois incluse</li>
        </ul>

        <section className="simple-section" data-reveal>
          <h2 className="simple-title">Nos véhicules en vente</h2>
          <div className="mx-auto mt-8 max-w-7xl">
            <Dashboard vehicules={vehicules} limit={4} />
          </div>
          <div className="mt-8 text-center">
            <Link to="/vehicules" className="btn-primary px-8 py-3 text-sm no-underline">Voir tous nos véhicules</Link>
          </div>
        </section>

        <section className="simple-section simple-section--tint" data-reveal>
          <h2 className="simple-title">Comment ça marche</h2>
          <p className="simple-sub">Vous ne gérez rien : on s'occupe de tout, de l'estimation à la remise des clés.</p>
          <ol className="steps-row steps-row--4">
            <li data-reveal style={{ "--i": 0 }}><span className="step-ico"><MapPin size={22} aria-hidden="true" /></span><span className="step-n">Étape 1</span><strong>Estimation chez vous</strong><span>Un agent de votre secteur estime votre voiture, sans engagement.</span></li>
            <li data-reveal style={{ "--i": 1 }}><span className="step-ico"><ClipboardCheck size={22} aria-hidden="true" /></span><span className="step-n">Étape 2</span><strong>Contrôle et annonce</strong><span>Votre voiture est contrôlée, puis nous gérons annonce, appels et visites.</span></li>
            <li data-reveal style={{ "--i": 2 }}><span className="step-ico"><Lock size={22} aria-hidden="true" /></span><span className="step-n">Étape 3</span><strong>Paiement sécurisé</strong><span>Les fonds de l'acheteur sont bloqués sur séquestre avant la remise des clés.</span></li>
            <li data-reveal style={{ "--i": 3 }}><span className="step-ico"><KeyRound size={22} aria-hidden="true" /></span><span className="step-n">Étape 4</span><strong>Remise et versement</strong><span>Vous recevez le prix net convenu dès que la vente est finalisée.</span></li>
          </ol>
          <Link to="/comment-ca-marche" className="steps-lien">Voir le détail <ArrowRight size={16} aria-hidden="true" /></Link>
        </section>

        <AvisSection avis={modeMaquette() ? AVIS_MAQUETTE : []} maquette />

        <section className="simple-section" data-reveal>
          <h2 className="simple-title">Nos partenaires</h2>
          <ul className="partners-row">
            <li data-reveal style={{ "--i": 0 }}><strong>CashSentinel</strong><span>Paiement sécurisé par séquestre</span></li>
            <li data-reveal style={{ "--i": 1 }}><strong>Opteven</strong><span>Garantie mécanique 3 mois</span></li>
            <li data-reveal style={{ "--i": 2 }}><strong>Dropbox Sign</strong><span>Signature électronique du mandat</span></li>
          </ul>
        </section>

        <section className="final-cta" data-reveal>
          <h2>Prêt à vendre ?</h2>
          <p>Estimation gratuite et sans engagement.</p>
          <Link to="/estimation" className="hero-btn hero-btn--main">Estimer ma voiture</Link>
          <p className="final-links"><Link to="/faq">Questions fréquentes</Link> · <Link to="/garantie">Garantie incluse</Link></p>
        </section>
      </div>
    </div>
  );
}
