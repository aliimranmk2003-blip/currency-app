const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const result = document.getElementById("result");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");
const swapBtn = document.getElementById("swapBtn");

// Load currencies and populate dropdowns
// Load currencies and populate dropdowns
fetch("https://api.exchangerate.host/symbols")
  .then(res => res.json())
  .then(data => {
    const symbols = data.symbols;
    for (let key in symbols) {
      fromCurrency.add(new Option(key, key));
      toCurrency.add(new Option(key, key));
    }

    // ✅ Set default currencies
    fromCurrency.value = "USD";
    toCurrency.value = "INR";

    // ✅ Update flags
    updateFlags();

    // ✅ Set default amount and calculate conversion
    amountInput.value = 1;        // default amount
    convertCurrency();            // calculate conversion immediately
  });  });

// Update flags based on selected currency
function updateFlags() {
fromFlag.src = `https://flagcdn.com/48x36/${fromCurrency.value.slice(0,2).toLowerCase()}.png`;
toFlag.src = `https://flagcdn.com/48x36/${toCurrency.value.slice(0,2).toLowerCase()}.png`;fromCurrency.value = "USD"; // default From currency
toCurrency.value = "INR";   // default To currency
updateFlags();              // show flags immediately
convertCurrency();          // show conversion immediately}

// Convert currency
function convertCurrency() {
  const amount = amountInput.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!amount || isNaN(amount)) {
    result.innerText = "Enter a valid number";
    return;
  }

  fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`)
    .then(res => res.json())
    .then(data => {
      result.innerText = `${amount} ${from} = ${data.result.toFixed(2)} ${to}`;
    })
    .catch(() => {
      result.innerText = "Error fetching conversion";
    });
}

// Event listeners
amountInput.addEventListener("input", convertCurrency);
fromCurrency.addEventListener("change", () => { updateFlags(); convertCurrency(); });
toCurrency.addEventListener("change", () => { updateFlags(); convertCurrency(); });

// Swap button functionality
swapBtn.addEventListener("click", () => {
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
  updateFlags();
  convertCurrency();
});