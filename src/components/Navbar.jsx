import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, Car, Calculator, CircleHelp, ShieldCheck, MessageCircleQuestion, Users, Briefcase, Mail, ArrowRight, Sparkles } from "lucide-react";
import "./Navbar.css";
import "./NavbarMenu.css";

// Deux menus déroulants, comme sur Turismo : "Vendre" et "CarActif". Les liens directs restent à plat.
const MENUS = [
  {
    id: "vendre",
    label: "Vendre",
    titre: "Vendre ma voiture",
    items: [
      { to: "/vendre", label: "Vendez votre voiture", icone: Car },
      { to: "/estimation", label: "Estimation gratuite", icone: Calculator, badge: "Gratuit" },
      { to: "/comment-ca-marche", label: "Comment ça marche", icone: CircleHelp },
      { to: "/garantie", label: "Garantie 3 mois incluse", icone: ShieldCheck },
      { to: "/faq", label: "Questions fréquentes", icone: MessageCircleQuestion },
    ],
    promo: { kicker: "Estimation gratuite", titre: "Votre voiture vaut combien ?", texte: "Un conseiller vous rappelle très bientôt, sans engagement.", to: "/estimation", cta: "Estimer ma voiture" },
  },
  {
    id: "caractif",
    label: "CarActif",
    titre: "CarActif",
    items: [
      { to: "/equipe", label: "Notre équipe", icone: Users },
      { to: "/recrutement", label: "Recrutement", icone: Briefcase },
      { to: "/contact", label: "Contact", icone: Mail },
    ],
    promo: { kicker: "Un agent près de chez vous", titre: "Un conseiller dédié à votre secteur", texte: "Trouvez l'agent CarActif qui s'occupera de votre vente.", to: "/equipe", cta: "Voir nos agents" },
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null); // id du menu déroulant ouvert (ordinateur)
  const racine = useRef(null);
  const location = useLocation();

  const fermer = () => { setIsOpen(false); setMenu(null); };

  useEffect(() => { fermer(); }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fermeture au clic à l'extérieur et avec Échap
  useEffect(() => {
    if (!menu) return undefined;
    const clic = (e) => { if (racine.current && !racine.current.contains(e.target)) setMenu(null); };
    const touche = (e) => { if (e.key === "Escape") setMenu(null); };
    document.addEventListener("pointerdown", clic);
    document.addEventListener("keydown", touche);
    return () => { document.removeEventListener("pointerdown", clic); document.removeEventListener("keydown", touche); };
  }, [menu]);

  const lien = ({ isActive }) => (isActive ? "nav-link nav-link--active" : "nav-link");

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`} ref={racine}>
      <div className="navbar__inner">
        <NavLink to="/" className="logo" onClick={fermer}>
          <span className="logo-mot" aria-label="CarActif"><span className="logo-mot__car">Car</span><span className="logo-mot__actif">Actif</span></span>
        </NavLink>

        <div className={`nav-links ${isOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={fermer} className={lien}>Accueil</NavLink>

          {MENUS.map((m) => {
            const ouvert = menu === m.id;
            const actif = m.items.some((i) => location.pathname === i.to || location.pathname.startsWith(i.to + "/"));
            return (
              <div key={m.id} className={`nav-groupe ${ouvert ? "is-open" : ""}`}>
                <button
                  type="button"
                  className={`nav-link nav-trigger${actif ? " nav-link--active" : ""}`}
                  aria-expanded={ouvert}
                  aria-haspopup="true"
                  onClick={() => setMenu(ouvert ? null : m.id)}
                >
                  {m.label}
                  <ChevronDown size={15} aria-hidden="true" className="nav-chevron" />
                </button>

                <div className="nav-panneau" role="menu" aria-label={m.titre}>
                  <p className="nav-section">{m.titre}</p>
                  <ul className="nav-liste">
                    {m.items.map(({ to, label, icone: Icone, badge }) => (
                      <li key={to}>
                        <NavLink to={to} role="menuitem" onClick={fermer} className={({ isActive }) => `nav-item${isActive ? " is-active" : ""}`}>
                          <Icone size={18} aria-hidden="true" className="nav-item__ico" />
                          <span>{label}</span>
                          {badge && <em className="nav-badge">{badge}</em>}
                          <ChevronRight size={16} aria-hidden="true" className="nav-item__fleche" />
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                  <Link to={m.promo.to} onClick={fermer} className="nav-promo">
                    <span className="nav-promo__kicker"><Sparkles size={13} aria-hidden="true" />{m.promo.kicker}</span>
                    <strong>{m.promo.titre}</strong>
                    <span className="nav-promo__texte">{m.promo.texte}</span>
                    <span className="nav-promo__cta">{m.promo.cta}<ArrowRight size={15} aria-hidden="true" /></span>
                  </Link>
                </div>
              </div>
            );
          })}

          <NavLink to="/vehicules" onClick={fermer} className={lien}>Nos véhicules</NavLink>
          <Link to="/estimation" onClick={fermer} className="nav-cta nav-cta--mobile">Estimer ma voiture</Link>
        </div>

        <Link to="/estimation" onClick={fermer} className="nav-cta">Estimer ma voiture</Link>

        <button
          type="button"
          className={`burger ${isOpen ? "burger--open" : ""}`}
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
    </nav>
  );
}
