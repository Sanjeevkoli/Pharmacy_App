const apiUrl = "/api/medicines";

async function loadMedicines() {

    const response = await fetch(apiUrl);

    const medicines = await response.json();

    const tbody =
        document.querySelector("#medicineTable tbody");

    tbody.innerHTML = "";

    const searchText =
        document.getElementById("search")
            .value
            .toLowerCase();

    medicines
        .filter(m =>
            m.fullName.toLowerCase()
                .includes(searchText))
        .forEach(medicine => {

            const row = document.createElement("tr");

            const expiryDate =
                new Date(medicine.expiryDate);

            const today = new Date();

            const diffDays =
                Math.ceil(
                    (expiryDate - today)
                    / (1000 * 60 * 60 * 24)
                );

            if (diffDays < 30) {
                row.classList.add("expiry-warning");
            }

            if (medicine.quantity < 10) {
                row.classList.add("low-stock");
            }

            row.innerHTML = `
                <td>${medicine.fullName}</td>
                <td>${medicine.expiryDate.split('T')[0]}</td>
                <td>${medicine.quantity}</td>
                <td>${medicine.price.toFixed(2)}</td>
                <td>${medicine.brand}</td>
            `;

            tbody.appendChild(row);
        });
}

document
    .getElementById("medicineForm")
    .addEventListener("submit", async function (e) {

        e.preventDefault();

        const medicine = {

            fullName:
                document.getElementById("fullName").value,

            notes:
                document.getElementById("notes").value,

            expiryDate:
                document.getElementById("expiryDate").value,

            quantity:
                parseInt(
                    document.getElementById("quantity").value
                ),

            price:
                parseFloat(
                    document.getElementById("price").value
                ),

            brand:
                document.getElementById("brand").value
        };

        await fetch(apiUrl, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(medicine)
        });

        document.getElementById("medicineForm").reset();

        loadMedicines();
    });

document
    .getElementById("search")
    .addEventListener("input", loadMedicines);

loadMedicines();