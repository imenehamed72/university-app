function Footer() {
  return (
    <footer style={{ backgroundColor: "#e1bee7", color: "white", textAlign: "center", padding: "20px", marginTop: "40px" }}>
      <p>Institut Supérieur d'Informatique de Mahdia (ISIMA)</p>
      <p>Contact : isima@isima.rnu.tn</p>
      <p>© {new Date().getFullYear()} ISIMA. Tous droits réservés.</p>
    </footer>
  );
}

export default Footer;