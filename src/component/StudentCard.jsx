function StudentCard(props) {
  const ville=props.ville||"non renseignée";
  return (
    <div className="Card">
      <img src={props.image} />
      <h1>Fiche étudiant </h1>
      <p>Nom: {props.nom}</p>
      <p>Prénom: {props.prenom}</p>
      <p>Email: {props.email}</p>
      <p>Téléphone: {props.telephone}</p>
      <p>Filière: {props.filiere}</p>
      <p>Année: {props.annee}</p>
      <p>Groupe: {props.groupe}</p>
      <p>Ville: {ville}</p>
    </div>
  );
}

export default StudentCard;