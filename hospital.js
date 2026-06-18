console.log("hospital management system")
let patientName = prompt("Enter Patient Name:");

if (!patientName) {
    console.log("Patient name not entered");
} else {

    let age = prompt("Enter Age:");
    let gender = prompt("Enter Gender (Male/Female):");
    let bloodGroup = prompt("Enter Blood Group:");
    let disease = prompt("Enter Disease:");
    let contact = prompt("Enter Contact Number:");

    console.log("===== PATIENT DETAILS =====");
    console.log("Name:", patientName);
    console.log("Age:", age);
    console.log("Gender:", gender);
    console.log("Blood Group:", bloodGroup);
    console.log("Disease:", disease);
    console.log("Contact:", contact);
}
let patientId = Math.floor(Math.random() * 10000);
console.log("Patient ID:", patientId);
let doctor = prompt("Enter Doctor Name:");
let roomNo = prompt("Enter Room Number:");
let admissionDate = prompt("Enter Admission Date:");
let emergencyContact = prompt("Enter Emergency Contact Number:"); let consultationFee = Number(prompt("Enter Consultation Fee:"));
let medicineCost = Number(prompt("Enter Medicine Cost:"));

let totalBill = consultationFee + medicineCost;
console.log("Total Bill:", totalBill); let patients = [];

patients.push({
    name: patientName,
    age: age,
    disease: disease
});

console.log(patients);
let appointmentDate = prompt("Enter Appointment Date:");
let appointmentTime = prompt("Enter Appointment Time:");
let discharge = prompt("Discharged? (Yes/No)");