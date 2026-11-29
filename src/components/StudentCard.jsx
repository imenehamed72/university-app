import { useState } from "react";

function StudentCard(props) {
  const ville = props.ville || "Non renseignée";
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerCoordonnees() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="Card">
      <img src={props.image} alt={props.nom} />
      <h1>Fiche étudiant</h1>

      <p>Nom & Prénom : {props.prenom} {props.nom}</p>

      {coordonneesVisibles && (
        <>
          <p>Email : {props.email}</p>
          <p>Téléphone : {props.telephone}</p>
        </>
      )}

      <p>Filière : {props.filiere}</p>
      <p>Année : {props.annee}</p>
      <p>Groupe : {props.groupe}</p>
      <p>Ville : {ville}</p>

      <div className="boutons">
        <button onClick={basculerCoordonnees}>
          {coordonneesVisibles
            ? "Masquer les coordonnées"
            : "Afficher les coordonnées"}
        </button>
        <a href={`mailto:${props.email}`}>
          <button>Contacter</button>
        </a>
        <button onClick={() => props.onModifier(props.id)}>Modifier</button>
        <button onClick={() => props.onSupprimer(props.id)}>Supprimer</button>
      </div>
    </div>
  );
}

export default StudentCard;