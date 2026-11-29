import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import StudentImage from "./assets/student.jpg";

const etudiants = 
[{
  Nom: "Hamed",
  Prénom: "Imene",
  Email: "imenehamed72@gmail.com",
  Téléphone: "+216 22 598 878",
  Filière: "Génie Logiciel et Systèmes d'Information",
  Année: "2ème année",
  Groupe: "GLSI2 A",
  Ville: "Mahdia",
  Image: StudentImage,
},
{ Nom: "Ben Ali", 
  Prénom: "Ahmed", 
  Email: "ahmed.benali@gmail.com",
  Téléphone: "+216 12 345 678",
  Filiére: "Génie Mécanique",
  Année: "3ème année",
  Groupe: "GM3 B",
  Ville: "Sousse",
  Image: StudentImage,
},
{
  Nom: "Sarra",
  Prénom: "Trabelsi",
  Email: "sarra.trabelsi@gmail.com",
  Téléphone: "+216 98 765 432",
  Filière: "Génie Civil",
  Année: "4ème année",
  Groupe: "GC4 C",
  Ville: "Tunis",
  Image: StudentImage,
}
];
function App() {
 return ( 
  <div className="container">
    {etudiants.map((etudiant) => (
      <StudentCard 
        pronom={etudiant.Prénom}
        nom={etudiant.Nom}
        key={etudiant.Email}
       telephone={etudiant.Téléphone}
       filiere={etudiant.Filière}
       annee={etudiant.Année}
       groupe={etudiant.Groupe}
       ville={etudiant.Ville}
       image={etudiant.Image}
    />  
    ))}
  </div>
 );
}

export default App;