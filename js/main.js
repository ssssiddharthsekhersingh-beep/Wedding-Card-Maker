// ================================
// Wedding Card Maker
// ================================

// --------------------
// Template Selection
// --------------------

const templateButtons = document.querySelectorAll(".template-card");

templateButtons.forEach(button => {
    button.addEventListener("click", () => {

        templateButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

    });
});

// --------------------
// Form Elements
// --------------------

const brideInput = document.getElementById("bride");
const groomInput = document.getElementById("groom");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const venueInput = document.getElementById("venue");
const messageInput = document.getElementById("message");

// --------------------
// Preview Elements
// --------------------

const previewBride = document.getElementById("previewBride");
const previewGroom = document.getElementById("previewGroom");
const previewDate = document.getElementById("previewDate");
const previewTime = document.getElementById("previewTime");
const previewVenue = document.getElementById("previewVenue");
const previewMessage = document.getElementById("previewMessage");

// --------------------
// Update Preview
// --------------------

function updatePreview() {

    previewBride.textContent =
        brideInput.value || "Bride";

    previewGroom.textContent =
        groomInput.value || "Groom";

    previewDate.textContent =
        dateInput.value || "Wedding Date";

    previewTime.textContent =
        timeInput.value || "Wedding Time";

    previewVenue.textContent =
        venueInput.value || "Wedding Venue";

    previewMessage.textContent =
        messageInput.value ||
        "Request the pleasure of your gracious presence at our wedding ceremony.";
}

// --------------------
// Live Preview
// --------------------

brideInput.addEventListener("input", updatePreview);
groomInput.addEventListener("input", updatePreview);
dateInput.addEventListener("input", updatePreview);
timeInput.addEventListener("input", updatePreview);
venueInput.addEventListener("input", updatePreview);
messageInput.addEventListener("input", updatePreview);

// Initial Preview
updatePreview();