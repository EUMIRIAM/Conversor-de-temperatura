const valorInput = document.getElementById("number");
const botaoCalcular = document.getElementById("btn-calcular");

botaoCalcular.addEventListener("click", converterParaFahrenheit);

function converterParaFahrenheit() {
  const valorEmCelsius = Number(document.getElementById("number").value);

  let resultadoMultiplicacao = valorEmCelsius * 1.8;
  let resultadoFinal = resultadoMultiplicacao + 32;
  document.getElementById("resultado").textContent =
    `O resultado: ${resultadoFinal.toFixed(2)} °F`;
}
