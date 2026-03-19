import { useEffect, useState } from "react";

function App() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("https://zany-trout-69r4jjp7655gc4rpj-3001.app.github.dev/productos")
      .then(res => res.json())
      .then(data => setProductos(data));
  }, []);

  return (
    <div>
      <h1>Mini ERP 🛒</h1>
      <ul>
        {productos.map(p => (
          <li key={p.id}>{p.nombre} - S/ {p.precio}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;