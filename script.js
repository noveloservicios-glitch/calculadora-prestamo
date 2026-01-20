document.getElementById("loan-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Lecture des valeurs
  const principal = parseFloat(document.getElementById("amount").value);
  const years = parseInt(document.getElementById("years").value);

  // Vérifications sécurité
  if (principal < 5000) {
    alert("El monto del préstamo debe ser mínimo de 5 000 $.");
    return;
  }

  if (years < 1 || years > 30) {
    alert("La duración del préstamo debe estar entre 1 y 30 años.");
    return;
  }

  const symbol = "$"; // Devise fixe

  // Taux fixe
  const annualRate = 0.02; // 2 %
  const monthlyRate = annualRate / 12;
  const totalMonths = years * 12;

  // Calcul de la mensualité
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  const monthlyPayment = (principal * monthlyRate * factor) / (factor - 1);

  // Calcul total des intérêts et coût total
  const totalInterets = monthlyPayment * totalMonths - principal;
  const totalCost = principal + totalInterets;

  // Affichage simplifié en espagnol
  let html = `
    <h2>Resultados</h2>
    <p><strong>Cuota mensual:</strong> ${monthlyPayment.toFixed(2)} ${symbol}</p>
    <p><strong>Intereses totales:</strong> ${totalInterets.toFixed(2)} ${symbol}</p>
    <p><strong>Costo total del crédito:</strong> ${totalCost.toFixed(2)} ${symbol}</p>
  `;

  document.getElementById("results").innerHTML = html;
});
