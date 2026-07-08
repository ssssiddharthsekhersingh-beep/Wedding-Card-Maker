// ===========================================
// INDIAN WEDDING INVITATION STUDIO v2.4
// MAIN.JS
// ===========================================

// ---------- TEMPLATE ELEMENTS ----------

const templateButtons =
document.querySelectorAll(".template-card");

const invitationCard =
document.getElementById("invitationCard");

// ---------- FORM ELEMENTS ----------

const brideInput =
document.getElementById("bride");

const groomInput =
document.getElementById("groom");

const dateInput =
document.getElementById("date");

const timeInput =
document.getElementById("time");

const venueInput =
document.getElementById("venue");

const messageInput =
document.getElementById("message");

// ---------- PHOTO INPUTS ----------

const bridePhotoInput =
document.getElementById("bridePhoto");

const groomPhotoInput =
document.getElementById("groomPhoto");

// ---------- PREVIEW ELEMENTS ----------

const previewBride =
document.getElementById("previewBride");

const previewGroom =
document.getElementById("previewGroom");

const previewDate =
document.getElementById("previewDate");

const previewTime =
document.getElementById("previewTime");

const previewVenue =
document.getElementById("previewVenue");

const previewMessage =
document.getElementById("previewMessage");

const previewBridePhoto =
document.getElementById("previewBridePhoto");

const previewGroomPhoto =
document.getElementById("previewGroomPhoto");

// ===========================================
// UPDATE PREVIEW
// ===========================================

function updatePreview() {

    if(previewBride){

        previewBride.textContent =
        brideInput.value || "Bride";

    }

    if(previewGroom){

        previewGroom.textContent =
        groomInput.value || "Groom";

    }

    if(previewDate){

        previewDate.textContent =
        dateInput.value || "Wedding Date";

    }

    if(previewTime){

        previewTime.textContent =
        timeInput.value || "Wedding Time";

    }

    if(previewVenue){

        previewVenue.textContent =
        venueInput.value || "Wedding Venue";

    }

    if(previewMessage){

        previewMessage.textContent =
        messageInput.value ||
        "Request the pleasure of your gracious presence at our wedding ceremony.";

    }

    saveData();

}

// ===========================================
// LIVE INPUT
// ===========================================

brideInput?.addEventListener(
    "input",
    updatePreview
);

groomInput?.addEventListener(
    "input",
    updatePreview
);

dateInput?.addEventListener(
    "input",
    updatePreview
);

timeInput?.addEventListener(
    "input",
    updatePreview
);

venueInput?.addEventListener(
    "input",
    updatePreview
);

messageInput?.addEventListener(
    "input",
    updatePreview
);// ===========================================
// PHOTO UPLOAD
// ===========================================

function previewPhoto(input, imageElement) {

    if (!input || !imageElement) return;

    const file = input.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        imageElement.src = e.target.result;

        localStorage.setItem(
            imageElement.id,
            e.target.result
        );

    };

    reader.readAsDataURL(file);

}

bridePhotoInput?.addEventListener("change", () => {

    previewPhoto(
        bridePhotoInput,
        previewBridePhoto
    );

});

groomPhotoInput?.addEventListener("change", () => {

    previewPhoto(
        groomPhotoInput,
        previewGroomPhoto
    );

});

// ===========================================
// TEMPLATE SWITCHER
// ===========================================

templateButtons.forEach(button => {

    button.addEventListener("click", () => {

        templateButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        invitationCard.className =
            "invitation-card";

        invitationCard.classList.add(
            button.dataset.template
        );

        localStorage.setItem(
            "selectedTemplate",
            button.dataset.template
        );

    });

});

// ===========================================
// FONT SELECTOR
// ===========================================

const fontSelector =
document.getElementById("fontSelector");

fontSelector?.addEventListener("change", () => {

    invitationCard.classList.remove(

        "cinzel",
        "greatvibes",
        "playfair",
        "poppins"

    );

    invitationCard.classList.add(

        fontSelector.value

    );

    localStorage.setItem(

        "font",

        fontSelector.value

    );

});

// ===========================================
// BORDER STYLE
// ===========================================

const borderStyle =
document.getElementById("borderStyle");

borderStyle?.addEventListener("change", () => {

    invitationCard.classList.remove(

        "classic",
        "double",
        "dashed",
        "gold"

    );

    invitationCard.classList.add(

        borderStyle.value

    );

    localStorage.setItem(

        "border",

        borderStyle.value

    );

});// ===========================================
// THEME COLOR PICKER
// ===========================================

const themeColor =
document.getElementById("themeColor");

themeColor?.addEventListener("input", () => {

    invitationCard.style.borderColor =
    themeColor.value;

    invitationCard.style.color =
    themeColor.value;

    const heading =
    invitationCard.querySelector("h1");

    const title =
    invitationCard.querySelector("h4");

    if(heading){

        heading.style.color =
        themeColor.value;

    }

    if(title){

        title.style.color =
        themeColor.value;

    }

    if(previewBridePhoto){

        previewBridePhoto.style.borderColor =
        themeColor.value;

    }

    if(previewGroomPhoto){

        previewGroomPhoto.style.borderColor =
        themeColor.value;

    }

    localStorage.setItem(

        "themeColor",

        themeColor.value

    );

});

