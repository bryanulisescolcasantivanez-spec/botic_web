import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import API from "../services/api";

function Ventas() {

  const [ventas, setVentas] = useState([]);

  const getVentas = async () => {

    try {

      const response = await API.get("/ventas");

      setVentas(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    getVentas();

  }, []);

  return (
    <div>

      <Navbar />

      <div className="container">

        <h1>Ventas</h1>

        <table className="product-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Fecha</th>
            </tr>
          </thead>

          <tbody>

            {ventas.map((venta) => (

              <tr key={venta.id}>
                <td>{venta.id}</td>
                <td>{venta.cliente}</td>
                <td>S/ {venta.total}</td>
                <td>{venta.fecha}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );

}

export default Ventas;