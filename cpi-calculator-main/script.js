function generateInputs() {

  const count = document.getElementById("semesterCount").value;

  const spiInputs = document.getElementById("spiInputs");

  spiInputs.innerHTML = "";

  for (let i = 1; i <= count; i++) {

    spiInputs.innerHTML += `
    
      <input 
        type="number" 
        step="0.01"
        placeholder="Enter Semester ${i} SPI"
        class="spi"
      >
    `;
  }
}

function calculateCPI() {

  const spis = document.querySelectorAll(".spi");

  let total = 0;

  let count = 0;

  spis.forEach((input) => {

    let value = parseFloat(input.value);
    if (value < 0 || value > 10) {
  alert("Please enter SPI between 0 and 10");
  return;
}
    if (!isNaN(value)) {
      total += value;
      count++;
    }
  });
 
  let cpi = 0;

  if (count > 0) {
    cpi = total / count;
  }

  document.getElementById("result").innerText =
    `CPI: ${cpi.toFixed(2)}`;
}
function calculateRequiredSPI() {

  const target = parseFloat(document.getElementById("targetCPI").value);

  const spis = document.querySelectorAll(".spi");

  let total = 0;
  let completed = 0;

  spis.forEach(input => {
    let value = parseFloat(input.value);

    if (!isNaN(value)) {
      total += value;
      completed++;
    }
  });

  const totalSem = 8;

  if (completed === 0) {
    document.getElementById("requiredResult").innerText =
      "Enter at least one SPI first.";
    return;
  }

  const remaining = totalSem - completed;

  if (remaining <= 0) {
    document.getElementById("requiredResult").innerText =
      "All semesters completed!";
    return;
  }

  const requiredSPI = ((target * totalSem) - total) / remaining;

  if (requiredSPI > 10) {
  document.getElementById("requiredResult").innerText =
    "❌ Target CPI is not achievable with the remaining semesters.";
  return;
}

if (requiredSPI < 0) {
  document.getElementById("requiredResult").innerText =
    "✅ Target CPI already achieved.";
  return;
}

  document.getElementById("requiredResult").innerText =
    `You need average SPI of ${requiredSPI.toFixed(2)} in remaining semesters.`;
}
