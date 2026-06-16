const API_KEY = "6d64bc45c2e865141de12605";

const form = document.getElementById("converterForm");
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");
const swapBtn = document.getElementById("swapBtn");

/* Intercambiar monedas */

swapBtn.addEventListener("click", () => {

    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = temp;

});

/* Conversión */

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const amountValue = Number(amount.value);
    const fromValue = fromCurrency.value;
    const toValue = toCurrency.value;

    /* Validaciones */

    if (amount.value === "") {
        showMessage("Ingresa una cantidad.", true);
        return;
    }

    if (amountValue <= 0) {
        showMessage("La cantidad debe ser mayor que 0.", true);
        return;
    }

    if (fromValue === "") {
        showMessage("Selecciona una moneda de origen.", true);
        return;
    }

    if (toValue === "") {
        showMessage("Selecciona una moneda de destino.", true);
        return;
    }

    try {

        result.innerHTML = "Consultando tasa de cambio...";
        result.style.color = "#2563eb";
        result.style.borderLeft = "5px solid #2563eb";

        const response = await fetch(
            `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromValue}`
        );

        const data = await response.json();

        if (data.result !== "success") {

            showMessage(
                "No fue posible obtener las tasas de cambio.",
                true
            );

            return;
        }

        const rate = data.conversion_rates[toValue];

        const convertedAmount = amountValue * rate;

        result.innerHTML = `
            ${amountValue} ${fromValue}
            =
            <strong>${convertedAmount.toFixed(2)} ${toValue}</strong>
        `;

        result.style.borderLeft = "5px solid #16a34a";
        result.style.color = "#16a34a";

        result.classList.remove("result-animation");

        void result.offsetWidth;

        result.classList.add("result-animation");

    }
    catch (error) {

        console.error(error);

        showMessage(
            "Error de conexión con la API.",
            true
        );

    }

});

/* Función para mensajes */

function showMessage(message, isError) {

    result.textContent = message;

    if (isError) {

        result.style.borderLeft = "5px solid #dc2626";
        result.style.color = "#dc2626";

    }
    else {

        result.style.borderLeft = "5px solid #16a34a";
        result.style.color = "#16a34a";

    }

}