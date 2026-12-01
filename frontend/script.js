
// 1. ADD YOUR N8N PRODUCTION WEBHOOK URL
const N8N_WEBHOOK_URL = "http://localhost:5678/webhook/smartclinic-booking";

// Set minimum appointment date to today
const dateInput = document.getElementById("date");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;


// 2. SELECT DOCTOR FROM DOCTOR CARD
document.querySelectorAll(".doctor-btn").forEach(button => {

    button.addEventListener("click", () => {

        const doctorName = button.dataset.doctor;

        document.getElementById("doctor").value = doctorName;

    });

});


// 3. HANDLE APPOINTMENT FORM
const appointmentForm = document.getElementById("appointmentForm");

const submitBtn = document.getElementById("submitBtn");

const formMessage = document.getElementById("formMessage");


appointmentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Check date
    if (dateInput.value < localToday) {
        showMessage("Please select a valid future date.", "error");
        return;
    }

    // Collect form information
    const appointmentData = {

        patient_name: document.getElementById("patientName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        doctor: document.getElementById("doctor").value,

        appointment_date: document.getElementById("date").value,

        appointment_time: document.getElementById("time").value,

        reason: document.getElementById("reason").value.trim()

    };


    // Disable button while submitting
    submitBtn.disabled = true;

    submitBtn.textContent = "Submitting...";

    showMessage("Sending your appointment request...", "info");


    try {

        const response = await fetch(N8N_WEBHOOK_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(appointmentData)

        });


        if (!response.ok) {
            throw new Error("Unable to submit appointment.");
        }


        // Success
        showMessage(
            "Your appointment request has been submitted successfully! Please wait for confirmation.",
            "success"
        );

        appointmentForm.reset();


    } catch (error) {

        console.error("Booking error:", error);

        showMessage(
            "Unable to connect to the booking system. Please try again.",
            "error"
        );

    } finally {

        submitBtn.disabled = false;

        submitBtn.textContent = "Confirm Appointment →";

    }

});


// 4. DISPLAY STATUS MESSAGE
function showMessage(message, type) {

    formMessage.textContent = message;

    if (type === "success") {
        formMessage.style.color = "#16834a";
    } else if (type === "error") {
        formMessage.style.color = "#dc3545";
    } else {
        formMessage.style.color = "#0879d9";
    }

}
