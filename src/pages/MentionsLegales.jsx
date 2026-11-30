import { Link } from "react-router-dom";
import usePageMeta from "../lib/usePageMeta";
import "./MentionsLegales.css";

export default function MentionsLegales() {
  usePageMeta("Mentions légales", "Mentions légales du site CarActif : éditeur, hébergement, rôle d'intermédiaire, responsabilité, propriété intellectuelle, médiation et droit applicable.");
  return (
    <div className="mentions-page glass-card">
      <h1>Mentions légales</h1>
      <p className="mentions-maj">Dernière mise à jour : 30 novembre 2026</p>

      <section>
        <h2>1. Éditeur du site</h2>
        <p>
          Le présent site (ci-après « le Site ») est édité par <strong>CarActif</strong>, société à responsabilité limitée à associé unique
          (SARL unipersonnelle), au capital de 1 500 €, soumise à l'impôt sur les sociétés.<br />
          Siège social : Dunkerque (59), Hauts-de-France, France.<br />
          Immatriculation : société en cours d'immatriculation au registre du commerce et des sociétés. Le numéro SIREN, la ville du greffe
          et le numéro de TVA intracommunautaire seront indiqués dès leur attribution.<br />
          Activité : intermédiaire de vente de véhicules d'occasion entre particuliers, par mandat de vente.<br />
          Contact : <a href="mailto:contact@caractif.fr">contact@caractif.fr</a>
        </p>
      </section>

      <section>
        <h2>2. Directeur de la publication</h2>
        <p>Charles Fournier, gérant de CarActif.</p>
      </section>

      <section>
        <h2>3. Hébergement</h2>
        <p>
          Le Site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).<br />
          Les données du Site et du service sont stockées dans une base de données fournie par Supabase (supabase.com).<br />
          Ces prestataires agissent comme sous-traitants de CarActif pour l'hébergement. Les transferts éventuels de données hors de
          l'Union européenne sont décrits dans la <Link to="/politique-confidentialite">politique de confidentialité</Link>.
        </p>
      </section>

      <section>
        <h2>4. Rôle de CarActif : un intermédiaire, pas le vendeur</h2>
        <p>
          CarActif agit en qualité de <strong>mandataire</strong> du vendeur, en vertu d'un mandat de vente signé avec lui. CarActif n'est
          ni le propriétaire, ni le vendeur, ni le garagiste des véhicules présentés. Elle ne détient pas les véhicules en stock : le
          vendeur les conserve jusqu'à la vente.
        </p>
        <p>
          La vente est conclue directement entre le vendeur et l'acheteur, tous deux particuliers. CarActif perçoit une commission fixe, indiquée
          au mandat, uniquement en cas de vente réalisée. Les modalités de chaque vente sont précisées dans les documents contractuels signés par
          les parties.
        </p>
      </section>

      <section>
        <h2>5. Annonces, descriptions et estimations</h2>
        <ul>
          <li>Les informations affichées sur les véhicules (caractéristiques, kilométrage, historique, état, équipements) proviennent du vendeur et des constatations réalisées par CarActif. Elles sont données de bonne foi, à titre informatif, et ne constituent pas un engagement contractuel de CarActif.</li>
          <li>Les photographies sont non contractuelles.</li>
          <li>Les prix affichés sont des prix de vente fixés par le vendeur. Ils s'entendent toutes taxes comprises pour un particulier et peuvent être modifiés à tout moment. Un véhicule peut être vendu avant le retrait de son annonce.</li>
          <li>Les estimations de prix communiquées par CarActif sont indicatives. Elles ne constituent ni une offre d'achat, ni un engagement de vente à ce prix, ni une garantie de résultat.</li>
          <li>L'acheteur est invité à contrôler le véhicule, ses papiers et ses documents avant de s'engager.</li>
        </ul>
      </section>

      <section>
        <h2>6. Services de partenaires</h2>
        <p>
          Certains services sont fournis par des partenaires indépendants de CarActif, notamment le paiement sécurisé par séquestre
          (CashSentinel), la garantie mécanique (Opteven) et la signature électronique des mandats (Dropbox Sign). Chaque partenaire est
          seul responsable de son service et de ses propres conditions, qui s'appliquent en plus des présentes mentions. CarActif n'est pas
          partie aux contrats que l'utilisateur conclut directement avec eux.
        </p>
      </section>

      <section>
        <h2>7. Responsabilité</h2>
        <p>
          CarActif s'efforce de fournir des informations exactes et à jour, mais ne garantit pas l'absence d'erreurs ou d'omissions.
          Le Site est accessible sans garantie de disponibilité continue : il peut être interrompu pour maintenance, mise à jour ou en cas
          de défaillance technique ou de force majeure. CarActif ne saurait être tenue responsable des dommages indirects liés à
          l'utilisation du Site ni de l'indisponibilité de celui-ci, dans la limite autorisée par la loi.
        </p>
        <p>
          Les droits des consommateurs prévus par la loi, notamment la garantie légale des vices cachés entre particuliers (articles 1641 et
          suivants du Code civil), ne sont pas affectés par les présentes mentions.
        </p>
      </section>

      <section>
        <h2>8. Propriété intellectuelle</h2>
        <p>
          L'ensemble des éléments du Site (marque et logo CarActif, textes, photographies, illustrations, mises en page, graphismes,
          code et bases de données) est la propriété exclusive de CarActif ou de ses partenaires et est protégé par le droit de la
          propriété intellectuelle. Toute reproduction, représentation, extraction, adaptation ou réutilisation, totale ou partielle, par quelque
          procédé que ce soit, sans autorisation écrite préalable, est interdite et peut constituer une contrefaçon sanctionnée par les
          articles L335-2 et suivants du Code de la propriété intellectuelle.
        </p>
        <p>
          Les photographies des véhicules sont la propriété de CarActif ou de leur vendeur, qui en autorise la diffusion sur le Site.
        </p>
      </section>

      <section>
        <h2>9. Liens hypertextes</h2>
        <p>
          Le Site peut contenir des liens vers des sites tiers. CarActif n'exerce aucun contrôle sur leur contenu et décline toute
          responsabilité à leur égard. Un lien vers le Site est autorisé s'il ne porte pas atteinte à l'image de CarActif et ne laisse pas
          croire à un partenariat ; CarActif peut demander son retrait à tout moment.
        </p>
      </section>

      <section>
        <h2>10. Données personnelles et cookies</h2>
        <p>
          Les données que vous nous transmettez sont traitées conformément au Règlement général sur la protection des données (RGPD) et à la
          loi Informatique et Libertés. Le responsable du traitement est CarActif. Les finalités, durées de conservation, destinataires et
          droits (accès, rectification, effacement, limitation, opposition, portabilité) sont détaillés dans la{" "}
          <Link to="/politique-confidentialite">politique de confidentialité</Link>. Pour les exercer :{" "}
          <a href="mailto:contact@caractif.fr">contact@caractif.fr</a>. Vous pouvez aussi saisir la CNIL (cnil.fr).
        </p>
        <p>
          Le Site n'utilise ni cookie publicitaire ni outil de mesure d'audience ou de suivi. Il n'enregistre sur votre appareil que ce qui est
          strictement nécessaire à son fonctionnement.
        </p>
      </section>

      <section>
        <h2>11. Signature électronique</h2>
        <p>
          Les mandats de vente peuvent être signés en ligne au moyen d'un service de signature électronique. Conformément aux articles 1366 et
          1367 du Code civil, l'écrit électronique a la même valeur probante que l'écrit papier, sous réserve que la personne dont il émane
          puisse être dûment identifiée et qu'il soit établi et conservé dans des conditions garantissant son intégrité.
        </p>
      </section>

      <section>
        <h2>12. Médiation de la consommation</h2>
        <p>
          Conformément aux articles L611-1 et suivants du Code de la consommation, tout consommateur a le droit de recourir gratuitement à un
          médiateur de la consommation en vue de la résolution amiable d'un litige qui l'oppose à un professionnel, après avoir d'abord tenté de
          le résoudre directement auprès de CarActif par une réclamation écrite à{" "}
          <a href="mailto:contact@caractif.fr">contact@caractif.fr</a>. Les coordonnées du médiateur désigné par CarActif seront indiquées ici dès
          sa désignation.
        </p>
      </section>

      <section>
        <h2>13. Signaler un contenu</h2>
        <p>
          Pour signaler un contenu manifestement illicite ou une atteinte à vos droits sur le Site, écrivez à{" "}
          <a href="mailto:contact@caractif.fr">contact@caractif.fr</a> en indiquant votre identité, l'adresse de la page concernée et les motifs
          de votre demande.
        </p>
      </section>

      <section>
        <h2>14. Droit applicable et litiges</h2>
        <p>
          Les présentes mentions sont soumises au droit français. En cas de litige, et à défaut de solution amiable, les tribunaux français sont
          compétents, sous réserve des règles impératives de compétence applicables aux consommateurs, qui peuvent saisir la juridiction du lieu où
          ils demeurent.
        </p>
      </section>

      <section>
        <h2>15. Modification</h2>
        <p>
          CarActif peut modifier les présentes mentions à tout moment pour les adapter à l'évolution de la loi ou de ses services. La version en
          vigueur est celle publiée sur le Site, dont la date de dernière mise à jour figure en tête de page.
        </p>
      </section>
    </div>
  );
}
