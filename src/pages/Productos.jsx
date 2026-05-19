import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

import API from "../services/api";

import "../styles/products.css";

function Productos() {

  const [products, setProducts] = useState([]);

  
  // OBTENER PRODUCTOS MYSQL
  const getProducts = async () => {

    try {

      const response = await API.get("/products");

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    }

  };


  // CARGAR PRODUCTOS
  useEffect(() => {

    getProducts();

  }, []);


  // AGREGAR PRODUCTO
  const addProduct = async (product) => {

    try {

      await API.post("/products", product);

      getProducts();

    } catch (error) {

      console.log(error);

    }

  };


  // ELIMINAR PRODUCTO
  const deleteProduct = async (id) => {

    try {

      await API.delete(`/products/${id}`);

      getProducts();

    } catch (error) {

      console.log(error);

    }

  };


  return (
    <div>

      <Navbar />

      <div className="container">

        <h1>Productos</h1>

        <ProductForm addProduct={addProduct} />

        <ProductTable
          products={products}
          deleteProduct={deleteProduct}
        />

      </div>

    </div>
  );

}

export default Productos;