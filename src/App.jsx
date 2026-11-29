import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentImage from "./assets/Student.png";
import StudentImage2 from "./assets/studentImage.png";
import { useState } from "react";

const etudiantsInitiaux = [
  {
    id: 1,
    nom: "Hamed",
    prenom: "Imene",
    email: "imenehamed72@gmail.com",
    telephone: "+216 22 598 878",
    filiere: "Génie Logiciel et Systèmes d'Information",
    annee: "2ème année",
    groupe: "GLSI2 A",
    ville: "Mahdia",
    image: StudentImage2,
  },
  {
    id: 2,
    nom: "Ben Ali",
    prenom: "Ahmed",
    email: "ahmed.benali@gmail.com",
    telephone: "+216 12 345 678",
    filiere: "Génie Mécanique",
    annee: "3ème année",
    groupe: "GM3 B",
    ville: "Sousse",
    image: StudentImage,
  },
  {
    id: 3,
    nom: "Trabelsi",
    prenom: "Sarra",
    email: "sarra.trabelsi@gmail.com",
    telephone: "+216 11 111 111",
    filiere: "Licence Computer Science",
    annee: "1ère année",
    groupe: "LCS 1",
    ville: "",
    image: StudentImage2,
  },
  {
    id: 4,
    nom: "Khalfallh",
    prenom: "Mariem",
    email: "mariem.khalfallh@gmail.com",
    telephone: "+216 22 222 222",
    filiere: "Licence Business Computing",
    annee: "2ème année",
    groupe: "LBC 2",
    ville: "",
    image: StudentImage2,
  },
];

function App() {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);
  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
      image: nouvelEtudiant.image || StudentImage,
    };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(id) {
    setEtudiantAModifier(etudiants.find((e) => e.id === id));
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((e) =>
        e.id === etudiantModifie.id ? { ...etudiantModifie, id: e.id } : e
      )
    );
    setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <>
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "new"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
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
            annee={etudiant.annee}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
        {etudiantsFiltres.length === 0 && <p>Aucun étudiant trouvé pour cette filière.</p>}
      </div>
    </>
  );
}

export default App;