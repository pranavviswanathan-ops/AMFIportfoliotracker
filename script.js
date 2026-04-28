const NAV_URL = "https://portal.amfiindia.com/spages/NAVAll.txt";

let funds = [];

async function fetchNAVData() {
  try {
    const response = await fetch(NAV_URL);
    const text = await response.text();

    const lines = text.split("\n");

    funds = [];

    lines.forEach(line => {
      const parts = line.split(";");

      if (parts.length > 4 && !isNaN(parts[4])) {
        funds.push({
          schemeName: parts[3],
          nav: parseFloat(parts[4])
        });
      }
    });

    populateDropdown();

  } catch (error) {
    console.error("Error fetching NAV data:", error);
  }
}

function populateDropdown() {
  const select = document.getElementById("fundSelect");
  select.innerHTML = "";

  funds.forEach((fund, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${fund.schemeName} (₹${fund.nav})`;
    select.appendChild(option);
  });
}

function calculateValue() {
  const index = document.getElementById("fundSelect").value;
  const units = parseFloat(document.getElementById("units").value);

  if (isNaN(units) || units <= 0) {
    alert("Please enter valid units");
    return;
  }

  const fund = funds[index];
  const value = fund.nav * units;

  document.getElementById("result").innerText =
    `Portfolio Value: ₹${value.toFixed(2)}`;
}

fetchNAVData();
