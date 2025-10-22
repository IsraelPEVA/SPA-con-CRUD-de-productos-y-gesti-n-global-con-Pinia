document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-busqueda");
  const campo = document.getElementById("campo-busqueda");
  const resultados = document.getElementById("resultados");

  // Simulación de productos (en un proyecto real vendrían de una BD o JSON)
  const productos = [
    { nombre: "Nissan Versa", categoria: "autos" },
    { nombre: "Playera AutoStyle", categoria: "ropa" },
    { nombre: "Rines deportivos", categoria: "accesorios" },
    { nombre: "Tesla Model 3", categoria: "autos" },
    { nombre: "Sudadera AutoStyle", categoria: "ropa" }
  ];

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // evita recargar la página
    const busqueda = campo.value.toLowerCase().trim();
    resultados.innerHTML = ""; // limpia resultados anteriores

    if (busqueda === "") {
      resultados.innerHTML = "<p>Por favor escribe algo para buscar.</p>";
      return;
    }

    // Filtrar productos que coincidan
    const encontrados = productos.filter(p =>
      p.nombre.toLowerCase().includes(busqueda) ||
      p.categoria.toLowerCase().includes(busqueda)
    );

    if (encontrados.length > 0) {
      encontrados.forEach(p => {
        const item = document.createElement("p");
        item.textContent = `${p.nombre} (${p.categoria})`;
        resultados.appendChild(item);
      });
    } else {
      resultados.innerHTML = "<p>No se encontraron resultados.</p>";
    }
  });
});
