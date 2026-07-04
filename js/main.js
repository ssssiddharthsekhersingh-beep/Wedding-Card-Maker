// ===========================================
// INDIAN WEDDING CARD MAKER
// ===========================================

// ---------- TEMPLATE ELEMENTS ----------

const templateButtons = document.querySelectorAll(".template-card");
const invitationCard = document.getElementById("invitationCard");

// ---------- FORM ELEMENTS ----------

const brideInput = document.getElementById("bride");
const groomInput = document.getElementById("groom");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const venueInput = document.getElementById("venue");
const messageInput = document.getElementById("message");

// ---------- PREVIEW ELEMENTS ----------

const previewBride = document.getElementById("previewBride");
const previewGroom = document.getElementById("previewGroom");
const previewDate = document.getElementById("previewDate");
const previewTime = document.getElementById("previewTime");
const previewVenue = document.getElementById("previewVenue");
const previewMessage = document.getElementById("previewMessage");

// ---------- UPDATE PREVIEW ----------

function updatePreview() {

    previewBride.textContent = brideInput.value || "Bride";
    previewGroom.textContent = groomInput.value || "Groom";

    previewDate.textContent = dateInput.value || "Wedding Date";
    previewTime.textContent = timeInput.value || "Wedding Time";

    previewVenue.textContent = venueInput.value || "Wedding Venue";

    previewMessage.textContent =
        messageInput.value ||
        "Request the pleasure of your gracious presence at our wedding ceremony.";

}

// ---------- LIVE INPUT ----------

brideInput.addEventListener("input", updatePreview);
groomInput.addEventListener("input", updatePreview);
dateInput.addEventListener("input", updatePreview);
timeInput.addEventListener("input", updatePreview);
venueInput.addEventListener("input", updatePreview);
messageInput.addEventListener("input", updatePreview);

// ---------- TEMPLATE SWITCH ----------

templateButtons.forEach(button => {

    button.addEventListener("click", () => {

        templateButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        invitationCard.className = "invitation-card";

        invitationCard.classList.add(button.dataset.template);

    });

});

// ---------- DOWNLOAD BUTTON ----------

const downloadBtn = document.getElementById("downloadBtn");

if (downloadBtn) {

    downloadBtn.addEventListener("click", function () {

        alert("Download feature coming soon!");

    });

}

// ---------- INITIAL LOAD ----------

updatePreview();