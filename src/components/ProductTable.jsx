function ProductTable({
  products,
  deleteProduct,
}) {
  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>{product.id}</td>

            <td>{product.nombre}</td>

            <td>S/ {product.precio}</td>

            <td>{product.stock}</td>

            <td>
              {product.stock <= 5 ? (
                <span className="low-stock">
                  Stock Bajo
                </span>
              ) : (
                <span className="available">
                  Disponible
                </span>
              )}
            </td>

            <td>
              <button
                className="delete-btn"
                onClick={() =>
                  deleteProduct(product.id)
                }
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;