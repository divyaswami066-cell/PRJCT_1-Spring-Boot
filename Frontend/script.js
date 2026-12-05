
const API_URL = "http://localhost:8080/api/rental-vehicles";

// GET ALL
async function getAllVehicles() {
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to get vehicles");

        const data = await res.json();
        displayVehicles(data);
        showMessage("All vehicles loaded!");
    } catch (err) {
        showMessage(err.message);
    }
}

// DISPLAY TABLE
function displayVehicles(data) {
    const table = document.getElementById("vehicleTable");
    table.innerHTML = "";

    data.forEach(v => {
        table.innerHTML += `
            <tr>
                <td>${v.vehicleId}</td>
                <td>${v.vehicleName}</td>
                <td>${v.brand}</td>
                <td>${v.fuelType}</td>
                <td>${v.registrationNumber}</td>
                <td>${v.rentPerDay}</td>
                <td>${v.vehicleCategory}</td>
                <td>${v.availabilityStatus ? "Yes" : "No"}</td>
            </tr>
        `;
    });
}

// GET BY ID
async function getVehicleById() {
    const id = document.getElementById("vehicleId").value;

    if (!id) {
        showMessage("Enter Vehicle ID");
        return;
    }

    try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("Vehicle not found");

        const v = await res.json();

        document.getElementById("vehicleName").value = v.vehicleName;
        document.getElementById("brand").value = v.brand;
        document.getElementById("fuelType").value = v.fuelType;
        document.getElementById("registrationNumber").value = v.registrationNumber;
        document.getElementById("rentPerDay").value = v.rentPerDay;
        document.getElementById("vehicleCategory").value = v.vehicleCategory;
        document.getElementById("availabilityStatus").checked = v.availabilityStatus;

        showMessage("Vehicle found!");
    } catch (err) {
        showMessage(err.message);
    }
}

// POST
async function addVehicle() {
    const vehicle = getFormData();

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(vehicle)
        });

        if (!res.ok) throw new Error("Failed to add vehicle");

        showMessage("Vehicle added successfully!");
        clearForm();
        getAllVehicles();
    } catch (err) {
        showMessage(err.message);
    }
}

// PUT
async function updateVehicle() {
    const id = document.getElementById("vehicleId").value;

    if (!id) {
        showMessage("Enter Vehicle ID");
        return;
    }

    const vehicle = getFormData();

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(vehicle)
        });

        if (!res.ok) throw new Error("Failed to update vehicle");

        showMessage("Vehicle updated successfully!");
        clearForm();
        getAllVehicles();
    } catch (err) {
        showMessage(err.message);
    }
}

// DELETE
async function deleteVehicle() {
    const id = document.getElementById("vehicleId").value;

    if (!id) {
        showMessage("Enter Vehicle ID");
        return;
    }

    if (!confirm("Are you sure you want to delete this vehicle?")) return;

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!res.ok) throw new Error("Failed to delete vehicle");

        showMessage("Vehicle deleted successfully!");
        clearForm();
        getAllVehicles();
    } catch (err) {
        showMessage(err.message);
    }
}

// FORM DATA
function getFormData() {
    return {
        vehicleName: document.getElementById("vehicleName").value,
        brand: document.getElementById("brand").value,
        fuelType: document.getElementById("fuelType").value,
        registrationNumber: document.getElementById("registrationNumber").value,
        rentPerDay: Number(document.getElementById("rentPerDay").value),
        vehicleCategory: document.getElementById("vehicleCategory").value,
        availabilityStatus: document.getElementById("availabilityStatus").checked
    };
}

// CLEAR
function clearForm() {
    document.getElementById("vehicleId").value = "";
    document.getElementById("vehicleName").value = "";
    document.getElementById("brand").value = "";
    document.getElementById("fuelType").value = "";
    document.getElementById("registrationNumber").value = "";
    document.getElementById("rentPerDay").value = "";
    document.getElementById("vehicleCategory").value = "";
    document.getElementById("availabilityStatus").checked = false;
}

// MESSAGE
function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}

// LOAD ON START
window.onload = getAllVehicles;
