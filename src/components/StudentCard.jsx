import { Link } from "react-router-dom";

function StudentCard({
  id,
  prenom,
  nom,
  email,
  telephone,
  filiere,
  anneeEtude,
  groupe,
  ville,
  image,
  onSupprimer,
  onModifier,
}) {
  return (
    <div className="card">
      <img src={image} alt={`${prenom} ${nom}`} />
      <h3>
        {prenom} {nom}
      </h3>
      <p>Email : {email}</p>
      <p>Téléphone : {telephone}</p>
      <p>Filière : {filiere}</p>
      <p>Année : {anneeEtude}</p>
      <p>Groupe : {groupe}</p>
      {ville && <p>Ville : {ville}</p>}

      <Link to={`/etudiants/${id}`}>Voir détails</Link>
      <button onClick={() => onModifier(id)}>Modifier</button>
      <button onClick={() => onSupprimer(id)}>Supprimer</button>
    </div>
  );
}

export default StudentCard;