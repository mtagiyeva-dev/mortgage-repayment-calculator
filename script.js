// Get HTML Elements
const form = document.getElementById("mortgageForm");

const amount = document.getElementById("amount");
const years = document.getElementById("years");
const rate = document.getElementById("rate");

const emptyResult = document.getElementById("emptyResult");
const calculatedResult = document.getElementById("calculatedResult");

const monthlyResult = document.getElementById("monthlyResult");
const totalResult = document.getElementById("totalResult");


// Show Error Messages
function showError(input, message) {

    const error = document.getElementById(input.id + "Error");

    error.textContent = message;

    input.parentElement.classList.add("invalid");
}


// Clear Error Messages
function clearErrors() {

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    document.querySelectorAll(".input-box").forEach(box => {
        box.classList.remove("invalid");
    });
}


// Format Money
function formatMoney(value) {

    return new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(value);

}


// Form Submit Event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    clearErrors();

    // Get Input Values
    const mortgageAmount = Number(amount.value);
    const mortgageYears = Number(years.value);
    const interestRate = Number(rate.value);

    const selectedType = document.querySelector(
        'input[name="mortgageType"]:checked'
    );

    let isValid = true;


    // Validate Mortgage Amount
    if (
        amount.value.trim() === "" ||
        !Number.isFinite(mortgageAmount) ||
        mortgageAmount <= 0
    ) {

        showError(amount, "Enter a valid mortgage amount");

        isValid = false;
    }


    // Validate Mortgage Term
    if (
        years.value.trim() === "" ||
        !Number.isInteger(mortgageYears) ||
        mortgageYears <= 0
    ) {

        showError(years, "Enter a valid mortgage term");

        isValid = false;
    }


    // Validate Interest Rate
    if (
        rate.value.trim() === "" ||
        !Number.isFinite(interestRate) ||
        interestRate < 0
    ) {

        showError(rate, "Enter a valid interest rate");

        isValid = false;
    }


    // Validate Mortgage Type
    const typeError = document.getElementById("typeError");

    if (!selectedType) {

        typeError.textContent = "Select a mortgage type";

        isValid = false;
    }


    // Stop Calculation If Form Is Invalid
    if (!isValid) {

        calculatedResult.hidden = true;
        emptyResult.hidden = false;

        const firstInvalid = form.querySelector(".invalid input");

        if (firstInvalid) {
            firstInvalid.focus();
        } else if (!selectedType) {
            document.querySelector('input[name="mortgageType"]').focus();
        }

        return;
    }


    // Calculate Monthly Interest Rate
    const monthlyRate = interestRate / 100 / 12;

    // Calculate Number Of Payments
    const numberOfPayments = mortgageYears * 12;

    let monthlyPayment;


    // Repayment Calculation
    if (selectedType.value === "repayment") {

        if (monthlyRate === 0) {

            monthlyPayment = mortgageAmount / numberOfPayments;

        } else {

            monthlyPayment =
                mortgageAmount *
                monthlyRate /
                (1 - Math.pow(
                    1 + monthlyRate,
                    -numberOfPayments
                ));

        }

    }


    // Interest Only Calculation
    else {

        monthlyPayment = mortgageAmount * monthlyRate;

    }


    // Calculate Total Repayment
    let totalPayment = monthlyPayment * numberOfPayments;

    if (selectedType.value === "interest") {

        totalPayment += mortgageAmount;

    }


    // Display Results
    monthlyResult.textContent = formatMoney(monthlyPayment);

    totalResult.textContent = formatMoney(totalPayment);


    // Show Calculated Results
    emptyResult.hidden = true;

    calculatedResult.hidden = false;

});


// Clear All Button
document.getElementById("clearBtn").addEventListener("click", function() {

    form.reset();

    clearErrors();

    emptyResult.hidden = false;

    calculatedResult.hidden = true;

});