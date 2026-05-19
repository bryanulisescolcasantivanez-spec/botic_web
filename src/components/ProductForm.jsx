import { useState } from "react";

function ProductForm({ addProduct }) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !precio || !stock) {
      alert("Complete todos los campos");
      return;
    }

    addProduct({
      nombre,
      precio: Number(precio),
      stock: Number(stock),
    });

    setNombre("");
    setPrecio("");
    setStock("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nombre producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <button type="submit">
        Agregar Producto
      </button>
    </form>
  );
}

export default ProductForm;