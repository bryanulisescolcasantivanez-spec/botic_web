import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import API from "../services/api";

function Clientes() {

  const [clientes, setClientes] = useState([]);

  const getClientes = async () => {

    try {

      const response = await API.get("/clientes");

      setClientes(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    getClientes();

  }, []);

  return (
    <div>

      <Navbar />

      <div className="container">

        <h1>Clientes</h1>

        <table className="product-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Correo</th>
            </tr>
          </thead>

          <tbody>

            {clientes.map((cliente) => (

              <tr key={cliente.id}>
                <td>{cliente.id}</td>
                <td>{cliente.nombre}</td>
                <td>{cliente.telefono}</td>
                <td>{cliente.correo}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );

}

export default Clientes;