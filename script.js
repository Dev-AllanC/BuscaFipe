const marcaSelect = document.getElementById("marca");
const modeloSelect = document.getElementById("modelo");
const anoSelect = document.getElementById("ano");
const resultado = document.getElementById("resultado");

async function carregarMarcas() {
  const response = await fetch(
    "https://parallelum.com.br/fipe/api/v1/carros/marcas",
  );

  const marcas = await response.json();

  marcas.forEach((marca) => {
    const option = document.createElement("option");

    option.value = marca.codigo;
    option.textContent = marca.nome;

    marcaSelect.appendChild(option);
  });
}

carregarMarcas();

marcaSelect.addEventListener("change", async () => {
  modeloSelect.innerHTML = "<option>Selecione o modelo</option>";

  const codigoMarca = marcaSelect.value;

  const response = await fetch(
    `https://parallelum.com.br/fipe/api/v1/carros/marcas/${codigoMarca}/modelos`,
  );

  const data = await response.json();

  data.modelos.forEach((modelo) => {
    const option = document.createElement("option");

    option.value = modelo.codigo;
    option.textContent = modelo.nome;

    modeloSelect.appendChild(option);
  });
});

modeloSelect.addEventListener("change", async () => {
  anoSelect.innerHTML = "<option>Selecione o ano</option>";

  const codigoMarca = marcaSelect.value;
  const codigoModelo = modeloSelect.value;

  const response = await fetch(
    `https://parallelum.com.br/fipe/api/v1/carros/marcas/${codigoMarca}/modelos/${codigoModelo}/anos`,
  );

  const anos = await response.json();

  anos.forEach((ano) => {
    const option = document.createElement("option");

    option.value = ano.codigo;
    option.textContent = ano.nome;

    anoSelect.appendChild(option);
  });
});

document.getElementById("buscar").addEventListener("click", async () => {
  const codigoMarca = marcaSelect.value;
  const codigoModelo = modeloSelect.value;
  const codigoAno = anoSelect.value;

  const response = await fetch(
    `https://parallelum.com.br/fipe/api/v1/carros/marcas/${codigoMarca}/modelos/${codigoModelo}/anos/${codigoAno}`,
  );

  const data = await response.json();

  resultado.innerHTML = `
    <p><strong>Carro:</strong> ${data.Modelo}</p>
    <p><strong>Ano:</strong> ${data.AnoModelo}</p>
    <p><strong>Valor:</strong> ${data.Valor}</p>
  `;
});
