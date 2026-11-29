import { useState, useRef } from "react";

function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant,
}) {
  const [erreurs, setErreurs] = useState({});
  const [nom, setNom] = useState(
    etudiantAModifier ? etudiantAModifier.nom : ""
  );
  const [prenom, setPrenom] = useState(
    etudiantAModifier ? etudiantAModifier.prenom : ""
  );
  const [email, setEmail] = useState(
    etudiantAModifier ? etudiantAModifier.email : ""
  );
  const [telephone, setTelephone] = useState(
    etudiantAModifier ? etudiantAModifier.telephone : ""
  );
  const [filiere, setFiliere] = useState(
    etudiantAModifier ? etudiantAModifier.filiere : ""
  );
  const [annee, setAnnee] = useState(
    etudiantAModifier ? etudiantAModifier.annee : ""
  );
  const [groupe, setGroupe] = useState(
    etudiantAModifier ? etudiantAModifier.groupe : ""
  );
  const [ville, setVille] = useState(
    etudiantAModifier ? etudiantAModifier.ville : ""
  );
  const [image, setImage] = useState(
    etudiantAModifier ? etudiantAModifier.image : null
  );
  const fichierRef = useRef(null);

  function reinitialiser() {
    setNom("");
    setPrenom("");
    setEmail("");
    setTelephone("");
    setFiliere("");
    setAnnee("");
    setGroupe("");
    setVille("");
    setImage(null);
    setErreurs({});
    if (fichierRef.current) fichierRef.current.value = "";
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Nom est obligatoire";
    }
    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Prenom est obligatoire";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validerFormulaire()) {
      return;
    }
    const nouvelEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      filiere,
      annee,
      groupe,
      ville,
      image,
    };
    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...nouvelEtudiant,
      });
    } else {
      onAjouterEtudiant(nouvelEtudiant);
    }
    console.log("Nouvel étudiant ajouté :", nouvelEtudiant);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>
        {etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}
      </h2>

      <div className="form-group">
        <label htmlFor="nom">Nom :</label>
        <input
          type="text"
          id="nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="prenom">Prénom :</label>
        <input
          type="text"
          id="prenom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
        />
        {erreurs.prenom && <p className="erreur">{erreurs.prenom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="telephone">Téléphone :</label>
        <input
          type="tel"
          id="telephone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="filiere">Filière :</label>
        <select
          id="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
        >
          <option value="">Sélectionnez une filière</option>
          <option value="GLSI">GLSI</option>
          <option value="LBC">LBC</option>
          <option value="LCS">LCS</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="annee">Année :</label>
        <input
          type="text"
          id="annee"
          value={annee}
          onChange={(e) => setAnnee(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="groupe">Groupe :</label>
        <input
          type="text"
          id="groupe"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="ville">Ville :</label>
        <input
          type="text"
          id="ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Image :</label>
        <input
          type="file"
          id="image"
          accept="image/*"
          ref={fichierRef}
          onChange={(e) => {
            const fichier = e.target.files[0];
            if (fichier) {
              setImage(URL.createObjectURL(fichier));
            }
          }}
        />
      </div>

      <button type="submit" className="btn-submit">
        {etudiantAModifier ? "Modifier" : "Ajouter"}
      </button>
      <button type="button" onClick={reinitialiser}>Réinitialiser</button>
    </form>
  );
}

export default StudentForm;