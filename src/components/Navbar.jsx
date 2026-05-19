import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Botica Nova Salud</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/ventas">Ventas</Link>
        <Link to="/clientes">Clientes</Link>
      </div>
    </nav>
  );
}

export default Navbar;