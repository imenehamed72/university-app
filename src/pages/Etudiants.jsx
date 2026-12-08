import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentProvider";

function Etudiants() {
  const { etudiants, loading, error, ajouterEtudiant, supprimerEtudiant, modifierEtudiant } =
    useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function fermerFormulaire() {
    setEtudiantAModifier(null);
  }

  // Ajouter un étudiant
  async function handleAjouter(nouvelEtudiant) {
    try {
      await ajouterEtudiant(nouvelEtudiant);
      fermerFormulaire();
    } catch (err) {
      console.error(err.message);
    }
  }

  // Enregistrer une modification
  async function handleModifier(etudiantModifie) {
    try {
      await modifierEtudiant(etudiantAModifier.id, etudiantModifie);
      fermerFormulaire();
    } catch (err) {
      console.error(err.message);
    }
  }

  function selectionnerEtudiant(id) {
    setEtudiantAModifier(etudiants.find((e) => e.id === id));
  }

  if (loading) return <p className="message">Chargement des étudiants...</p>;
  if (error) return <p className="message erreur">Erreur : {error}</p>;

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <>
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "new"}
        onAjouterEtudiant={handleAjouter}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={handleModifier}
      />

      <div className="actions">
        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={selectionnerEtudiant}
          />
        ))}
        {etudiantsFiltres.length === 0 && (
          <p>Aucun étudiant trouvé pour cette filière.</p>
        )}
      </div>
    </>
  );
}

export default Etudiants;