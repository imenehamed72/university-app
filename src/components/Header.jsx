import { Link } from "react-router-dom";


function Header() {
  return (
    <header>
      <div style={{ display: "flex", alignItems: "center", padding: "10px 20px", backgroundColor: "#f2f2f2" }}>
        <div style={{ flex: 1, textAlign: "center" }}>
          <h2 style={{ margin: 0 }}>Institut Supérieur d'Informatique de Mahdia</h2>
          <p style={{ margin: "5px 0 0" }}>ISIMA</p>
        </div>
      </div>

      <nav style={{ backgroundColor: "#e1bee7", padding: "12px", textAlign: "center" }}>
        <Link to="/" style={linkStyle}>Accueil</Link>
        <Link to="/etudiants" style={linkStyle}>Etudiants</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </nav>
    </header>
  );
}

const linkStyle = { color: "white", margin: "0 15px", textDecoration: "none" };

export default Header;