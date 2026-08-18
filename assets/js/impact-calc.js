/**
 * E-Waste Collection & Recycling Service — Environmental Impact Calculator
 * Brand: EcoTech Solutions
 */

document.addEventListener('DOMContentLoaded', () => {
  initImpactCalculator();
});

function initImpactCalculator() {
  const calcContainer = document.querySelector('.calculator-box');
  if (!calcContainer) return;

  const phoneSlider = document.getElementById('calcPhones');
  const laptopSlider = document.getElementById('calcLaptops');
  const applianceSlider = document.getElementById('calcAppliances');

  const phoneValLabel = document.getElementById('calcPhonesVal');
  const laptopValLabel = document.getElementById('calcLaptopsVal');
  const applianceValLabel = document.getElementById('calcAppliancesVal');

  const resCO2 = document.getElementById('resCO2');
  const resWater = document.getElementById('resWater');
  const resGold = document.getElementById('resGold');
  const resTrees = document.getElementById('resTrees');

  function calculate() {
    const phones = parseInt(phoneSlider ? phoneSlider.value : 0, 10) || 0;
    const laptops = parseInt(laptopSlider ? laptopSlider.value : 0, 10) || 0;
    const appliances = parseInt(applianceSlider ? applianceSlider.value : 0, 10) || 0;

    if (phoneValLabel) phoneValLabel.textContent = phones;
    if (laptopValLabel) laptopValLabel.textContent = laptops;
    if (applianceValLabel) applianceValLabel.textContent = appliances;

    // Environmental coefficients
    // Phone: ~12kg CO2, 850L water, 0.034g gold, 0.5 tree eq
    // Laptop: ~45kg CO2, 2800L water, 0.22g gold, 1.8 tree eq
    // Appliance: ~110kg CO2, 6200L water, 0.15g gold, 4.2 tree eq
    const totalCO2 = (phones * 12) + (laptops * 45) + (appliances * 110);
    const totalWater = (phones * 850) + (laptops * 2800) + (appliances * 6200);
    const totalGold = ((phones * 0.034) + (laptops * 0.22) + (appliances * 0.15)).toFixed(2);
    const totalTrees = Math.round((phones * 0.5) + (laptops * 1.8) + (appliances * 4.2));

    if (resCO2) resCO2.textContent = `${totalCO2.toLocaleString()} kg`;
    if (resWater) resWater.textContent = `${totalWater.toLocaleString()} L`;
    if (resGold) resGold.textContent = `${totalGold} g`;
    if (resTrees) resTrees.textContent = `${totalTrees.toLocaleString()} trees`;
  }

  [phoneSlider, laptopSlider, applianceSlider].forEach(slider => {
    if (slider) {
      slider.addEventListener('input', calculate);
    }
  });

  calculate();
}
