fetch("http://localhost:3000/")
  .then(res => res.text())
  .then(data => {
    document.getElementById("mensaje").textContent = data;
  })
  .catch(() => {
    document.getElementById("mensaje").textContent = "No se pudo conectar con el backend 😢";
  });
