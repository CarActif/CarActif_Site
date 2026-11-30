import { useEffect, useMemo, useState } from "react";
import supabase from "../supabase";
import "./GarantieSimulateur.css";

const eur = (n) =>
  Number(n).toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(Number(n)) ? 0 : 2, maximumFractionDigits: 2 }) + " €";

// Extension de garantie : la garantie de 3 mois est un forfait inclus, non modifiable.
// Ici l'acheteur ne module que la prolongation (6, 12, 24 mois), le niveau et les options.
const DUREE_INCLUSE = 3;

export default function GarantieSimulateur({ annee, kilometrage, marque, messageVide }) {
  const [niveaux, setNiveaux] = useState(null);
  const [duree, setDuree] = useState(null);
  const [code, setCode] = useState(null);
  const [opts, setOpts] = useState([]);

  useEffect(() => {
    const a = parseInt(String(annee ?? "").slice(0, 4), 10);
    const km = Number(kilometrage);
    if (!a || !Number.isFinite(km)) return setNiveaux([]);
    let actif = true;
    supabase.rpc("garantie_simulation", { p_annee: a, p_km: km, p_marque: marque ?? null }).then(({ data, error }) => {
      if (!actif) return;
      const liste = !error && Array.isArray(data) ? data : [];
      setNiveaux(liste);
      const premiere = [...new Set(liste.flatMap((n) => n.durees.map((d) => d.duree)))].filter((d) => d > DUREE_INCLUSE).sort((x, y) => x - y)[0];
      const niv = liste.find((n) => n.durees.some((d) => d.duree === premiere));
      setDuree(premiere ?? null);
      setCode(niv?.code ?? null);
      setOpts([]);
    });
    return () => { actif = false; };
  }, [annee, kilometrage, marque]);

  const dureesDispo = useMemo(
    () => [...new Set((niveaux || []).flatMap((n) => n.durees.map((d) => d.duree)))].filter((d) => d > DUREE_INCLUSE).sort((a, b) => a - b),
    [niveaux]
  );

  if (!niveaux) return messageVide ? <div className="gs gs--vide">Calcul en cours...</div> : null;
  if (niveaux.length === 0 || dureesDispo.length === 0) return messageVide ? <div className="gs gs--vide">{messageVide}</div> : null;

  const prixDe = (n, d) => n.durees.find((x) => x.duree === d)?.prix_ttc ?? null;
  const choisi = niveaux.find((n) => n.code === code);
  const choisiOk = choisi && prixDe(choisi, duree) != null;
  const optionsDispo = choisiOk ? choisi.options.filter((o) => o.duree === duree) : [];
  const optsChoisies = optionsDispo.filter((o) => opts.includes(o.code));
  const base = choisiOk ? prixDe(choisi, duree) : 0;
  const total = base + optsChoisies.reduce((s, o) => s + Number(o.prix_ttc), 0);

  const changerDuree = (d) => {
    setDuree(d);
    setOpts([]);
    if (choisi && prixDe(choisi, d) == null) {
      const alt = niveaux.find((n) => prixDe(n, d) != null);
      if (alt) setCode(alt.code);
    }
  };
  const changerNiveau = (c) => { setCode(c); setOpts([]); };

  return (
    <div className="gs">
      <div className="gs__top">
        <div>
          <span className="gs__kicker">Extension de garantie</span>
          <h3 className="gs__title">Prolongez votre protection</h3>
          <p className="gs__sub">Aux 3 mois offerts, ajoutez jusqu'à {Math.max(...dureesDispo)} mois de couverture, sans franchise.</p>
        </div>
        <div className="gs__seg" role="tablist" aria-label="Durée de l'extension">
          {dureesDispo.map((d) => (
            <button key={d} type="button" role="tab" aria-selected={d === duree}
              className={d === duree ? "on" : ""} onClick={() => changerDuree(d)}>
              {d} mois
            </button>
          ))}
        </div>
      </div>

      <div className="gs__niveaux">
        {niveaux.map((n) => {
          const p = prixDe(n, duree);
          const dispo = p != null;
          return (
            <button key={n.code} type="button" disabled={!dispo}
              className={"gs__niveau" + (n.code === code && dispo ? " on" : "")}
              onClick={() => changerNiveau(n.code)} aria-pressed={n.code === code && dispo}>
              <span className="gs__nom">{n.nom}</span>
              <span className="gs__plafond">{eur(n.plafond_eur)}</span>
              <span className="gs__plafond-l">de prise en charge par sinistre</span>
              <span className="gs__prix">{!dispo ? "Indisponible" : eur(p)}</span>
            </button>
          );
        })}
      </div>

      {optionsDispo.length > 0 && (
        <div className="gs__options">
          <span className="gs__opt-t">Options</span>
          {optionsDispo.map((o) => (
            <label key={o.code} className={"gs__opt" + (opts.includes(o.code) ? " on" : "")}>
              <input type="checkbox" checked={opts.includes(o.code)}
                onChange={() => setOpts((x) => (x.includes(o.code) ? x.filter((c) => c !== o.code) : [...x, o.code]))} />
              <span>{o.libelle}</span>
              <b>+ {eur(o.prix_ttc)}</b>
            </label>
          ))}
        </div>
      )}

      {choisiOk && (
        <div className="gs__total">
          <div>
            <span className="gs__total-l">Extension {choisi.nom} · {duree} mois</span>
            <span className="gs__total-d">Diagnostics jusqu'à {eur(choisi.diagnostics_ttc)} · assistance 24h/24</span>
          </div>
          <strong>{eur(total)}</strong>
        </div>
      )}
      <p className="gs__mention">
        Prix TTC indicatifs pour un véhicule standard, confirmés par votre agent. Couverture sous conditions, avec vétusté sauf option.
      </p>
    </div>
  );
}
