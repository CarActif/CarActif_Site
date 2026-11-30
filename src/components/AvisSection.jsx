import { useMemo, useState } from "react";
import { Star, ShieldCheck } from "lucide-react";
import "./AvisSection.css";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
const fmtNote = (n) => n.toFixed(1).replace(".", ",");

function Etoiles({ note, taille = 16 }) {
  return (
    <span className="avis-etoiles" role="img" aria-label={`${note} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={taille} aria-hidden="true" className={i <= Math.round(note) ? "on" : ""} />
      ))}
    </span>
  );
}

// avis: [{ n: prénom, v: ville, r: "acheteur"|"vendeur", s: note 1-5, d: date ISO, t: texte }]
export default function AvisSection({ avis, maquette = false }) {
  const [filtre, setFiltre] = useState("tous");
  const [tout, setTout] = useState(false);

  const stats = useMemo(() => {
    const total = avis.length;
    const moy = total ? avis.reduce((s, a) => s + a.s, 0) / total : 0;
    const rep = [5, 4, 3, 2, 1].map((k) => ({ k, nb: avis.filter((a) => a.s === k).length }));
    return { total, moy, rep };
  }, [avis]);

  if (!avis.length) return null;

  const liste = avis.filter((a) => filtre === "tous" || a.r === filtre);
  const visibles = tout ? liste : liste.slice(0, 6);
  const nbAch = avis.filter((a) => a.r === "acheteur").length;
  const nbVen = avis.length - nbAch;

  return (
    <section className="simple-section avis" data-reveal>
      <h2 className="simple-title">Ils nous ont fait confiance</h2>
      <p className="simple-sub">Acheteurs et vendeurs racontent leur expérience avec CarActif.</p>
      {maquette && <p className="avis-pill"><span aria-hidden="true">●</span> Aperçu de la maquette : exemples d'avis fictifs</p>}

      <div className="avis-resume">
        <div className="avis-note">
          <strong>{fmtNote(stats.moy)}</strong><span>/ 5</span>
          <Etoiles note={stats.moy} taille={22} />
          <small>{stats.total} avis</small>
        </div>
        <ul className="avis-barres" aria-label="Répartition des notes">
          {stats.rep.map(({ k, nb }) => (
            <li key={k}>
              <span>{k} <Star size={12} aria-hidden="true" /></span>
              <span className="avis-barre"><span style={{ width: `${(nb / stats.total) * 100}%` }} /></span>
              <span className="avis-nb">{nb}</span>
            </li>
          ))}
        </ul>
        <div className="avis-garanties">
          <span><ShieldCheck size={18} aria-hidden="true" /> Paiement sécurisé par séquestre</span>
          <span><ShieldCheck size={18} aria-hidden="true" /> Garantie mécanique 3 mois</span>
          {maquette && <em className="avis-maquette">Exemples fictifs, remplacés par les avis de nos clients au lancement</em>}
        </div>
      </div>

      <div className="avis-filtres" role="tablist" aria-label="Filtrer les avis">
        {[["tous", `Tous (${stats.total})`], ["acheteur", `Acheteurs (${nbAch})`], ["vendeur", `Vendeurs (${nbVen})`]].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={filtre === k} className={filtre === k ? "on" : ""}
            onClick={() => { setFiltre(k); setTout(false); }}>{l}</button>
        ))}
      </div>

      <div className="avis-grille">
        {visibles.map((a) => (
          <article key={a.n + a.d} className="avis-carte">
            <div className="avis-carte__top">
              <Etoiles note={a.s} />
              <time dateTime={a.d}>{fmtDate(a.d)}</time>
            </div>
            <p>{a.t}</p>
            <footer>
              <span className="avis-init" aria-hidden="true">{a.n[0]}</span>
              <span><b>{a.n}</b><small>{a.v}</small></span>
              <span className={"avis-role avis-role--" + a.r}>{a.r === "acheteur" ? "Acheteur" : "Vendeur"}</span>
            </footer>
          </article>
        ))}
      </div>

      {liste.length > 6 && (
        <button type="button" className="avis-plus" onClick={() => setTout((v) => !v)}>
          {tout ? "Voir moins" : `Voir les ${liste.length - 6} autres avis`}
        </button>
      )}
    </section>
  );
}
