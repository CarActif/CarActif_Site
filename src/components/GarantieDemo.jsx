import { useEffect, useState } from "react";
import GarantieSimulateur from "./GarantieSimulateur";
import "./GarantieDemo.css";

const ANNEE_MAX = new Date().getFullYear();
const MARQUES = ["Audi", "BMW", "Citroën", "Dacia", "DS", "Fiat", "Ford", "Hyundai", "Kia", "Mercedes-Benz", "Nissan", "Opel", "Peugeot", "Renault", "Seat", "Skoda", "Tesla", "Toyota", "Volkswagen", "Volvo"];

function useDebounced(valeur, ms = 300) {
  const [v, setV] = useState(valeur);
  useEffect(() => { const t = setTimeout(() => setV(valeur), ms); return () => clearTimeout(t); }, [valeur, ms]);
  return v;
}

export default function GarantieDemo() {
  const [annee, setAnnee] = useState(2019);
  const [km, setKm] = useState(90000);
  const [marque, setMarque] = useState("");
  const anneeD = useDebounced(annee);
  const kmD = useDebounced(km);

  const pct = (v, min, max) => ((v - min) / (max - min)) * 100;

  return (
    <div className="gd">
      <div className="gd__regl">
        <label className="gd__champ">
          <span className="gd__lab">Année <b>{annee}</b></span>
          <input type="range" min="2008" max={ANNEE_MAX} step="1" value={annee}
            style={{ "--p": pct(annee, 2008, ANNEE_MAX) + "%" }}
            onChange={(e) => setAnnee(Number(e.target.value))} aria-label="Année du véhicule" />
          <span className="gd__bornes"><span>2008</span><span>{ANNEE_MAX}</span></span>
        </label>
        <label className="gd__champ">
          <span className="gd__lab">Kilométrage <b>{km.toLocaleString("fr-FR")} km</b></span>
          <input type="range" min="0" max="250000" step="5000" value={km}
            style={{ "--p": pct(km, 0, 250000) + "%" }}
            onChange={(e) => setKm(Number(e.target.value))} aria-label="Kilométrage du véhicule" />
          <span className="gd__bornes"><span>0 km</span><span>250 000 km</span></span>
        </label>
        <label className="gd__champ gd__champ--marque">
          <span className="gd__lab">Marque</span>
          <select value={marque} onChange={(e) => setMarque(e.target.value)} aria-label="Marque du véhicule">
            <option value="">Autre / je ne sais pas</option>
            {MARQUES.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </label>
      </div>
      <GarantieSimulateur
        annee={anneeD}
        kilometrage={kmD}
        marque={marque || null}
        messageVide="Ce véhicule n'entre pas dans les conditions de garantie en ligne. Votre agent étudie votre cas lors de l'estimation."
      />
    </div>
  );
}
