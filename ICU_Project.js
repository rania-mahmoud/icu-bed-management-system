function add_new_patient() {
    let patientName = document.getElementById("patientName").value;
    let patientAge = document.getElementById("patientAge").value;
    let assignedBed = document.getElementById("assignedBed").value;
    let criticalLevel = document.getElementById("criticalLevel").value;
    let admissionDate = document.getElementById("admissionDate").value;
    let doctorInCharge = document.getElementById("doctorInCharge").value;
    let medicalNotes = document.getElementById("medicalNotes").value;

    if (patientName == "" || assignedBed == "") {
        alert("Please fill in the patient name and select a bed!");
        return;
    }

    let availableCount = document.getElementById("availableCount");
    let occupiedCount = document.getElementById("occupiedCount");
    let available_Now = Number(availableCount.innerHTML);
    let occupied_Now = Number(occupiedCount.innerHTML);

    if (available_Now > 0) {

        let patientTableBody = document.getElementById("patientTableBody");
        let rows = patientTableBody.getElementsByTagName("tr");
        let found = false;

        for (let i = 0; i < rows.length; i++) {
            let bedInTable = rows[i].getElementsByTagName("td")[0].innerText;

            if (bedInTable === assignedBed) {
                rows[i].getElementsByTagName("td")[1].innerHTML = '<span class="status status-occupied">Occupied</span>';
                rows[i].getElementsByTagName("td")[2].innerHTML = patientName;
                rows[i].getElementsByTagName("td")[3].innerHTML = patientAge;
                rows[i].getElementsByTagName("td")[4].innerHTML = criticalLevel;
                rows[i].getElementsByTagName("td")[5].innerHTML = admissionDate;
                rows[i].getElementsByTagName("td")[6].innerHTML = doctorInCharge;
                rows[i].getElementsByTagName("td")[7].innerHTML = medicalNotes;
                
                found = true;
                availableCount.innerHTML = available_Now - 1;
                occupiedCount.innerHTML = occupied_Now + 1;
                break;
            }
        }

        if (!found) {
            alert("This bed is not in the table or already occupied!");
        } else {
            document.getElementById('admissionForm').reset();
            alert("Bed " + assignedBed + " has been updated with patient: " + patientName);
        }

    } else {
        alert("No available beds!");
    }

}

function removePatient(button) {
    let row = button.parentNode.parentNode;
    let statusCell = row.getElementsByTagName("td")[1];
    
    if (statusCell.innerText.includes("Available")) {
        alert("Bed is already empty!");
        return;
    }

    statusCell.innerHTML = '<span class="status status-available">Available</span>';
    
    for (let i = 2; i <= 7; i++) {
        row.getElementsByTagName("td")[i].innerHTML = "-";
    }

    let availableCount = document.getElementById("availableCount");
    let occupiedCount = document.getElementById("occupiedCount");
    
    availableCount.innerHTML = Number(availableCount.innerHTML) + 1;
    occupiedCount.innerHTML = Number(occupiedCount.innerHTML) - 1;

    alert("Patient discharged and bed is now available.");
}