// ===========================================
// SAVE DATA
// ===========================================

function saveData(){

    const invitationData = {

        bride:

        brideInput.value,

        groom:

        groomInput.value,

        date:

        dateInput.value,

        time:

        timeInput.value,

        venue:

        venueInput.value,

        message:

        messageInput.value,

        template:

        localStorage.getItem("selectedTemplate") ||

        "floral",

        font:

        localStorage.getItem("font") ||

        "cinzel",

        border:

        localStorage.getItem("border") ||

        "classic",

        color:

        themeColor ?

        themeColor.value :

        "#8B0000"

    };

    localStorage.setItem(

        "WeddingInvitation",

        JSON.stringify(invitationData)

    );

}

// ===========================================
// LOAD DATA
// ===========================================

function loadData(){

    const savedData =

    localStorage.getItem(

        "WeddingInvitation"

    );

    if(!savedData) return;

    const data =

    JSON.parse(savedData);

    brideInput.value =
    data.bride || "";

    groomInput.value =
    data.groom || "";

    dateInput.value =
    data.date || "";

    timeInput.value =
    data.time || "";

    venueInput.value =
    data.venue || "";

    messageInput.value =
    data.message || "";

    if(themeColor){

        themeColor.value =
        data.color || "#8B0000";

    }

}// ===========================================
// RESTORE SAVED SETTINGS
// ===========================================

function restoreSettings(){

    const savedTemplate =
    localStorage.getItem("selectedTemplate");

    if(savedTemplate){

        invitationCard.className =
        "invitation-card";

        invitationCard.classList.add(savedTemplate);

        templateButtons.forEach(btn=>{

            btn.classList.remove("active");

            if(btn.dataset.template===savedTemplate){

                btn.classList.add("active");

            }

        });

    }

    const savedFont =
    localStorage.getItem("font");

    if(savedFont){

        invitationCard.classList.add(savedFont);

        if(fontSelector){

            fontSelector.value=savedFont;

        }

    }

    const savedBorder =
    localStorage.getItem("border");

    if(savedBorder){

        invitationCard.classList.add(savedBorder);

        if(borderStyle){

            borderStyle.value=savedBorder;

        }

    }

    const savedColor =
    localStorage.getItem("themeColor");

    if(savedColor){

        invitationCard.style.color =
        savedColor;

        invitationCard.style.borderColor =
        savedColor;

        if(themeColor){

            themeColor.value =
            savedColor;

        }

    }

    const brideImage =
    localStorage.getItem("previewBridePhoto");

    if(brideImage && previewBridePhoto){

        previewBridePhoto.src =
        brideImage;

    }

    const groomImage =
    localStorage.getItem("previewGroomPhoto");

    if(groomImage && previewGroomPhoto){

        previewGroomPhoto.src =
        groomImage;

    }

    updatePreview();

}

loadData();

restoreSettings();

// ===========================================
// DOWNLOAD INVITATION
// ===========================================

const downloadBtn =
document.getElementById("downloadBtn");

downloadBtn?.addEventListener("click",()=>{

    html2canvas(invitationCard,{

        scale:2,

        useCORS:true,

        backgroundColor:null

    }).then(canvas=>{

        const link =
        document.createElement("a");

        link.download =
        "WeddingInvitation.png";

        link.href =
        canvas.toDataURL("image/png");

        link.click();

    });

});// ===========================================
// BACKGROUND SELECTOR
// ===========================================

const backgroundSelector =
document.getElementById("backgroundSelector");

backgroundSelector?.addEventListener("change",()=>{

    const bg = backgroundSelector.value;

    invitationCard.classList.remove(

        "bg-floral",
        "bg-royal",
        "bg-gold",
        "bg-mandala",
        "bg-maroon",
        "bg-lotus",
        "bg-peacock",
        "bg-leaves",
        "bg-classic",
        "bg-red"

    );

    if(bg!=="none"){

        invitationCard.classList.add(

            "bg-"+bg

        );

    }

});

// ===========================================
// DECORATION SELECTOR
// ===========================================

const decorationSelector =
document.getElementById("decorationSelector");

const topDecoration =
document.querySelector(".top-decoration");

const bottomDecoration =
document.querySelector(".bottom-decoration");

decorationSelector?.addEventListener("change",()=>{

    const designs={

        none:"✿ ❀ ✿ ❀ ✿",

        flowers:"🌸 🌺 🌼 🌺 🌸",

        rings:"💍 🤍 💍 🤍 💍",

        ganesh:"🕉️ 🪔 🐘 🪔 🕉️",

        kalash:"🏺 🌺 🏺 🌺 🏺",

        hearts:"❤️ 💖 💕 💖 ❤️",

        om:"🕉️ 🕉️ 🕉️ 🕉️ 🕉️",

        swastik:"卐 🌺 卐 🌺 卐"

    };

    topDecoration.innerHTML =
    designs[decorationSelector.value];

    bottomDecoration.innerHTML =
    designs[decorationSelector.value];

});

