import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import StudentImage from "./assets/Student.png";
import StudentImage2 from "./assets/studentImage.png";
import { useState } from "react";

const etudiantsInitiaux = [
  {
    id: 1,
    Nom: "Hamed",
    Prénom: "Imene",
    Email: "imenehamed72@gmail.com",
    Téléphone: "+216 22 598 878",
    Filière: "Génie Logiciel et Systèmes d'Information",
    Année: "2ème année",
    Groupe: "GLSI2 A",
    Ville: "Mahdia",
    Image: StudentImage2,
  },
  {
    id: 2,
    Nom: "Ben Ali",
    Prénom: "Ahmed",
    Email: "ahmed.benali@gmail.com",
    Téléphone: "+216 12 345 678",
    Filière: "Génie Mécanique",
    Année: "3ème année",
    Groupe: "GM3 B",
    Ville: "Sousse",
    Image: StudentImage,
  },
  {
    id: 3,
    Nom: "Trabelsi",
    Prénom: "Sarra",
    Email: "sarra.trabelsi@gmail.com",
    Téléphone: "+216 11 111 111",
    Filière: "Licence Computer Science",
    Année: "1ère année",
    Groupe: "LCS 1",
    Ville: "",
    Image: StudentImage2,
  },
  {
    id: 4,
    Nom: "Khalfallh",
    Prénom: "Mariem",
    Email: "mariem.khalfallh@gmail.com",
    Téléphone: "+216 22 222 222",
    Filière: "Licence Business Computing",
    Année: "2ème année",
    Groupe: "LBC 2",
    Ville: "",
    Image: StudentImage2,
  },
];

function App() {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);
  const [recherche, setRecherche] = useState("");

  function ajouterEtudiant() {
    const nouveauEtudiant = {
      id: etudiants.length + 1,
      Nom: "Ben Salem",
      Prénom: "Yassine",
      Email: "yassine.bensalem@gmail.com",
      Téléphone: "+216 99 888 777",
      Filière: "Génie Logiciel et Systèmes d'Information",
      Année: "2ème année",
      Groupe: "GLSI2 B",
      Ville: "Sfax",
      Image: StudentImage,
    };
    setEtudiants([...etudiants, nouveauEtudiant]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Saisir le nouveau prénom :");
    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciens) =>
        anciens.map((e) =>
          e.id === id ? { ...e, Prénom: nouveauPrenom } : e
        )
      );
    }
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.Filière.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <>
      <div className="actions">
        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button onClick={ajouterEtudiant}>Ajouter un étudiant</button>
      </div>

      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.Prénom}
            nom={etudiant.Nom}
            email={etudiant.Email}
            telephone={etudiant.Téléphone}
            filiere={etudiant.Filière}
            annee={etudiant.Année}
            groupe={etudiant.Groupe}
            ville={etudiant.Ville}
            image={etudiant.Image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
        {etudiantsFiltres.length === 0 && <p>Aucun étudiant trouvé.</p>}
      </div>
    </>
  );
}

export default App;