import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div>
      <Navbar />

      <h1>Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Productos</h3>
          <p>20</p>
        </div>

        <div className="card">
          <h3>Ventas del Día</h3>
          <p>S/ 500</p>
        </div>

        <div className="card">
          <h3>Stock Bajo</h3>
          <p>3</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;