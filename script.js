function calculateTotal() {
    const city = document.getElementById("city").value.trim();
    const people = parseInt(document.getElementById("people").value);
    const cost = parseFloat(document.getElementById("cost").value);

    if (!city) {
        showResult("Please enter a city name.");
        return;
    }
    if (isNaN(people) || people <= 0) {
        showResult("Please enter a valid number of people.");
        return;
    }
    if (isNaN(cost) || cost <= 0) {
        showResult("Please enter a valid cost per person.");
        return;
    }

    const total = people * cost;

    showResult(`
        <h3>Trip Details</h3>
        City: ${city} <br>
        People: ${people} <br>
        Cost per person: ₹${cost.toLocaleString()} <br>
        <b>Total cost: ₹${total.toLocaleString()}</b>
    `);
}

function showResult(message) {
    document.getElementById("result").innerHTML = message;
}