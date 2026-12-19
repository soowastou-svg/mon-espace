import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, BriefcaseBusiness, Heart, Handshake,
  CalendarDays, Target, ChartNoAxesCombined, Settings,
  Plus, Search, Bell, CheckCircle2, Circle, Clock3,
  Trash2, Pencil, X, Menu, ChevronRight, Sparkles,
  ListTodo, CalendarCheck, ArrowUpRight, Sun,
  Building2, Send, ClipboardCheck
} from "lucide-react";
import "./App.css";

function Reunions() {
  const STORAGE_KEY = "akssil-reunions";
  const DRAFT_KEY = "akssil-reunion-brouillon";

  const formulaireVide = {
    titre: "",
    date: new Date().toISOString().slice(0, 10),
    heure: "",
    lieu: "",
    organisateur: "",
    participants: "",
    type: "Réunion de travail",
    ordreDuJour: "",
    notes: "",
    decisions: "",
    actions: "",
    statutCompteRendu: "À rédiger",
    dateTransmission: "",
    destinataire: "",
    observations: "",
  };

  const [reunions, setReunions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState(() => {
    try {
      return {
        ...formulaireVide,
        ...JSON.parse(localStorage.getItem(DRAFT_KEY)),
      };
    } catch {
      return formulaireVide;
    }
  });

  const [editionId, setEditionId] = useState(null);
  const [reunionOuverte, setReunionOuverte] = useState(null);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reunions));
  }, [reunions]);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
  }, [form]);

  const modifierChamp = (e) => {
    setForm((ancien) => ({
      ...ancien,
      [e.target.name]: e.target.value,
    }));
  };

  const nouvelleReunion = () => {
    setEditionId(null);
    setForm(formulaireVide);
    setReunionOuverte(null);
  };

  const enregistrer = (e) => {
    e.preventDefault();

    if (!form.titre.trim() || !form.date) return;

    if (editionId) {
      setReunions((anciens) =>
        anciens.map((r) =>
          r.id === editionId ? { ...form, id: editionId } : r
        )
      );
    } else {
      setReunions((anciens) => [
        { ...form, id: Date.now() },
        ...anciens,
      ]);
    }

    setForm(formulaireVide);
    setEditionId(null);
    setReunionOuverte(null);
    localStorage.removeItem(DRAFT_KEY);
  };

  const modifier = (reunion) => {
    setEditionId(reunion.id);
    setForm({ ...formulaireVide, ...reunion });
    setReunionOuverte(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const supprimer = (id) => {
    if (window.confirm("Supprimer définitivement cette réunion ?")) {
      setReunions((anciens) => anciens.filter((r) => r.id !== id));
      if (reunionOuverte === id) setReunionOuverte(null);
    }
  };

  const reunionsFiltrees = reunions.filter((r) =>
    `${r.titre} ${r.lieu} ${r.organisateur} ${r.participants}`
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  const comptesRendusTransmis = reunions.filter(
    (r) => r.statutCompteRendu === "Transmis"
  ).length;

  const comptesRendusArediger = reunions.filter(
    (r) => r.statutCompteRendu === "À rédiger"
  ).length;

  return (
    <section className="reunions-page">
      <div className="welcome-section">
        <div>
          <div className="eyebrow">ORGANISATION PROFESSIONNELLE</div>
          <h1>Mes réunions</h1>
          <p>
            Prépare, documente et conserve l'historique de tes réunions
            professionnelles.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={nouvelleReunion}
        >
          <Plus size={17} /> Nouvelle réunion
        </button>
      </div>

      <div className="reunions-statistiques">
        <div>
          <span>Total des réunions</span>
          <strong>{reunions.length}</strong>
        </div>
        <div>
          <span>Comptes rendus à rédiger</span>
          <strong>{comptesRendusArediger}</strong>
        </div>
        <div>
          <span>Comptes rendus transmis</span>
          <strong>{comptesRendusTransmis}</strong>
        </div>
      </div>

      <form className="reunion-form" onSubmit={enregistrer}>
        <h2>{editionId ? "Modifier la réunion" : "Enregistrer une réunion"}</h2>

        <div className="reunion-grid">
          <label>
            Sujet ou intitulé de la réunion *
            <input
              name="titre"
              value={form.titre}
              onChange={modifierChamp}
              placeholder="Ex. Réunion de suivi des activités"
              required
            />
          </label>

          <label>
            Type de réunion
            <select name="type" value={form.type} onChange={modifierChamp}>
              <option>Réunion de travail</option>
              <option>Réunion administrative</option>
              <option>Réunion technique</option>
              <option>Réunion de coordination</option>
              <option>Formation</option>
              <option>Autre</option>
            </select>
          </label>

          <label>
            Date *
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={modifierChamp}
              required
            />
          </label>

          <label>
            Heure
            <input
              type="time"
              name="heure"
              value={form.heure}
              onChange={modifierChamp}
            />
          </label>

          <label>
            Lieu
            <input
              name="lieu"
              value={form.lieu}
              onChange={modifierChamp}
              placeholder="Lieu de la réunion"
            />
          </label>

          <label>
            Organisateur
            <input
              name="organisateur"
              value={form.organisateur}
              onChange={modifierChamp}
              placeholder="Nom de l'organisateur"
            />
          </label>

          <label className="reunion-large">
            Participants et fonctions
            <textarea
              name="participants"
              value={form.participants}
              onChange={modifierChamp}
              rows="3"
              placeholder="Indique les participants et leurs fonctions..."
            />
          </label>

          <label className="reunion-large">
            Ordre du jour
            <textarea
              name="ordreDuJour"
              value={form.ordreDuJour}
              onChange={modifierChamp}
              rows="4"
              placeholder="Les différents points à aborder..."
            />
          </label>

          <label className="reunion-large">
            Notes de réunion
            <textarea
              className="reunion-notes"
              name="notes"
              value={form.notes}
              onChange={modifierChamp}
              rows="9"
              placeholder="Rédige ici tes notes pendant ou après la réunion..."
            />
            <small>Les notes sont sauvegardées automatiquement dans ton navigateur.</small>
          </label>

          <label className="reunion-large">
            Décisions prises
            <textarea
              name="decisions"
              value={form.decisions}
              onChange={modifierChamp}
              rows="4"
              placeholder="Consigne les décisions prises..."
            />
          </label>

          <label className="reunion-large">
            Actions à suivre
            <textarea
              name="actions"
              value={form.actions}
              onChange={modifierChamp}
              rows="4"
              placeholder="Actions, responsables et échéances..."
            />
          </label>

          <label>
            État du compte rendu
            <select
              name="statutCompteRendu"
              value={form.statutCompteRendu}
              onChange={modifierChamp}
            >
              <option>À rédiger</option>
              <option>Rédigé</option>
              <option>Transmis</option>
            </select>
          </label>

          <label>
            Date de transmission
            <input
              type="date"
              name="dateTransmission"
              value={form.dateTransmission}
              onChange={modifierChamp}
            />
          </label>

          <label>
            Compte rendu transmis à
            <input
              name="destinataire"
              value={form.destinataire}
              onChange={modifierChamp}
              placeholder="Nom du destinataire"
            />
          </label>

          <label className="reunion-large">
            Observations complémentaires
            <textarea
              name="observations"
              value={form.observations}
              onChange={modifierChamp}
              rows="3"
              placeholder="Autres informations utiles..."
            />
          </label>
        </div>

        <div className="reunion-actions-form">
          <button type="submit" className="primary-button">
            {editionId ? "Enregistrer les modifications" : "Enregistrer la réunion"}
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={nouvelleReunion}
          >
            Annuler
          </button>
        </div>
      </form>

      <div className="reunions-historique">
        <div className="reunions-historique-header">
          <h2>Historique des réunions</h2>
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher une réunion..."
          />
        </div>

        {reunionsFiltrees.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={35} />
            <h3>Aucune réunion enregistrée</h3>
            <p>Les réunions enregistrées apparaîtront ici.</p>
          </div>
        ) : (
          reunionsFiltrees
            .slice()
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((reunion) => (
              <article className="reunion-card" key={reunion.id}>
                <div className="reunion-card-header">
                  <div>
                    <h3>{reunion.titre}</h3>
                    <p>
                      {reunion.date}
                      {reunion.heure ? ` à ${reunion.heure}` : ""}
                      {reunion.lieu ? ` · ${reunion.lieu}` : ""}
                    </p>
                  </div>
                  <span className={`reunion-badge ${
                    reunion.statutCompteRendu === "Transmis"
                      ? "transmis"
                      : reunion.statutCompteRendu === "Rédigé"
                      ? "redige"
                      : ""
                  }`}>
                    {reunion.statutCompteRendu}
                  </span>
                </div>

                <p className="reunion-organisateur">
                  {reunion.type} · Organisateur : {reunion.organisateur || "Non renseigné"}
                </p>

                <button
                  type="button"
                  className="reunion-detail-button"
                  onClick={() =>
                    setReunionOuverte(
                      reunionOuverte === reunion.id ? null : reunion.id
                    )
                  }
                >
                  {reunionOuverte === reunion.id
                    ? "Masquer les détails"
                    : "Consulter les détails"}
                  <ChevronRight size={16} />
                </button>

                {reunionOuverte === reunion.id && (
                  <div className="reunion-details">
                    {[
                      ["Participants", reunion.participants],
                      ["Ordre du jour", reunion.ordreDuJour],
                      ["Notes", reunion.notes],
                      ["Décisions", reunion.decisions],
                      ["Actions à suivre", reunion.actions],
                      ["Date de transmission", reunion.dateTransmission],
                      ["Destinataire", reunion.destinataire],
                      ["Observations", reunion.observations],
                    ].map(([titre, contenu]) =>
                      contenu ? (
                        <div className="reunion-detail-bloc" key={titre}>
                          <strong>{titre}</strong>
                          <p>{contenu}</p>
                        </div>
                      ) : null
                    )}
                  </div>
                )}

                <div className="reunion-card-actions">
                  <button type="button" onClick={() => modifier(reunion)}>
                    <Pencil size={15} /> Modifier
                  </button>
                  <button type="button" onClick={() => supprimer(reunion.id)}>
                    <Trash2 size={15} /> Supprimer
                  </button>
                </div>
              </article>
            ))
        )}
      </div>
    </section>
  );
}


function TravauxConfies() {
  const STORAGE_KEY = "akssil-travaux";

  const [travaux, setTravaux] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [editionId, setEditionId] = useState(null);

  const [form, setForm] = useState({
    titre: "",
    personne: "",
    fonction: "",
    dateReception: new Date().toISOString().slice(0, 10),
    dateLimite: "",
    priorite: "Normale",
    statut: "En attente",
    description: "",
    dateRemise: "",
    destinataire: "",
    observations: "",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(travaux));
  }, [travaux]);

  const modifierChamp = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const reinitialiser = () => {
    setEditionId(null);
    setForm({
      titre: "",
      personne: "",
      fonction: "",
      dateReception: new Date().toISOString().slice(0, 10),
      dateLimite: "",
      priorite: "Normale",
      statut: "En attente",
      description: "",
      dateRemise: "",
      destinataire: "",
      observations: "",
    });
  };

  const enregistrer = (e) => {
    e.preventDefault();

    if (!form.titre.trim()) return;

    if (editionId) {
      setTravaux((anciens) =>
        anciens.map((t) =>
          t.id === editionId ? { ...form, id: editionId } : t
        )
      );
    } else {
      setTravaux((anciens) => [
        { ...form, id: Date.now() },
        ...anciens,
      ]);
    }

    reinitialiser();
  };

  const modifier = (travail) => {
    setEditionId(travail.id);
    setForm({ ...travail });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const supprimer = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce travail ?")) {
      setTravaux((anciens) => anciens.filter((t) => t.id !== id));
    }
  };

  const aujourdHui = new Date().toISOString().slice(0, 10);

  const estEnRetard = (travail) =>
    travail.dateLimite &&
    travail.dateLimite < aujourdHui &&
    !["Terminé", "Transmis"].includes(travail.statut);

  const nombreEnRetard = travaux.filter(estEnRetard).length;
  const nombreEnCours = travaux.filter(
    (t) => t.statut === "En cours"
  ).length;
  const nombreTermines = travaux.filter(
    (t) => ["Terminé", "Transmis"].includes(t.statut)
  ).length;

  return (
    <section className="travaux-page">
      <div className="welcome-section">
        <div>
          <div className="eyebrow">ORGANISATION PROFESSIONNELLE</div>
          <h1>Mes travaux confiés</h1>
          <p>
            Enregistre les travaux reçus, suis leur avancement
            et garde une trace de leur transmission.
          </p>
        </div>
      </div>

      <div className="travaux-statistiques">
        <div>
          <span>Total des travaux</span>
          <strong>{travaux.length}</strong>
        </div>
        <div>
          <span>En cours</span>
          <strong>{nombreEnCours}</strong>
        </div>
        <div>
          <span>Terminés / transmis</span>
          <strong>{nombreTermines}</strong>
        </div>
        <div>
          <span>En retard</span>
          <strong>{nombreEnRetard}</strong>
        </div>
      </div>

      <form className="travaux-form" onSubmit={enregistrer}>
        <h2>{editionId ? "Modifier le travail" : "Enregistrer un travail confié"}</h2>

        <div className="travaux-form-grid">
          <label>
            Intitulé du travail *
            <input
              name="titre"
              value={form.titre}
              onChange={modifierChamp}
              placeholder="Ex. Préparer un rapport de visite"
              required
            />
          </label>

          <label>
            Travail confié par
            <input
              name="personne"
              value={form.personne}
              onChange={modifierChamp}
              placeholder="Nom de la personne"
            />
          </label>

          <label>
            Fonction de la personne
            <input
              name="fonction"
              value={form.fonction}
              onChange={modifierChamp}
              placeholder="Ex. Chef de service"
            />
          </label>

          <label>
            Date de réception
            <input
              type="date"
              name="dateReception"
              value={form.dateReception}
              onChange={modifierChamp}
            />
          </label>

          <label>
            Date limite
            <input
              type="date"
              name="dateLimite"
              value={form.dateLimite}
              onChange={modifierChamp}
            />
          </label>

          <label>
            Priorité
            <select
              name="priorite"
              value={form.priorite}
              onChange={modifierChamp}
            >
              <option>Faible</option>
              <option>Normale</option>
              <option>Élevée</option>
              <option>Urgente</option>
            </select>
          </label>

          <label>
            État d'avancement
            <select
              name="statut"
              value={form.statut}
              onChange={modifierChamp}
            >
              <option>En attente</option>
              <option>En cours</option>
              <option>En attente d'informations</option>
              <option>Terminé</option>
              <option>Transmis</option>
            </select>
          </label>

          <label className="travaux-large">
            Description et instructions
            <textarea
              name="description"
              value={form.description}
              onChange={modifierChamp}
              placeholder="Décris le travail demandé et les consignes..."
              rows="4"
            />
          </label>

          <label>
            Date de remise
            <input
              type="date"
              name="dateRemise"
              value={form.dateRemise}
              onChange={modifierChamp}
            />
          </label>

          <label>
            Travail remis à
            <input
              name="destinataire"
              value={form.destinataire}
              onChange={modifierChamp}
              placeholder="Nom du destinataire"
            />
          </label>

          <label className="travaux-large">
            Observations et difficultés rencontrées
            <textarea
              name="observations"
              value={form.observations}
              onChange={modifierChamp}
              placeholder="Ajoute tes observations..."
              rows="3"
            />
          </label>
        </div>

        <div className="travaux-form-actions">
          <button type="submit" className="primary-button">
            {editionId ? "Enregistrer les modifications" : "Enregistrer le travail"}
          </button>

          {editionId && (
            <button type="button" onClick={reinitialiser} className="secondary-button">
              Annuler
            </button>
          )}
        </div>
      </form>

      <div className="travaux-liste">
        <h2>Historique des travaux</h2>

        {travaux.length === 0 ? (
          <div className="empty-state">
            <ClipboardCheck size={35} />
            <h3>Aucun travail enregistré</h3>
            <p>Les travaux que tu ajouteras apparaîtront ici.</p>
          </div>
        ) : (
          travaux.map((travail) => (
            <article className="travail-card" key={travail.id}>
              <div className="travail-card-header">
                <div>
                  <h3>{travail.titre}</h3>
                  <p>
                    Confié par : {travail.personne || "Non renseigné"}
                    {travail.fonction ? ` — ${travail.fonction}` : ""}
                  </p>
                </div>

                <span className={`travail-statut ${
                  estEnRetard(travail) ? "retard" : ""
                }`}>
                  {estEnRetard(travail) ? "En retard" : travail.statut}
                </span>
              </div>

              <div className="travail-infos">
                <span>Reçu le : {travail.dateReception || "—"}</span>
                <span>Échéance : {travail.dateLimite || "Non définie"}</span>
                <span>Priorité : {travail.priorite}</span>
                <span>Date de remise : {travail.dateRemise || "—"}</span>
              </div>

              {travail.description && (
                <p className="travail-description">
                  <strong>Instructions :</strong> {travail.description}
                </p>
              )}

              {travail.destinataire && (
                <p><strong>Remis à :</strong> {travail.destinataire}</p>
              )}

              {travail.observations && (
                <p><strong>Observations :</strong> {travail.observations}</p>
              )}

              <div className="travail-actions">
                <button type="button" onClick={() => modifier(travail)}>
                  <Pencil size={15} /> Modifier
                </button>
                <button type="button" onClick={() => supprimer(travail.id)}>
                  <Trash2 size={15} /> Supprimer
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
function Personnel() {
  const STORAGE_KEY = "akssil-personnel-v2";

  const donneesVides = {
    activites: [],
    mouvements: [],
    objectifs: [],
  };

  const [donnees, setDonnees] = useState(() => {
    try {
      return {
        ...donneesVides,
        ...JSON.parse(localStorage.getItem(STORAGE_KEY)),
      };
    } catch {
      return donneesVides;
    }
  });

  const [onglet, setOnglet] = useState("activites");
  const [activiteOuverte, setActiviteOuverte] = useState(null);
  const [formActiviteVisible, setFormActiviteVisible] = useState(false);
  const [formMouvementVisible, setFormMouvementVisible] = useState(false);
  const [formObjectifVisible, setFormObjectifVisible] = useState(false);
  const [editionActivite, setEditionActivite] = useState(null);
  const [editionObjectif, setEditionObjectif] = useState(null);

  const activiteVide = {
    titre: "",
    description: "",
    date: todayString(),
    heure: "",
    lieu: "",
    necessiteArgent: "non",
    budget: "",
    statut: "À faire",
    observations: "",
  };

  const mouvementVide = {
    date: todayString(),
    type: "depense",
    montant: "",
    motif: "",
    personne: "",
    lieuCompte: "",
    objectifId: "",
    notes: "",
  };

  const objectifVide = {
    nom: "",
    description: "",
    montantCible: "",
    dateLimite: "",
  };

  const [formActivite, setFormActivite] = useState(activiteVide);
  const [formMouvement, setFormMouvement] = useState(mouvementVide);
  const [formObjectif, setFormObjectif] = useState(objectifVide);

  const [rechercheActivite, setRechercheActivite] = useState("");
  const [filtreActivite, setFiltreActivite] = useState("Toutes");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(donnees));
  }, [donnees]);

  const modifierDonnees = (cle, valeur) => {
    setDonnees((ancien) => ({ ...ancien, [cle]: valeur }));
  };

  const montant = (valeur) =>
    `${Number(valeur || 0).toLocaleString("fr-FR")} FCFA`;

  const mouvements = donnees.mouvements || [];
  const activites = donnees.activites || [];
  const objectifs = donnees.objectifs || [];

  const totalEntrees = mouvements
    .filter((m) => m.type === "entree")
    .reduce((s, m) => s + Number(m.montant || 0), 0);

  const totalDepenses = mouvements
    .filter((m) => m.type === "depense")
    .reduce((s, m) => s + Number(m.montant || 0), 0);

  const totalDepots = mouvements
    .filter((m) => m.type === "depot")
    .reduce((s, m) => s + Number(m.montant || 0), 0);

  const totalRetraits = mouvements
    .filter((m) => m.type === "retrait")
    .reduce((s, m) => s + Number(m.montant || 0), 0);

  const soldeDisponible =
    totalEntrees - totalDepenses - totalDepots + totalRetraits;

  const totalEpargneDirecte = mouvements
  .filter((m) => m.type === "epargne_directe")
  .reduce((s, m) => s + Number(m.montant || 0), 0);

const epargneTotale = totalDepots + totalEpargneDirecte - totalRetraits;

const soldeObjectif = (objectifId) =>
  mouvements
    .filter((m) => m.objectifId === objectifId)
    .reduce((total, m) => {
      if (m.type === "depot" || m.type === "epargne_directe") {
        return total + Number(m.montant || 0);
      }
      if (m.type === "retrait") {
        return total - Number(m.montant || 0);
      }
      return total;
    }, 0);

  const enregistrerActivite = (e) => {
    e.preventDefault();

    if (!formActivite.titre.trim()) return;

    if (
      formActivite.necessiteArgent === "oui" &&
      Number(formActivite.budget) < 0
    ) {
      window.alert("Le budget ne peut pas être négatif.");
      return;
    }

    if (editionActivite) {
      modifierDonnees(
        "activites",
        activites.map((a) =>
          a.id === editionActivite
            ? { ...formActivite, id: editionActivite }
            : a
        )
      );
    } else {
      modifierDonnees("activites", [
        { ...formActivite, id: createId(), createdAt: new Date().toISOString() },
        ...activites,
      ]);
    }

    setFormActivite(activiteVide);
    setEditionActivite(null);
    setFormActiviteVisible(false);
  };

  const modifierUneActivite = (activite) => {
    setEditionActivite(activite.id);
    setFormActivite({ ...activiteVide, ...activite });
    setFormActiviteVisible(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const supprimerActivite = (id) => {
    if (!window.confirm("Supprimer cette activité ?")) return;
    modifierDonnees("activites", activites.filter((a) => a.id !== id));
  };

  
const enregistrerMouvement = (e) => {
  e.preventDefault();

  const valeur = Number(formMouvement.montant);

  if (!formMouvement.motif.trim() || !valeur || valeur <= 0) {
    window.alert("Indique un motif et un montant supérieur à zéro.");
    return;
  }

  if (
    formMouvement.type === "depense" ||
    formMouvement.type === "depot"
  ) {
    if (valeur > soldeDisponible) {
      window.alert("Le montant dépasse ton argent disponible.");
      return;
    }
  }

  if (formMouvement.type === "retrait") {
    if (valeur > epargneTotale) {
      window.alert("Le montant dépasse ton épargne disponible.");
      return;
    }

    if (
      formMouvement.objectifId &&
      valeur > soldeObjectif(formMouvement.objectifId)
    ) {
      window.alert("Le montant dépasse l'épargne de cet objectif.");
      return;
    }
  }

  modifierDonnees("mouvements", [
    {
      ...formMouvement,
      montant: valeur,
      id: createId(),
      createdAt: new Date().toISOString(),
    },
    ...mouvements,
  ]);

  setFormMouvement(mouvementVide);
  setFormMouvementVisible(false);
};

  const supprimerMouvement = (id) => {
    if (!window.confirm("Supprimer ce mouvement financier ?")) return;
    modifierDonnees(
      "mouvements",
      mouvements.filter((m) => m.id !== id)
    );
  };

  const enregistrerObjectif = (e) => {
    e.preventDefault();

    if (!formObjectif.nom.trim() || Number(formObjectif.montantCible) <= 0) {
      window.alert("Indique un nom et un montant cible valide.");
      return;
    }

    if (editionObjectif) {
      modifierDonnees(
        "objectifs",
        objectifs.map((o) =>
          o.id === editionObjectif
            ? { ...formObjectif, id: editionObjectif }
            : o
        )
      );
    } else {
      modifierDonnees("objectifs", [
        { ...formObjectif, id: createId(), createdAt: new Date().toISOString() },
        ...objectifs,
      ]);
    }

    setFormObjectif(objectifVide);
    setEditionObjectif(null);
    setFormObjectifVisible(false);
  };

  const supprimerObjectif = (id) => {
    const dejaAlimente = mouvements.some((m) => m.objectifId === id);

    if (dejaAlimente) {
      window.alert(
        "Cet objectif possède des mouvements d'épargne. Retire d'abord son épargne avant de le supprimer."
      );
      return;
    }

    if (!window.confirm("Supprimer cet objectif ?")) return;
    modifierDonnees("objectifs", objectifs.filter((o) => o.id !== id));
  };

  const activitesFiltrees = activites
    .filter((a) => {
      const texte = `${a.titre} ${a.description} ${a.lieu}`.toLowerCase();
      const rechercheOK = texte.includes(rechercheActivite.toLowerCase());
      const statutOK =
        filtreActivite === "Toutes" || a.statut === filtreActivite;
      return rechercheOK && statutOK;
    })
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""));

  const activitesAvenir = activites.filter(
    (a) => a.date >= todayString() && a.statut !== "Terminée"
  ).length;

  const changerStatutActivite = (id, statut) => {
    modifierDonnees(
      "activites",
      activites.map((a) => (a.id === id ? { ...a, statut } : a))
    );
  };

  const libelleType = (type) => ({
  entree: "Entrée d'argent",
  depense: "Dépense",
  depot: "Dépôt d'épargne",
  retrait: "Retrait d'épargne",
  epargne_directe: "Épargne directe",
}[type] || type);
  const couleurMouvement = (type) =>
  type === "entree" ||
  type === "retrait" ||
  type === "epargne_directe"
    ? "positif"
    : "negatif";

  return (
    <section className="personnel-page">
      <div className="welcome-section">
        <div>
          <div className="eyebrow">
            <Heart size={16} /> MON QUOTIDIEN ET MES FINANCES
          </div>
          <h1>Mon espace personnel</h1>
          <p>
            Organise tes activités, suis ton argent et construis ton épargne
            pas à pas.
          </p>
        </div>
      </div>

      <div className="personnel-solde-grid">
        <div className="personnel-solde-card">
          <span>Argent disponible</span>
          <strong>{montant(soldeDisponible)}</strong>
          <small>Après dépenses et dépôts d'épargne</small>
        </div>
        <div className="personnel-solde-card">
          <span>Épargne totale</span>
          <strong>{montant(epargneTotale)}</strong>
          <small>Épargne conservée actuellement</small>
        </div>
        <div className="personnel-solde-card">
          <span>Activités à venir</span>
          <strong>{activitesAvenir}</strong>
          <small>Activités non terminées</small>
        </div>
        <div className="personnel-solde-card">
          <span>Objectifs d'épargne</span>
          <strong>{objectifs.length}</strong>
          <small>Objectifs enregistrés</small>
        </div>
      </div>

      <div className="personnel-tabs">
        <button
          className={onglet === "activites" ? "active" : ""}
          onClick={() => setOnglet("activites")}
        >
          <CalendarDays size={18} /> Mes activités
        </button>
        <button
          className={onglet === "argent" ? "active" : ""}
          onClick={() => setOnglet("argent")}
        >
          <ChartNoAxesCombined size={18} /> Mon argent
        </button>
        <button
          className={onglet === "epargne" ? "active" : ""}
          onClick={() => setOnglet("epargne")}
        >
          <Target size={18} /> Mon épargne
        </button>
      </div>

      {onglet === "activites" && (
        <div className="personnel-section">
          <div className="personnel-section-heading">
            <div>
              <span className="eyebrow">MON PROGRAMME</span>
              <h2>Mes activités personnelles</h2>
              <p>Note ce que tu souhaites faire, quand et où le faire.</p>
            </div>
            <button
              className="primary-button"
              onClick={() => {
                setEditionActivite(null);
                setFormActivite(activiteVide);
                setFormActiviteVisible(!formActiviteVisible);
              }}
            >
              <Plus size={17} /> Nouvelle activité
            </button>
          </div>

          {formActiviteVisible && (
            <form className="personnel-form" onSubmit={enregistrerActivite}>
              <h3>{editionActivite ? "Modifier l'activité" : "Ajouter une activité"}</h3>
              <div className="personnel-form-grid">
                <label>
                  Nom de l'activité *
                  <input
                    required
                    value={formActivite.titre}
                    onChange={(e) =>
                      setFormActivite({ ...formActivite, titre: e.target.value })
                    }
                    placeholder="Ex. Faire les courses"
                  />
                </label>
                <label>
                  Date prévue
                  <input
                    type="date"
                    value={formActivite.date}
                    onChange={(e) =>
                      setFormActivite({ ...formActivite, date: e.target.value })
                    }
                  />
                </label>
                <label>
                  Heure
                  <input
                    type="time"
                    value={formActivite.heure}
                    onChange={(e) =>
                      setFormActivite({ ...formActivite, heure: e.target.value })
                    }
                  />
                </label>
                <label>
                  Lieu
                  <input
                    value={formActivite.lieu}
                    onChange={(e) =>
                      setFormActivite({ ...formActivite, lieu: e.target.value })
                    }
                    placeholder="Où dois-tu aller ?"
                  />
                </label>
                <label>
                  Cette activité nécessite-t-elle de l'argent ?
                  <select
                    value={formActivite.necessiteArgent}
                    onChange={(e) =>
                      setFormActivite({
                        ...formActivite,
                        necessiteArgent: e.target.value,
                      })
                    }
                  >
                    <option value="non">Non</option>
                    <option value="oui">Oui</option>
                  </select>
                </label>
                {formActivite.necessiteArgent === "oui" && (
                  <label>
                    Budget prévu (FCFA)
                    <input
                      type="number"
                      min="0"
                      value={formActivite.budget}
                      onChange={(e) =>
                        setFormActivite({ ...formActivite, budget: e.target.value })
                      }
                      placeholder="Ex. 15000"
                    />
                  </label>
                )}
                <label>
                  État
                  <select
                    value={formActivite.statut}
                    onChange={(e) =>
                      setFormActivite({ ...formActivite, statut: e.target.value })
                    }
                  >
                    <option>À faire</option>
                    <option>En cours</option>
                    <option>En attente</option>
                    <option>Terminée</option>
                    <option>Annulée</option>
                  </select>
                </label>
                <label className="personnel-form-large">
                  Description
                  <textarea
                    rows="3"
                    value={formActivite.description}
                    onChange={(e) =>
                      setFormActivite({
                        ...formActivite,
                        description: e.target.value,
                      })
                    }
                    placeholder="Détails et choses à préparer..."
                  />
                </label>
                <label className="personnel-form-large">
                  Observations
                  <textarea
                    rows="2"
                    value={formActivite.observations}
                    onChange={(e) =>
                      setFormActivite({
                        ...formActivite,
                        observations: e.target.value,
                      })
                    }
                    placeholder="Informations complémentaires..."
                  />
                </label>
              </div>
              <div className="personnel-form-actions">
                <button className="primary-button" type="submit">
                  <CheckCircle2 size={16} /> Enregistrer
                </button>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    setFormActiviteVisible(false);
                    setEditionActivite(null);
                    setFormActivite(activiteVide);
                  }}
                >
                  Annuler
                </button>
              </div>
            </form>
          )}

          <div className="personnel-filters">
            <input
              value={rechercheActivite}
              onChange={(e) => setRechercheActivite(e.target.value)}
              placeholder="Rechercher une activité..."
            />
            <select
              value={filtreActivite}
              onChange={(e) => setFiltreActivite(e.target.value)}
            >
              <option>Toutes</option>
              <option>À faire</option>
              <option>En cours</option>
              <option>En attente</option>
              <option>Terminée</option>
              <option>Annulée</option>
            </select>
          </div>

          {activitesFiltrees.length === 0 ? (
            <div className="empty-state">
              <CalendarDays size={34} />
              <h3>Aucune activité enregistrée</h3>
              <p>Ajoute tes activités et leurs dates pour organiser ton quotidien.</p>
            </div>
          ) : (
            <div className="personnel-list">
              {activitesFiltrees.map((a) => (
                <article className="personnel-card" key={a.id}>
                  <div className="personnel-card-heading">
                    <div>
                      <h3>{a.titre}</h3>
                      <p>
                        {formatDate(a.date)}
                        {a.heure ? ` · ${a.heure}` : ""}
                        {a.lieu ? ` · ${a.lieu}` : ""}
                      </p>
                    </div>
                    <span className="personnel-status">{a.statut}</span>
                  </div>
                  {a.description && <p>{a.description}</p>}
                  {a.necessiteArgent === "oui" && (
                    <p><strong>Budget prévu :</strong> {montant(a.budget)}</p>
                  )}
                  {a.observations && <p><strong>Observations :</strong> {a.observations}</p>}
                  <div className="personnel-card-actions">
                    <select
                      value={a.statut}
                      onChange={(e) => changerStatutActivite(a.id, e.target.value)}
                    >
                      <option>À faire</option>
                      <option>En cours</option>
                      <option>En attente</option>
                      <option>Terminée</option>
                      <option>Annulée</option>
                    </select>
                    <button onClick={() => modifierUneActivite(a)} type="button">
                      <Pencil size={15} /> Modifier
                    </button>
                    <button onClick={() => supprimerActivite(a.id)} type="button">
                      <Trash2 size={15} /> Supprimer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {onglet === "argent" && (
        <div className="personnel-section">
          <div className="personnel-section-heading">
            <div>
              <span className="eyebrow">SUIVI FINANCIER</span>
              <h2>Mon argent et mes mouvements</h2>
              <p>Enregistre chaque entrée, dépense et opération d'épargne.</p>
            </div>
            <button
              className="primary-button"
              onClick={() => setFormMouvementVisible(!formMouvementVisible)}
            >
              <Plus size={17} /> Nouveau mouvement
            </button>
          </div>

          <div className="personnel-finance-summary">
            <div><span>Total des entrées</span><strong>{montant(totalEntrees)}</strong></div>
            <div><span>Total des dépenses</span><strong>{montant(totalDepenses)}</strong></div>
            <div><span>Dépôts d'épargne</span><strong>{montant(totalDepots)}</strong></div>
            <div><span>Retraits d'épargne</span><strong>{montant(totalRetraits)}</strong></div>
          </div>

          {formMouvementVisible && (
            <form className="personnel-form" onSubmit={enregistrerMouvement}>
              <h3>Enregistrer un mouvement financier</h3>
              <div className="personnel-form-grid">
                <label>
                  Type de mouvement
                  <select
                    value={formMouvement.type}
                    onChange={(e) =>
                      setFormMouvement({
                        ...formMouvement,
                        type: e.target.value,
                        objectifId: "",
                      })
                    }
                  >
                    <option value="entree">Entrée d'argent</option>
                    <option value="depense">Dépense</option>
                    <option value="depot">Dépôt dans mon épargne</option>
                    <option value="epargne_directe">Épargne directe (sans déduction de mon argent disponible)</option>
                    <option value="retrait">Retrait de mon épargne</option>
                  </select>
                </label>
                <label>
                  Montant (FCFA) *
                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={formMouvement.montant}
                    onChange={(e) =>
                      setFormMouvement({ ...formMouvement, montant: e.target.value })
                    }
                    placeholder="Ex. 25000"
                  />
                </label>
                <label>
                  Date
                  <input
                    type="date"
                    value={formMouvement.date}
                    onChange={(e) =>
                      setFormMouvement({ ...formMouvement, date: e.target.value })
                    }
                  />
                </label>
                <label>
                  Motif / Pourquoi ?
                  <input
                    required
                    value={formMouvement.motif}
                    onChange={(e) =>
                      setFormMouvement({ ...formMouvement, motif: e.target.value })
                    }
                    placeholder="Ex. Achat de fournitures"
                  />
                </label>
                <label>
                  Personne concernée
                  <input
                    value={formMouvement.personne}
                    onChange={(e) =>
                      setFormMouvement({ ...formMouvement, personne: e.target.value })
                    }
                    placeholder="Bénéficiaire ou personne qui a donné l'argent"
                  />
                </label>
                <label>
                  Où est allé ou où se trouve l'argent ?
                  <input
                    value={formMouvement.lieuCompte}
                    onChange={(e) =>
                      setFormMouvement({ ...formMouvement, lieuCompte: e.target.value })
                    }
                    placeholder="Ex. Boutique, banque, Wave, caisse..."
                  />
                </label>
                {(formMouvement.type === "depot" ||
  formMouvement.type === "retrait" ||
  formMouvement.type === "epargne_directe") && (
                  <label>
                    Objectif d'épargne concerné
                    <select
                      value={formMouvement.objectifId}
                      onChange={(e) =>
                        setFormMouvement({
                          ...formMouvement,
                          objectifId: e.target.value,
                        })
                      }
                    >
                      <option value="">Épargne générale</option>
                      {objectifs.map((o) => (
                        <option key={o.id} value={o.id}>{o.nom}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="personnel-form-large">
                  Notes complémentaires
                  <textarea
                    rows="2"
                    value={formMouvement.notes}
                    onChange={(e) =>
                      setFormMouvement({ ...formMouvement, notes: e.target.value })
                    }
                    placeholder="Ajoute des précisions..."
                  />
                </label>
              </div>
              <div className="personnel-form-actions">
                <button className="primary-button" type="submit">
                  <CheckCircle2 size={16} /> Enregistrer le mouvement
                </button>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    setFormMouvementVisible(false);
                    setFormMouvement(mouvementVide);
                  }}
                >
                  Annuler
                </button>
              </div>
            </form>
          )}

          {mouvements.length === 0 ? (
            <div className="empty-state">
              <ChartNoAxesCombined size={34} />
              <h3>Aucun mouvement enregistré</h3>
              <p>Commence par enregistrer une entrée d'argent ou une dépense.</p>
            </div>
          ) : (
            <div className="personnel-list">
              {mouvements
                .slice()
                .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
                .map((m) => (
                  <article className="personnel-card" key={m.id}>
                    <div className="personnel-card-heading">
                      <div>
                        <h3>{m.motif}</h3>
                        <p>{formatDate(m.date)} · {libelleType(m.type)}</p>
                      </div>
                      <strong className={couleurMouvement(m.type)}>
                        {m.type === "entree" ||
m.type === "retrait" ||
m.type === "epargne_directe" ? "+" : "−"}
                        {montant(m.montant)}
                      </strong>
                    </div>
                    <div className="personnel-mouvement-details">
                      {m.personne && <span>Personne : {m.personne}</span>}
                      {m.lieuCompte && <span>Lieu / compte : {m.lieuCompte}</span>}
                      {m.objectifId && (
                        <span>
                          Objectif : {objectifs.find((o) => o.id === m.objectifId)?.nom || "Objectif supprimé"}
                        </span>
                      )}
                      {m.notes && <span>Notes : {m.notes}</span>}
                    </div>
                    <div className="personnel-card-actions">
                      <button type="button" onClick={() => supprimerMouvement(m.id)}>
                        <Trash2 size={15} /> Supprimer
                      </button>
                    </div>
                  </article>
                ))}
            </div>
          )}
        </div>
      )}

      {onglet === "epargne" && (
        <div className="personnel-section">
          <div className="personnel-section-heading">
            <div>
              <span className="eyebrow">MES PROJETS FINANCIERS</span>
              <h2>Mon épargne et mes objectifs</h2>
              <p>Définis un montant à atteindre et suis tes économies.</p>
            </div>
            <button
              className="primary-button"
              onClick={() => {
                setEditionObjectif(null);
                setFormObjectif(objectifVide);
                setFormObjectifVisible(!formObjectifVisible);
              }}
            >
              <Plus size={17} /> Nouvel objectif
            </button>
          </div>

          <div className="epargne-total">
            <span>Épargne totale disponible</span>
            <strong>{montant(epargneTotale)}</strong>
          </div>

          {formObjectifVisible && (
            <form
              className="personnel-form"
              onSubmit={enregistrerObjectif}
            >
              <h3>{editionObjectif ? "Modifier l'objectif" : "Créer un objectif d'épargne"}</h3>
              <div className="personnel-form-grid">
                <label>
                  Nom de l'objectif *
                  <input
                    required
                    value={formObjectif.nom}
                    onChange={(e) =>
                      setFormObjectif({ ...formObjectif, nom: e.target.value })
                    }
                    placeholder="Ex. Acheter un ordinateur"
                  />
                </label>
                <label>
                  Montant à atteindre (FCFA) *
                  <input
                    type="number"
                    min="1"
                    required
                    value={formObjectif.montantCible}
                    onChange={(e) =>
                      setFormObjectif({
                        ...formObjectif,
                        montantCible: e.target.value,
                      })
                    }
                    placeholder="Ex. 500000"
                  />
                </label>
                <label>
                  Date souhaitée
                  <input
                    type="date"
                    value={formObjectif.dateLimite}
                    onChange={(e) =>
                      setFormObjectif({
                        ...formObjectif,
                        dateLimite: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="personnel-form-large">
                  Description
                  <textarea
                    rows="2"
                    value={formObjectif.description}
                    onChange={(e) =>
                      setFormObjectif({
                        ...formObjectif,
                        description: e.target.value,
                      })
                    }
                    placeholder="Pourquoi souhaites-tu atteindre cet objectif ?"
                  />
                </label>
              </div>
              <div className="personnel-form-actions">
                <button className="primary-button" type="submit">
                  <CheckCircle2 size={16} /> Enregistrer l'objectif
                </button>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => {
                    setFormObjectifVisible(false);
                    setEditionObjectif(null);
                    setFormObjectif(objectifVide);
                  }}
                >
                  Annuler
                </button>
              </div>
            </form>
          )}

          {objectifs.length === 0 ? (
            <div className="empty-state">
              <Target size={34} />
              <h3>Aucun objectif d'épargne</h3>
              <p>Crée un objectif pour commencer à préparer tes projets.</p>
            </div>
          ) : (
            <div className="personnel-list">
              {objectifs.map((o) => {
                const economise = soldeObjectif(o.id);
                const cible = Number(o.montantCible || 0);
                const reste = Math.max(0, cible - economise);
                const progression = cible
                  ? Math.min(100, Math.round((economise / cible) * 100))
                  : 0;

                return (
                  <article className="personnel-card objectif-card" key={o.id}>
                    <div className="personnel-card-heading">
                      <div>
                        <h3>{o.nom}</h3>
                        <p>{o.dateLimite ? `Date souhaitée : ${formatDate(o.dateLimite)}` : "Sans date limite"}</p>
                      </div>
                      <strong>{progression}%</strong>
                    </div>
                    {o.description && <p>{o.description}</p>}
                    <div className="objectif-montants">
                      <span>Économisé : <strong>{montant(economise)}</strong></span>
                      <span>Objectif : <strong>{montant(cible)}</strong></span>
                      <span>Reste : <strong>{montant(reste)}</strong></span>
                    </div>
                    <div className="objectif-progress-track">
                      <div style={{ width: `${progression}%` }} />
                    </div>
                    <div className="personnel-card-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setFormMouvement({
                            ...mouvementVide,
                            type: "depot",
                            objectifId: o.id,
                            motif: `Épargne pour : ${o.nom}`,
                          });
                          setFormMouvementVisible(true);
                          setOnglet("argent");
                        }}
                      >
                        <Plus size={15} /> Ajouter à l'épargne
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFormMouvement({
                            ...mouvementVide,
                            type: "retrait",
                            objectifId: o.id,
                            motif: `Retrait : ${o.nom}`,
                          });
                          setFormMouvementVisible(true);
                          setOnglet("argent");
                        }}
                      >
                        Retirer
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditionObjectif(o.id);
                          setFormObjectif({ ...objectifVide, ...o });
                          setFormObjectifVisible(true);
                        }}
                      >
                        <Pencil size={15} /> Modifier
                      </button>
                      <button type="button" onClick={() => supprimerObjectif(o.id)}>
                        <Trash2 size={15} /> Supprimer
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
function Prestations() {
  const STORAGE_KEY = "akssil-prestations";

  const formulaireVide = {
    entreprise: "",
    contact: "",
    fonction: "",
    telephone: "",
    adresse: "",
    titre: "",
    description: "",
    lieu: "",
    dateReception: todayString(),
    datePrevue: "",
    dateLimite: "",
    montant: "",
    priorite: "Moyenne",
    statut: "À faire",
    dateLivraison: "",
    observations: "",
  };

  const [prestations, setPrestations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState(formulaireVide);
  const [editionId, setEditionId] = useState(null);
  const [recherche, setRecherche] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("Toutes");
  const [formVisible, setFormVisible] = useState(false);
  const [prestationOuverte, setPrestationOuverte] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prestations));
  }, [prestations]);

  const modifierChamp = (e) => {
    const { name, value } = e.target;
    setForm((ancien) => ({ ...ancien, [name]: value }));
  };

  const nouvellePrestation = () => {
    setEditionId(null);
    setForm({ ...formulaireVide, dateReception: todayString() });
    setFormVisible(true);
  };

  const annuler = () => {
    setForm(formulaireVide);
    setEditionId(null);
    setFormVisible(false);
  };

  const enregistrer = (e) => {
    e.preventDefault();

    if (!form.entreprise.trim() || !form.titre.trim()) return;

    if (
      form.datePrevue &&
      form.dateLimite &&
      form.dateLimite < form.datePrevue
    ) {
      window.alert("La date limite de livraison ne peut pas être antérieure à la date prévue.");
      return;
    }

    const donnees = {
      ...form,
      entreprise: form.entreprise.trim(),
      titre: form.titre.trim(),
    };

    if (editionId) {
      setPrestations((anciennes) =>
        anciennes.map((p) =>
          p.id === editionId ? { ...donnees, id: editionId } : p
        )
      );
    } else {
      setPrestations((anciennes) => [
        { ...donnees, id: createId(), createdAt: new Date().toISOString() },
        ...anciennes,
      ]);
    }

    annuler();
  };

  const modifier = (prestation) => {
    setEditionId(prestation.id);
    setForm({ ...formulaireVide, ...prestation });
    setFormVisible(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const supprimer = (id) => {
    if (window.confirm("Veux-tu vraiment supprimer cette prestation ?")) {
      setPrestations((anciennes) =>
        anciennes.filter((p) => p.id !== id)
      );
      if (prestationOuverte === id) setPrestationOuverte(null);
    }
  };

  const aujourdHui = todayString();

  const estEnRetard = (p) =>
    p.dateLimite &&
    p.dateLimite < aujourdHui &&
    !["Terminée", "Livrée"].includes(p.statut);

  const prestationsFiltrees = prestations
    .filter((p) => {
      const texte = [
        p.entreprise,
        p.contact,
        p.titre,
        p.description,
        p.lieu,
      ].join(" ").toLowerCase();

      const correspondRecherche = texte.includes(recherche.toLowerCase());
      const correspondStatut =
        filtreStatut === "Toutes" || p.statut === filtreStatut;

      return correspondRecherche && correspondStatut;
    })
    .sort((a, b) =>
      (b.dateReception || "").localeCompare(a.dateReception || "")
    );

  const enCours = prestations.filter(
    (p) => p.statut === "En cours"
  ).length;

  const enAttente = prestations.filter(
    (p) => p.statut === "En attente"
  ).length;

  const livrees = prestations.filter(
    (p) => p.statut === "Livrée"
  ).length;

  const enRetard = prestations.filter(estEnRetard).length;

  const afficherMontant = (montant) => {
    if (montant === "" || montant === null || montant === undefined) {
      return "Non renseigné";
    }

    const valeur = Number(montant);
    return Number.isNaN(valeur)
      ? montant
      : `${valeur.toLocaleString("fr-FR")} FCFA`;
  };

  return (
    <section className="prestations-page">
      <div className="welcome-section">
        <div>
          <div className="eyebrow">
            <Handshake size={16} /> ACTIVITÉS ET SERVICES
          </div>
          <h1>Mes prestations</h1>
          <p>
            Enregistre les demandes de tes clients et suis chaque prestation
            jusqu'à sa livraison.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={nouvellePrestation}
        >
          <Plus size={18} /> Nouvelle prestation
        </button>
      </div>

      <div className="prestations-statistiques">
        <div>
          <span>Total des prestations</span>
          <strong>{prestations.length}</strong>
        </div>
        <div>
          <span>En cours</span>
          <strong>{enCours}</strong>
        </div>
        <div>
          <span>En attente</span>
          <strong>{enAttente}</strong>
        </div>
        <div>
          <span>Livrées</span>
          <strong>{livrees}</strong>
        </div>
        <div>
          <span>En retard</span>
          <strong>{enRetard}</strong>
        </div>
      </div>

      {formVisible && (
        <form className="prestation-form" onSubmit={enregistrer}>
          <div className="prestation-form-heading">
            <div>
              <span className="eyebrow">GESTION DES CLIENTS</span>
              <h2>
                {editionId ? "Modifier la prestation" : "Nouvelle prestation"}
              </h2>
            </div>
            <button
              type="button"
              className="close-button"
              onClick={annuler}
              title="Fermer"
            >
              <X size={20} />
            </button>
          </div>

          <h3 className="prestation-section-title">
            <Building2 size={18} /> Informations sur le client
          </h3>

          <div className="prestation-grid">
            <label>
              Nom de l'entreprise ou du client *
              <input
                name="entreprise"
                value={form.entreprise}
                onChange={modifierChamp}
                placeholder="Ex. Société ABC"
                required
              />
            </label>

            <label>
              Nom du contact
              <input
                name="contact"
                value={form.contact}
                onChange={modifierChamp}
                placeholder="Nom et prénom"
              />
            </label>

            <label>
              Fonction du contact
              <input
                name="fonction"
                value={form.fonction}
                onChange={modifierChamp}
                placeholder="Ex. Directeur général"
              />
            </label>

            <label>
              Téléphone
              <input
                type="tel"
                name="telephone"
                value={form.telephone}
                onChange={modifierChamp}
                placeholder="Numéro de téléphone"
              />
            </label>

            <label className="prestation-large">
              Adresse du client
              <input
                name="adresse"
                value={form.adresse}
                onChange={modifierChamp}
                placeholder="Adresse ou localisation du client"
              />
            </label>
          </div>

          <h3 className="prestation-section-title">
            <ClipboardCheck size={18} /> Détails de la prestation
          </h3>

          <div className="prestation-grid">
            <label className="prestation-large">
              Intitulé de la prestation *
              <input
                name="titre"
                value={form.titre}
                onChange={modifierChamp}
                placeholder="Ex. Visite de terrain et rédaction d'un rapport"
                required
              />
            </label>

            <label className="prestation-large">
              Description du travail à réaliser
              <textarea
                name="description"
                value={form.description}
                onChange={modifierChamp}
                rows="4"
                placeholder="Décris précisément le travail demandé..."
              />
            </label>

            <label className="prestation-large">
              Lieu d'intervention
              <input
                name="lieu"
                value={form.lieu}
                onChange={modifierChamp}
                placeholder="Ex. Thiès, Sénégal"
              />
            </label>

            <label>
              Date de réception de la demande
              <input
                type="date"
                name="dateReception"
                value={form.dateReception}
                onChange={modifierChamp}
              />
            </label>

            <label>
              Date prévue de réalisation
              <input
                type="date"
                name="datePrevue"
                value={form.datePrevue}
                onChange={modifierChamp}
              />
            </label>

            <label>
              Date limite de livraison
              <input
                type="date"
                name="dateLimite"
                value={form.dateLimite}
                onChange={modifierChamp}
              />
            </label>
          </div>

          <h3 className="prestation-section-title">
            <CalendarCheck size={18} /> Suivi de la prestation
          </h3>

          <div className="prestation-grid">
            <label>
              Montant convenu (FCFA)
              <input
                type="number"
                min="0"
                step="1"
                name="montant"
                value={form.montant}
                onChange={modifierChamp}
                placeholder="Ex. 150000"
              />
            </label>

            <label>
              Priorité
              <select
                name="priorite"
                value={form.priorite}
                onChange={modifierChamp}
              >
                <option>Haute</option>
                <option>Moyenne</option>
                <option>Basse</option>
              </select>
            </label>

            <label>
              Statut
              <select
                name="statut"
                value={form.statut}
                onChange={modifierChamp}
              >
                <option>À faire</option>
                <option>En cours</option>
                <option>En attente</option>
                <option>Terminée</option>
                <option>Livrée</option>
              </select>
            </label>

            <label>
              Date de livraison
              <input
                type="date"
                name="dateLivraison"
                value={form.dateLivraison}
                onChange={modifierChamp}
              />
            </label>

            <label className="prestation-large">
              Observations
              <textarea
                name="observations"
                value={form.observations}
                onChange={modifierChamp}
                rows="3"
                placeholder="Remarques, difficultés, informations complémentaires..."
              />
            </label>
          </div>

          <div className="prestation-form-actions">
            <button type="submit" className="primary-button">
              <CheckCircle2 size={17} />
              {editionId ? "Enregistrer les modifications" : "Enregistrer la prestation"}
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={annuler}
            >
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="prestations-historique">
        <div className="prestations-historique-header">
          <div>
            <span className="eyebrow">SUIVI DES CLIENTS</span>
            <h2>Historique des prestations</h2>
            <p>
              Chaque prestation est conservée séparément, même lorsque
              plusieurs concernent la même entreprise.
            </p>
          </div>
          <button
            type="button"
            className="primary-button"
            onClick={nouvellePrestation}
          >
            <Plus size={17} /> Ajouter
          </button>
        </div>

        <div className="prestations-filtres">
          <div className="search-field">
            <Search size={18} />
            <input
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher une entreprise, un client..."
            />
          </div>

          <select
            value={filtreStatut}
            onChange={(e) => setFiltreStatut(e.target.value)}
          >
            <option value="Toutes">Tous les statuts</option>
            <option>À faire</option>
            <option>En cours</option>
            <option>En attente</option>
            <option>Terminée</option>
            <option>Livrée</option>
          </select>
        </div>

        {prestationsFiltrees.length === 0 ? (
          <div className="empty-state">
            <Handshake size={35} />
            <h3>
              {prestations.length === 0
                ? "Aucune prestation enregistrée"
                : "Aucun résultat trouvé"}
            </h3>
            <p>
              {prestations.length === 0
                ? "Enregistre ta première prestation pour commencer le suivi de tes clients."
                : "Essaie une autre recherche ou modifie le filtre."}
            </p>
            {prestations.length === 0 && (
              <button
                type="button"
                className="text-button"
                onClick={nouvellePrestation}
              >
                <Plus size={16} /> Nouvelle prestation
              </button>
            )}
          </div>
        ) : (
          <div className="prestations-liste">
            {prestationsFiltrees.map((prestation) => (
              <article className="prestation-card" key={prestation.id}>
                <div className="prestation-card-header">
                  <div>
                    <span className="prestation-client-label">
                      <Building2 size={15} /> CLIENT / ENTREPRISE
                    </span>
                    <h3>{prestation.entreprise}</h3>
                    <p className="prestation-card-title">{prestation.titre}</p>
                  </div>

                  <span className={`prestation-statut ${
                    estEnRetard(prestation)
                      ? "retard"
                      : prestation.statut.toLowerCase().replaceAll(" ", "-")
                  }`}>
                    {estEnRetard(prestation)
                      ? "En retard"
                      : prestation.statut}
                  </span>
                </div>

                <div className="prestation-card-infos">
                  <span>
                    <CalendarDays size={14} />
                    Reçue : {formatDate(prestation.dateReception)}
                  </span>
                  <span>
                    <Clock3 size={14} />
                    Livraison : {formatDate(prestation.dateLimite)}
                  </span>
                  <span>
                    <Target size={14} />
                    Priorité : {prestation.priorite}
                  </span>
                  <span>
                    <Handshake size={14} />
                    Montant : {afficherMontant(prestation.montant)}
                  </span>
                </div>

                {prestation.description && (
                  <p className="prestation-card-description">
                    {prestation.description}
                  </p>
                )}

                <button
                  type="button"
                  className="prestation-detail-button"
                  onClick={() =>
                    setPrestationOuverte(
                      prestationOuverte === prestation.id
                        ? null
                        : prestation.id
                    )
                  }
                >
                  {prestationOuverte === prestation.id
                    ? "Masquer les détails"
                    : "Voir les détails"}
                  <ChevronRight size={16} />
                </button>

                {prestationOuverte === prestation.id && (
                  <div className="prestation-details">
                    {[
                      ["Contact", prestation.contact],
                      ["Fonction", prestation.fonction],
                      ["Téléphone", prestation.telephone],
                      ["Adresse du client", prestation.adresse],
                      ["Lieu d'intervention", prestation.lieu],
                      ["Date prévue", formatDate(prestation.datePrevue)],
                      ["Date de livraison effective", formatDate(prestation.dateLivraison)],
                      ["Observations", prestation.observations],
                    ].map(([titre, contenu]) =>
                      contenu ? (
                        <div key={titre}>
                          <strong>{titre}</strong>
                          <p>{contenu}</p>
                        </div>
                      ) : null
                    )}
                  </div>
                )}

                <div className="prestation-card-actions">
                  <button
                    type="button"
                    onClick={() => modifier(prestation)}
                  >
                    <Pencil size={15} /> Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => supprimer(prestation.id)}
                  >
                    <Trash2 size={15} /> Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const CATEGORIES = [
  { id: "professionnel", label: "Professionnel", icon: BriefcaseBusiness },
  { id: "personnel", label: "Personnel", icon: Heart },
  { id: "prestations", label: "Prestations", icon: Handshake },
];

const NAVIGATION = [
  { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "professionnel", label: "Professionnel", icon: BriefcaseBusiness },
  { id: "personnel", label: "Personnel", icon: Heart },
  { id: "prestations", label: "Mes prestations", icon: Handshake },
  { id: "calendrier", label: "Mon calendrier", icon: CalendarDays },
  { id: "objectifs", label: "Mes objectifs", icon: Target },
  { id: "statistiques", label: "Mes statistiques", icon: ChartNoAxesCombined },
];

const PRIORITIES = {
  haute: "Haute",
  moyenne: "Moyenne",
  basse: "Basse",
};

const emptyForm = {
  title: "",
  category: "professionnel",
  description: "",
  date: "",
  priority: "moyenne",
};

const emptyMissionForm = {
  name: "",
  startDate: "",
  endDate: "",
  description: "",
};

function todayString() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString().slice(0, 10);
}

function formatDate(value) {
  if (!value) return "Non définie";
  return new Date(value + "T12:00:00").toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function createId() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getCompanyProgress(company) {
  const steps = [
    company.visit === "done",
    company.report === "done",
    company.opinion === "done",
  ];
  return steps.filter(Boolean).length;
}

function isCompanyComplete(company) {
  return getCompanyProgress(company) === 3;
}

function isMissionComplete(mission) {
  return mission.companies.length > 0 &&
    mission.companies.every(isCompanyComplete);
}

function App() {
  const [page, setPage] = useState("dashboard");
const [professionalTab, setProfessionalTab] = useState("missions");
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("akssil-tasks")) || [];
    } catch {
      return [];
    }
  });

  const [missions, setMissions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("akssil-missions")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("toutes");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const [showMissionForm, setShowMissionForm] = useState(false);
  const [missionForm, setMissionForm] = useState(emptyMissionForm);
  const [editingMissionId, setEditingMissionId] = useState(null);
  const [companyInputs, setCompanyInputs] = useState({});

  useEffect(() => {
    localStorage.setItem("akssil-tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("akssil-missions", JSON.stringify(missions));
  }, [missions]);

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;
  const overdue = tasks.filter(
    task => !task.done && task.date && task.date < todayString()
  ).length;

  const todayTasks = tasks.filter(
    task => task.date === todayString() && !task.done
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesPage =
        page === "dashboard" ||
        page === "calendrier" ||
        page === "objectifs" ||
        page === "statistiques" ||
        task.category === page;

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "toutes" ||
        (filter === "terminees" && task.done) ||
        (filter === "encours" && !task.done) ||
        (filter === "urgentes" && task.priority === "haute" && !task.done);

      return matchesPage && matchesSearch && matchesFilter;
    });
  }, [tasks, page, search, filter]);

  const pageTitle =
    NAVIGATION.find(item => item.id === page)?.label || "Mon espace";

  function openNewTask(category) {
    setEditingId(null);
    setForm({ ...emptyForm, category: category || "professionnel" });
    setShowForm(true);
  }

  function openEditTask(task) {
    setEditingId(task.id);
    setForm({
      title: task.title,
      category: task.category,
      description: task.description,
      date: task.date,
      priority: task.priority,
    });
    setShowForm(true);
  }

  function saveTask(event) {
    event.preventDefault();
    if (!form.title.trim()) return;

    if (editingId) {
      setTasks(current =>
        current.map(task =>
          task.id === editingId ? { ...task, ...form } : task
        )
      );
      setNotice("Tâche modifiée avec succès.");
    } else {
      setTasks(current => [
        {
          id: createId(),
          ...form,
          done: false,
          createdAt: new Date().toISOString(),
        },
        ...current,
      ]);
      setNotice("Nouvelle tâche ajoutée.");
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  }

  function toggleTask(id) {
    setTasks(current =>
      current.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id) {
    if (window.confirm("Veux-tu vraiment supprimer cette tâche ?")) {
      setTasks(current => current.filter(task => task.id !== id));
      setNotice("Tâche supprimée.");
    }
  }

  function changePage(id) {
    setPage(id);
    setFilter("toutes");
    setSearch("");
    setSidebarOpen(false);
  }

  const categoryLabel = id =>
    CATEGORIES.find(category => category.id === id)?.label || id;

  // GESTION DES MISSIONS

  function openNewMission() {
    setEditingMissionId(null);
    setMissionForm(emptyMissionForm);
    setShowMissionForm(true);
  }

  function openEditMission(mission) {
    setEditingMissionId(mission.id);
    setMissionForm({
      name: mission.name,
      startDate: mission.startDate || "",
      endDate: mission.endDate || "",
      description: mission.description || "",
    });
    setShowMissionForm(true);
  }

  function saveMission(event) {
    event.preventDefault();

    if (!missionForm.name.trim()) return;

    if (
      missionForm.startDate &&
      missionForm.endDate &&
      missionForm.endDate < missionForm.startDate
    ) {
      setNotice("La date de fin doit être après la date de début.");
      return;
    }

    if (editingMissionId) {
      setMissions(current =>
        current.map(mission =>
          mission.id === editingMissionId
            ? { ...mission, ...missionForm }
            : mission
        )
      );
      setNotice("Mission modifiée.");
    } else {
      setMissions(current => [
        {
          id: createId(),
          ...missionForm,
          companies: [],
          transmission: "pending",
          createdAt: new Date().toISOString(),
        },
        ...current,
      ]);
      setNotice("Nouvelle mission créée.");
    }

    setShowMissionForm(false);
    setMissionForm(emptyMissionForm);
    setEditingMissionId(null);
  }

  function deleteMission(id) {
    if (
      window.confirm(
        "Veux-tu vraiment supprimer cette mission et ses entreprises ?"
      )
    ) {
      setMissions(current => current.filter(mission => mission.id !== id));
      setNotice("Mission supprimée.");
    }
  }

  function addCompany(missionId) {
    const name = (companyInputs[missionId] || "").trim();

    if (!name) {
      setNotice("Saisis d'abord le nom de l'entreprise.");
      return;
    }

    setMissions(current =>
      current.map(mission =>
        mission.id === missionId
          ? {
              ...mission,
              companies: [
                ...mission.companies,
                {
                  id: createId(),
                  name,
                  visit: "pending",
                  report: "pending",
                  opinion: "pending",
                },
              ],
            }
          : mission
      )
    );

    setCompanyInputs(current => ({ ...current, [missionId]: "" }));
    setNotice(`Entreprise « ${name} » ajoutée.`);
  }

  function updateCompany(missionId, companyId, field, value) {
    setMissions(current =>
      current.map(mission =>
        mission.id === missionId
          ? {
              ...mission,
              companies: mission.companies.map(company =>
                company.id === companyId
                  ? { ...company, [field]: value }
                  : company
              ),
            }
          : mission
      )
    );
  }

  function deleteCompany(missionId, companyId) {
    if (!window.confirm("Supprimer cette entreprise de la mission ?")) return;

    setMissions(current =>
      current.map(mission =>
        mission.id === missionId
          ? {
              ...mission,
              companies: mission.companies.filter(
                company => company.id !== companyId
              ),
            }
          : mission
      )
    );
    setNotice("Entreprise supprimée.");
  }

  function updateTransmission(missionId, value) {
    setMissions(current =>
      current.map(mission =>
        mission.id === missionId
          ? { ...mission, transmission: value }
          : mission
      )
    );
  }

  const greeting = new Date().getHours() < 12
    ? "Bonjour"
    : new Date().getHours() < 18
      ? "Bon après-midi"
      : "Bonsoir";

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-symbol"><Sun size={25} /></div>
          <div>
            <h2>AKSSIL AKK JAMM</h2>
            <span>SOW POULLO DJIERI</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-caption">ESPACE PERSONNEL</div>

        <nav className="navigation">
          {NAVIGATION.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-link ${page === item.id ? "active" : ""}`}
                onClick={() => changePage(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {page === item.id && (
                  <ChevronRight size={16} className="nav-arrow" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="quote-card">
            <Sparkles size={19} />
            <p>Chaque jour est une nouvelle occasion de progresser.</p>
            <span>— Mon engagement</span>
          </div>
          <button className="nav-link" onClick={() => changePage("parametres")}>
            <Settings size={19} />
            <span>Paramètres</span>
          </button>
          <div className="sidebar-footer">© 2026 • MON ESPACE PRIVÉ</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={23} />
          </button>
          <div className="breadcrumb">
            Mon espace <span>/</span> {pageTitle}
          </div>
          <div className="topbar-actions">
            <span className="date-today">
              {new Date().toLocaleDateString("fr-FR", {
                weekday: "long", day: "numeric", month: "long"
              })}
            </span>
            <button className="notification-button" title="Notifications">
              <Bell size={19} />
              {overdue > 0 && <i />}
            </button>
            <div className="avatar">S</div>
          </div>
        </header>

        <div className="content">
          {notice && (
            <div className="notice">
              <CheckCircle2 size={17} />
              {notice}
              <button onClick={() => setNotice("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {/* TABLEAU DE BORD */}

          {page === "dashboard" && (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">
                    <Sun size={16} /> MON ESPACE PERSONNEL
                  </div>
                  <h1>{greeting}, bienvenue !</h1>
                  <p>
                    Organise tes journées, avance dans tes projets et célèbre
                    tes réussites.
                  </p>
                </div>
                <button className="primary-button" onClick={() => openNewTask()}>
                  <Plus size={18} /> Nouvelle tâche
                </button>
              </section>

              <section className="stats-grid">
                <StatCard icon={ListTodo} label="Total des tâches" value={tasks.length} color="brown" />
                <StatCard icon={CheckCircle2} label="Terminées" value={completed} color="green" />
                <StatCard icon={Clock3} label="En attente" value={pending} color="gold" />
                <StatCard icon={CalendarDays} label="En retard" value={overdue} color="red" />
              </section>

              <section className="dashboard-grid">
                <div className="panel tasks-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">MON ORGANISATION</span>
                      <h2>Mes tâches du jour</h2>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => changePage("calendrier")}
                    >
                      Tout voir <ArrowUpRight size={16} />
                    </button>
                  </div>
                  {todayTasks.length === 0 ? (
                    <EmptyState
                      title="Aucune tâche prévue aujourd'hui"
                      description="Profite de ce moment ou ajoute une nouvelle tâche."
                      onAdd={() => openNewTask()}
                    />
                  ) : (
                    <TaskList
                      tasks={todayTasks}
                      onToggle={toggleTask}
                      onEdit={openEditTask}
                      onDelete={deleteTask}
                      categoryLabel={categoryLabel}
                    />
                  )}
                </div>

                <div className="panel progress-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">MON AVANCEMENT</span>
                      <h2>Progression générale</h2>
                    </div>
                    <Target size={21} className="muted-icon" />
                  </div>
                  <div
                    className="progress-circle"
                    style={{
                      "--progress": `${
                        tasks.length ? completed / tasks.length * 100 : 0
                      }%`
                    }}
                  >
                    <div>
                      <strong>
                        {tasks.length
                          ? Math.round(completed / tasks.length * 100)
                          : 0}%
                      </strong>
                      <span>accompli</span>
                    </div>
                  </div>
                  <p className="progress-note">
                    {completed} tâche(s) terminée(s) sur {tasks.length}.
                  </p>
                  <div className="progress-legend">
                    <span><i className="dot done-dot" /> Terminées</span>
                    <span><i className="dot pending-dot" /> À faire</span>
                  </div>
                </div>
              </section>

              <section className="panel category-panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">MES TROIS UNIVERS</span>
                    <h2>Mes espaces d'activité</h2>
                  </div>
                </div>
                <div className="category-grid">
                  {CATEGORIES.map(category => {
                    const Icon = category.icon;
                    const count = tasks.filter(
                      t => t.category === category.id && !t.done
                    ).length;
                    return (
                      <button
                        className={`category-card ${category.id}`}
                        key={category.id}
                        onClick={() => changePage(category.id)}
                      >
                        <div className="category-icon"><Icon size={23} /></div>
                        <div>
                          <h3>{category.label}</h3>
                          <p>{count} tâche(s) en attente</p>
                        </div>
                        <ChevronRight size={19} />
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {/* PROFESSIONNEL : SUIVI DES MISSIONS */}

          {page === "professionnel" && (
            <section className="mission-page">
              <div className="professional-tabs">
  <button
    className={professionalTab === "missions" ? "active" : ""}
    onClick={() => setProfessionalTab("missions")}
  >
    <BriefcaseBusiness size={23} />
    <strong>Missions professionnelles</strong>
    <span>Missions et entreprises</span>
  </button>

  <button
    className={professionalTab === "travaux" ? "active" : ""}
    onClick={() => setProfessionalTab("travaux")}
  >
    <ClipboardCheck size={23} />
    <strong>Travaux confiés</strong>
    <span>Travaux et échéances</span>
  </button>

  <button
    className={professionalTab === "reunions" ? "active" : ""}
    onClick={() => setProfessionalTab("reunions")}
  >
    <CalendarDays size={23} />
    <strong>Réunions</strong>
    <span>Notes et décisions</span>
  </button>
</div>

{professionalTab === "missions" && (
  <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">
                    <BriefcaseBusiness size={16} /> ORGANISATION PROFESSIONNELLE
                  </div>
                  <h1>Mes missions professionnelles</h1>
                  <p>
                    Regroupe plusieurs entreprises dans une mission et suis
                    séparément chaque étape de leur traitement.
                  </p>
                </div>
                <button className="primary-button" onClick={openNewMission}>
                  <Plus size={18} /> Nouvelle mission
                </button>
              </section>

              <div className="mission-summary">
                <div className="mission-summary-card">
                  <BriefcaseBusiness size={21} />
                  <div>
                    <strong>{missions.length}</strong>
                    <span>Mission(s)</span>
                  </div>
                </div>
                <div className="mission-summary-card">
                  <Building2 size={21} />
                  <div>
                    <strong>
                      {missions.reduce(
                        (total, mission) => total + mission.companies.length,
                        0
                      )}
                    </strong>
                    <span>Entreprise(s)</span>
                  </div>
                </div>
                <div className="mission-summary-card">
                  <CheckCircle2 size={21} />
                  <div>
                    <strong>
                      {missions.filter(isMissionComplete).length}
                    </strong>
                    <span>Mission(s) terminée(s)</span>
                  </div>
                </div>
                <div className="mission-summary-card">
                  <Send size={21} />
                  <div>
                    <strong>
                      {missions.filter(m => m.transmission === "sent").length}
                    </strong>
                    <span>Mission(s) transmise(s)</span>
                  </div>
                </div>
              </div>

              {missions.length === 0 ? (
                <div className="panel">
                  <EmptyState
                    title="Aucune mission enregistrée"
                    description="Crée ta première mission pour commencer à ajouter et suivre les entreprises."
                    onAdd={openNewMission}
                  />
                </div>
              ) : (
                <div className="missions-list">
                  {missions.map(mission => {
                    const totalCompanies = mission.companies.length;
                    const finishedCompanies = mission.companies.filter(
                      isCompanyComplete
                    ).length;
                    const percent = totalCompanies
                      ? Math.round(finishedCompanies / totalCompanies * 100)
                      : 0;

                    return (
                      <article className="panel mission-card" key={mission.id}>
                        <div className="mission-card-header">
                          <div className="mission-heading">
                            <div className="mission-icon">
                              <BriefcaseBusiness size={23} />
                            </div>
                            <div>
                              <span className="eyebrow">MISSION</span>
                              <h2>{mission.name}</h2>
                              <p>
                                {formatDate(mission.startDate)} —{" "}
                                {formatDate(mission.endDate)}
                              </p>
                            </div>
                          </div>
                          <div className="mission-actions">
                            <button
                              title="Modifier la mission"
                              onClick={() => openEditMission(mission)}
                            >
                              <Pencil size={17} />
                            </button>
                            <button
                              title="Supprimer la mission"
                              onClick={() => deleteMission(mission.id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </div>

                        {mission.description && (
                          <p className="mission-description">
                            {mission.description}
                          </p>
                        )}

                        <div className="mission-progress-area">
                          <div className="mission-progress-label">
                            <strong>Avancement des entreprises</strong>
                            <span>
                              {finishedCompanies}/{totalCompanies} terminée(s)
                            </span>
                          </div>
                          <div className="mission-progress-track">
                            <div
                              className="mission-progress-fill"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <div className="mission-status-line">
                            {totalCompanies === 0
                              ? "Ajoute les entreprises concernées par cette mission."
                              : isMissionComplete(mission)
                                ? "Toutes les entreprises ont terminé les trois étapes."
                                : "Mission en cours de réalisation."}
                          </div>
                        </div>

                        <div className="companies-heading">
                          <h3>
                            <Building2 size={18} /> Entreprises de la mission
                          </h3>
                          <span>{totalCompanies} entreprise(s)</span>
                        </div>

                        {mission.companies.length === 0 ? (
                          <p className="no-companies">
                            Aucune entreprise pour le moment.
                          </p>
                        ) : (
                          <div className="companies-list">
                            {mission.companies.map((company, index) => (
                              <div className="company-card" key={company.id}>
                                <div className="company-card-heading">
                                  <div>
                                    <span className="company-number">
                                      ENTREPRISE {index + 1}
                                    </span>
                                    <h4>{company.name}</h4>
                                  </div>
                                  <div className="company-heading-actions">
                                    {isCompanyComplete(company) ? (
                                      <span className="company-complete">
                                        <CheckCircle2 size={15} /> Terminée
                                      </span>
                                    ) : (
                                      <span className="company-in-progress">
                                        {getCompanyProgress(company)}/3 étapes
                                      </span>
                                    )}
                                    <button
                                      title="Supprimer l'entreprise"
                                      onClick={() =>
                                        deleteCompany(mission.id, company.id)
                                      }
                                    >
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                </div>

                                <div className="company-steps">
                                  <div className="company-step">
                                    <label>
                                      <span className="step-number">1</span>
                                      Visite effectuée
                                    </label>
                                    <select
                                      value={company.visit}
                                      onChange={e =>
                                        updateCompany(
                                          mission.id,
                                          company.id,
                                          "visit",
                                          e.target.value
                                        )
                                      }
                                    >
                                      <option value="pending">En attente</option>
                                      <option value="done">Effectuée</option>
                                    </select>
                                  </div>

                                  <div className="company-step">
                                    <label>
                                      <span className="step-number">2</span>
                                      Compte rendu Word
                                    </label>
                                    <select
                                      value={company.report}
                                      onChange={e =>
                                        updateCompany(
                                          mission.id,
                                          company.id,
                                          "report",
                                          e.target.value
                                        )
                                      }
                                    >
                                      <option value="pending">En attente</option>
                                      <option value="done">Fait</option>
                                    </select>
                                  </div>

                                  <div className="company-step">
                                    <label>
                                      <span className="step-number">3</span>
                                      Avis Word
                                    </label>
                                    <select
                                      value={company.opinion}
                                      onChange={e =>
                                        updateCompany(
                                          mission.id,
                                          company.id,
                                          "opinion",
                                          e.target.value
                                        )
                                      }
                                    >
                                      <option value="pending">En attente</option>
                                      <option value="done">Fait</option>
                                    </select>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="add-company-area">
                          <label>Ajouter une entreprise à cette mission</label>
                          <div className="add-company-row">
                            <input
                              value={companyInputs[mission.id] || ""}
                              onChange={e =>
                                setCompanyInputs(current => ({
                                  ...current,
                                  [mission.id]: e.target.value,
                                }))
                              }
                              onKeyDown={e => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  addCompany(mission.id);
                                }
                              }}
                              placeholder="Nom de l'entreprise..."
                            />
                            <button
                              className="secondary-button"
                              onClick={() => addCompany(mission.id)}
                            >
                              <Plus size={17} /> Ajouter
                            </button>
                          </div>
                        </div>

                        <div className="mission-transmission">
                          <div>
                            <h3><Send size={18} /> Transmission de la mission</h3>
                            <p>
                              À mettre à jour lorsque le dossier complet est transmis.
                            </p>
                          </div>
                          <select
                            value={mission.transmission || "pending"}
                            onChange={e =>
                              updateTransmission(mission.id, e.target.value)
                            }
                          >
                            <option value="pending">En attente</option>
                            <option value="sent">Transmise</option>
                          </select>
                        </div>
                      </article>
                    );
                  })}
                </div>

              )}
            </>
          )}

          {professionalTab === "travaux" && <TravauxConfies />}
          {professionalTab === "reunions" && <Reunions />}
            </section>
          )}

          {/* PERSONNEL ET PRESTATIONS */}


{page === "personnel" && <Personnel />}

{page === "prestations" && (
  <Prestations />
)}
          {/* CALENDRIER */}

          {page === "calendrier" && (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">PLANIFICATION</div>
                  <h1>Mon calendrier</h1>
                  <p>Retrouve tes tâches classées par date d'échéance.</p>
                </div>
                <button className="primary-button" onClick={() => openNewTask()}>
                  <Plus size={18} /> Ajouter
                </button>
              </section>
              <div className="panel">
                <TaskList
                  tasks={[...filteredTasks].sort((a, b) =>
                    (a.date || "9999").localeCompare(b.date || "9999")
                  )}
                  onToggle={toggleTask}
                  onEdit={openEditTask}
                  onDelete={deleteTask}
                  categoryLabel={categoryLabel}
                />
                {filteredTasks.length === 0 && (
                  <EmptyState
                    title="Ton calendrier est vide"
                    description="Ajoute une tâche avec une date pour commencer."
                    onAdd={() => openNewTask()}
                  />
                )}
              </div>
            </>
          )}

          {/* OBJECTIFS */}

          {page === "objectifs" && (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">CAP SUR L'AVENIR</div>
                  <h1>Mes objectifs</h1>
                  <p>Chaque petite action te rapproche de tes ambitions.</p>
                </div>
                <button className="primary-button" onClick={() => openNewTask()}>
                  <Plus size={18} /> Ajouter un objectif
                </button>
              </section>
              <div className="panel">
                <EmptyState
                  title="Construisons tes objectifs"
                  description="Pour le moment, tu peux enregistrer tes objectifs comme des tâches et leur attribuer une date."
                  onAdd={() => openNewTask()}
                />
              </div>
            </>
          )}

          {/* STATISTIQUES */}

          {page === "statistiques" && (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">MES RÉSULTATS</div>
                  <h1>Mes statistiques</h1>
                  <p>Observe ton évolution et tes réalisations.</p>
                </div>
              </section>
              <section className="stats-grid">
                <StatCard icon={ListTodo} label="Total des tâches" value={tasks.length} color="brown" />
                <StatCard icon={CheckCircle2} label="Terminées" value={completed} color="green" />
                <StatCard icon={Clock3} label="En attente" value={pending} color="gold" />
                <StatCard icon={CalendarDays} label="En retard" value={overdue} color="red" />
              </section>
              <div className="panel statistics-panel">
                <h2>Répartition par activité</h2>
                {CATEGORIES.map(category => {
                  const total = tasks.filter(
                    t => t.category === category.id
                  ).length;
                  const done = tasks.filter(
                    t => t.category === category.id && t.done
                  ).length;
                  const percent = total ? Math.round(done / total * 100) : 0;
                  return (
                    <div className="stat-line" key={category.id}>
                      <div className="stat-line-label">
                        <span>{category.label}</span>
                        <strong>{done}/{total}</strong>
                      </div>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* PARAMÈTRES */}

          {page === "parametres" && (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">PERSONNALISATION</div>
                  <h1>Paramètres</h1>
                  <p>Les informations générales de ton espace personnel.</p>
                </div>
              </section>
              <div className="panel settings-panel">
                <div className="settings-brand">
                  <Sun size={28} />
                  <div>
                    <h2>AKSSIL AKK JAMM</h2>
                    <p>SOW POULLO DJIERI</p>
                  </div>
                </div>
                <p>Version initiale de ton espace personnel.</p>
                <div className="storage-status">
                  <CheckCircle2 size={18} /> Sauvegarde locale activée sur cet appareil.
                </div>
                <p className="small-note">
                  La connexion privée et la synchronisation entre appareils
                  seront configurées dans la prochaine étape.
                </p>
              </div>
            </>
          )}

          <footer className="main-footer">
            AKSSIL AKK JAMM – SOW POULLO DJIERI{" "}
            <span>•</span> Mon espace, mes ambitions.
          </footer>
        </div>
      </main>

      {/* FENÊTRE DE CRÉATION DE MISSION */}

      {showMissionForm && (
        <div
          className="modal-backdrop"
          onClick={() => setShowMissionForm(false)}
        >
          <div
            className="task-modal"
            onClick={event => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">
                  {editingMissionId ? "MODIFICATION" : "ESPACE PROFESSIONNEL"}
                </span>
                <h2>
                  {editingMissionId ? "Modifier la mission" : "Nouvelle mission"}
                </h2>
              </div>
              <button
                className="close-button"
                onClick={() => setShowMissionForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={saveMission}>
              <label>Nom de la mission *</label>
              <input
                autoFocus
                required
                value={missionForm.name}
                onChange={e =>
                  setMissionForm({ ...missionForm, name: e.target.value })
                }
                placeholder="Ex. Mission de visite des entreprises..."
              />

              <div className="form-row">
                <div>
                  <label>Date de début</label>
                  <input
                    type="date"
                    value={missionForm.startDate}
                    onChange={e =>
                      setMissionForm({
                        ...missionForm,
                        startDate: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label>Date de fin</label>
                  <input
                    type="date"
                    value={missionForm.endDate}
                    onChange={e =>
                      setMissionForm({
                        ...missionForm,
                        endDate: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <label>Description ou observations</label>
              <textarea
                rows="3"
                value={missionForm.description}
                onChange={e =>
                  setMissionForm({
                    ...missionForm,
                    description: e.target.value,
                  })
                }
                placeholder="Quelques détails sur la mission..."
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowMissionForm(false)}
                >
                  Annuler
                </button>
                <button type="submit" className="primary-button">
                  <CheckCircle2 size={17} />
                  {editingMissionId ? "Enregistrer" : "Créer la mission"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FENÊTRE DES TÂCHES */}

      {showForm && (
        <div
          className="modal-backdrop"
          onClick={() => setShowForm(false)}
        >
          <div
            className="task-modal"
            onClick={event => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">
                  {editingId ? "MODIFICATION" : "NOUVELLE ACTIVITÉ"}
                </span>
                <h2>
                  {editingId ? "Modifier la tâche" : "Ajouter une tâche"}
                </h2>
              </div>
              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>
            <form onSubmit={saveTask}>
              <label>Titre de la tâche *</label>
              <input
                autoFocus
                required
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="Ex. Préparer un rapport..."
              />
              <label>Rubrique</label>
              <select
                value={form.category}
                onChange={e =>
                  setForm({ ...form, category: e.target.value })
                }
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
              <label>Description</label>
              <textarea
                rows="3"
                value={form.description}
                onChange={e =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Quelques détails sur cette tâche..."
              />
              <div className="form-row">
                <div>
                  <label>Date limite</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={e =>
                      setForm({ ...form, date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label>Priorité</label>
                  <select
                    value={form.priority}
                    onChange={e =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option value="haute">Haute</option>
                    <option value="moyenne">Moyenne</option>
                    <option value="basse">Basse</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowForm(false)}
                >
                  Annuler
                </button>
                <button type="submit" className="primary-button">
                  <CheckCircle2 size={17} />
                  {editingId ? "Enregistrer" : "Ajouter la tâche"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}><Icon size={21} /></div>
      <div><span>{label}</span><strong>{value}</strong></div>
    </div>
  );
}

function EmptyState({ title, description, onAdd }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><CalendarCheck size={27} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {onAdd && (
        <button className="text-button" onClick={onAdd}>
          <Plus size={16} /> Ajouter maintenant
        </button>
      )}
    </div>
  );
}

function TaskSection({
  tasks, search, setSearch, filter, setFilter,
  onToggle, onEdit, onDelete, categoryLabel, onAdd
}) {
  return (
    <section className="panel task-section">
      <div className="task-toolbar">
        <div className="search-field">
          <Search size={18} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher une tâche..."
          />
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="toutes">Toutes les tâches</option>
          <option value="encours">À faire</option>
          <option value="terminees">Terminées</option>
          <option value="urgentes">Priorité haute</option>
        </select>
      </div>
      {tasks.length === 0 ? (
        <EmptyState
          title="Aucune tâche trouvée"
          description="Ajoute une activité pour commencer ton organisation."
          onAdd={onAdd}
        />
      ) : (
        <TaskList
          tasks={tasks}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          categoryLabel={categoryLabel}
        />
      )}
    </section>
  );
}

function TaskList({ tasks, onToggle, onEdit, onDelete, categoryLabel }) {
  return (
    <div className="task-list">
      {tasks.map(task => (
        <div
          className={`task-row ${task.done ? "task-done" : ""}`}
          key={task.id}
        >
          <button
            className="task-check"
            onClick={() => onToggle(task.id)}
            title="Changer le statut"
          >
            {task.done
              ? <CheckCircle2 size={21} />
              : <Circle size={21} />}
          </button>
          <div className="task-info">
            <h3>{task.title}</h3>
            {task.description && <p>{task.description}</p>}
            <div className="task-meta">
              <span className="task-category">
                {categoryLabel(task.category)}
              </span>
              <span>
                <CalendarDays size={13} /> {formatDate(task.date)}
              </span>
              <span className={`priority priority-${task.priority}`}>
                {PRIORITIES[task.priority]}
              </span>
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => onEdit(task)} title="Modifier">
              <Pencil size={16} />
            </button>
            <button onClick={() => onDelete(task.id)} title="Supprimer">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;