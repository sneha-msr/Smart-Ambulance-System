const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.static("public"));

// Sample hospital data (prototype)
const hospitals = [
    { name: "Rural Health Center", location: "Perur, Coimbatore", available: true },
    { name: "District Hospital", location: "RS Puram, Coimbatore", available: false },
    { name: "City Medical Center", location: "Gandhipuram, Coimbatore", available: true }
];

// Sample road condition logic
function getRoadCondition() {
    const conditions = ["Good", "Damaged", "Flooded"];
    return conditions[Math.floor(Math.random() * conditions.length)];
}

app.get("/best-hospital", (req, res) => {
    const availableHospitals = hospitals.filter(h => h.available);

    const selectedHospital = availableHospitals[0]; // simple logic
    const roadCondition = getRoadCondition();

    res.json({
        hospital: selectedHospital,
        roadCondition: roadCondition
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});