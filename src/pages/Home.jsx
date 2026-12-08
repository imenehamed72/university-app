import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <div className="home-box">
        <h1>Bienvenue à l'ISIMA</h1>
        <h2>Application de gestion des étudiants</h2>
        <p>Cette application permet de gérer les informations des étudiants.</p>
        <p>
          Consultez la liste des étudiants, ajoutez de nouveaux étudiants et
          modifiez leurs informations.
        </p>
      </div>
    </div>
  );
}

export default Home;