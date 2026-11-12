import "./App.css";
import heroImg from "./assets/hero.png";

function App() {
  return (
    <div className="card-container">
      <div className="student-card">
        <img src={heroImg} alt="Student Avatar" className="avatar" />
        <h1 className="title">Fiche étudiant</h1>
       <p><strong>Nom & Prénom :</strong> Hamed Imene </p>
       <p><strong>Email :</strong> imenehamed72@gmail.com</p>
       <p><strong>Téléphone :</strong> +216 22 598 878</p>
       <p><strong>Filière :</strong> Génie Logiciel et Systèmes d'Information</p>
       <p><strong>Année d'étude :</strong> </p>
       <p><strong>Groupe :</strong> GLSI2 A</p>
       <p><strong>Ville :</strong> Mahdia</p>
       <a href="mailto:imenehamed72@gmail.com" className="contact-btn">
          Contacter
       </a>
      </div>
   </div>
 );
}

export default App;