// ===========================================
// CARD SIZE
// ===========================================

const cardSize =
document.getElementById("cardSize");

cardSize?.addEventListener("change",()=>{

    invitationCard.classList.remove(

        "portrait",
        "square",
        "landscape",
        "instagram",
        "story"

    );

    invitationCard.classList.add(

        cardSize.value

    );

});

// ===========================================
// PREVIEW MODE
// ===========================================

const previewMode =
document.getElementById("previewMode");

previewMode?.addEventListener("change",()=>{

    document.body.classList.remove(

        "light-mode",
        "dark-mode",
        "sepia-mode"

    );

    document.body.classList.add(

        previewMode.value+"-mode"

    );

});// ===========================================
// QR CODE GENERATOR
// ===========================================

const qrInput = document.getElementById("qrLink");
const generateQR = document.getElementById("generateQR");
const qrContainer = document.getElementById("qrContainer");
const qrPreview = document.getElementById("qrPreview");

generateQR?.addEventListener("click", () => {

    if (!qrInput.value.trim()) {

        alert("Please enter a valid URL.");

        return;

    }

    qrContainer.innerHTML = "";
    qrPreview.innerHTML = "";

    new QRCode(qrContainer, {

        text: qrInput.value,

        width: 150,

        height: 150

    });

    setTimeout(() => {

        const img = qrContainer.querySelector("img");

        const canvas = qrContainer.querySelector("canvas");

        if (img) {

            qrPreview.appendChild(img.cloneNode(true));

        } else if (canvas) {

            qrPreview.appendChild(canvas.cloneNode(true));

        }

    }, 300);

});

// ===========================================
// PRINT
// ===========================================

document.getElementById("printBtn")?.addEventListener("click", () => {

    window.print();

});

// ===========================================
// SHARE
// ===========================================

document.getElementById("shareBtn")?.addEventListener("click", async () => {

    if (navigator.share) {

        try {

            await navigator.share({

                title: "Wedding Invitation",

                text: "You're invited to our wedding!",

                url: location.href

            });

        }

        catch (err) {

            console.log(err);

        }

    }

});

// ===========================================
// COPY LINK
// ===========================================

document.getElementById("copyLink")?.addEventListener("click", () => {

    navigator.clipboard.writeText(location.href);

    alert("Link copied successfully.");

});

// ===========================================
// MUSIC PLAYER
// ===========================================

const audio = document.getElementById("backgroundAudio");

const source = document.getElementById("audioSource");

const musicSelector = document.getElementById("musicSelector");

musicSelector?.addEventListener("change", () => {

    const music = {

        none: "",

        shehnai: "assets/music/shehnai.mp3",

        flute: "assets/music/flute.mp3",

        sitar: "assets/music/sitar.mp3",

        bells: "assets/music/wedding-bells.mp3"

    };

    source.src = music[musicSelector.value];

    audio.load();

});

document.getElementById("playMusic")?.addEventListener("click", () => {

    audio.play();

});

document.getElementById("pauseMusic")?.addEventListener("click", () => {

    audio.pause();

});

// ===========================================
// ZOOM
// ===========================================

let zoom = 1;

document.getElementById("zoomIn")?.addEventListener("click", () => {

    zoom += 0.1;

    invitationCard.style.transform = `scale(${zoom})`;

});

document.getElementById("zoomOut")?.addEventListener("click", () => {

    if (zoom > 0.5) {

        zoom -= 0.1;

        invitationCard.style.transform = `scale(${zoom})`;

    }

});

// ===========================================
// FULLSCREEN
// ===========================================

document.getElementById("fullscreenBtn")?.addEventListener("click", () => {

    if (!document.fullscreenElement) {

        invitationCard.requestFullscreen();

    } else {

        document.exitFullscreen();

    }

});

// ===========================================
// CONFETTI
// ===========================================

document.getElementById("confettiBtn")?.addEventListener("click", () => {

    confetti({

        particleCount: 180,

        spread: 120,

        origin: {

            y: 0.6

        }

    });

});

// ===========================================
// RESET
// ===========================================

document.getElementById("resetBtn")?.addEventListener("click", () => {

    if (confirm("Reset invitation?")) {

        localStorage.clear();

        location.reload();

    }

});

// ===========================================
// LOADING SCREEN
// ===========================================

window.addEventListener("load", () => {

    const loading = document.getElementById("loadingScreen");

    if (!loading) return;

    setTimeout(() => {

        loading.style.opacity = "0";

        setTimeout(() => {

            loading.remove();

        }, 500);

    }, 700);

});

// ===========================================
// INITIALIZE
// ===========================================

updatePreview();

console.log("💍 Indian Wedding Invitation Studio Loaded Successfully");