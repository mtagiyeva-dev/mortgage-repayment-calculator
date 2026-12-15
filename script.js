const form = document.getElementById("mortgageForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const amount = Number(document.getElementById("amount").value);
    const term = Number(document.getElementById("term").value);
    const rate = Number(document.getElementById("rate").value);

    const type = document.querySelector('input[name="type"]:checked');

    if (!amount || !term || rate < 0 || !type) {
        alert("Zəhmət olmasa bütün xanaları düzgün doldurun!");
        return;
    }

    const months = term * 12;
    const monthlyRate = rate / 100 / 12;

    let monthly;
    let total;

    if (type.value === "repayment") {
        monthly = monthlyRate === 0
            ? amount / months
            : amount * monthlyRate /
              (1 - Math.pow(1 + monthlyRate, -months));

        total = monthly * months;
    } else {
        monthly = amount * monthlyRate;
        total = monthly * months + amount;
    }

    document.getElementById("monthlyPayment").textContent =
        "£" + monthly.toFixed(2);

    document.getElementById("totalPayment").textContent =
        "£" + total.toFixed(2);

    document.getElementById("emptyResult").style.display = "none";
    document.getElementById("completedResult").style.display = "block";
});

document.getElementById("clear").addEventListener("click", function () {
    form.reset();
    document.getElementById("emptyResult").style.display = "block";
    document.getElementById("completedResult").style.display = "none";
});