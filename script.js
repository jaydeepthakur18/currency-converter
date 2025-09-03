document.getElementById("convertBtn").addEventListener("click", async function () {
    const amount = document.getElementById("amount").value;
    const fromCurrency = document.getElementById("fromCurrency").value;
    const toCurrency = document.getElementById("toCurrency").value;

    if (amount === "" || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
        const data = await response.json();

        if (!data.rates[toCurrency]) {
            document.getElementById("conversionResult").innerText = "Currency not supported!";
            return;
        }

        const rate = data.rates[toCurrency];
        const result = (amount * rate).toFixed(2);

        document.getElementById("conversionResult").innerText =
            `${amount} ${fromCurrency} = ${result} ${toCurrency}`;

        // 🎈 Create multiple balloons
        for (let i = 0; i < 50; i++) {
            setTimeout(createBalloon, i * 200); // small delay for each balloon
        }
    } catch (error) {
        document.getElementById("conversionResult").innerText = "Error fetching data!";
    }
});

// Function to create random balloons
function createBalloon() {
    const container = document.querySelector(".container");
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    // Random balloon emoji colors
    const emojis = ["🎈", "🎉", "🎊" ];
    balloon.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    // Random horizontal position
    balloon.style.left = Math.random() * 80 + "%";

    container.appendChild(balloon);

    // Remove balloon after animation
    setTimeout(() => {
        balloon.remove();
    }, 4000);
}
