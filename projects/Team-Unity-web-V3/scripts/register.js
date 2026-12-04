
/* =========================================================
   TEAM UNITY — REGISTRATION SYSTEM
   ARTIST | TRAINER | VOLUNTEER | OTHERS
========================================================= */
/* =========================================================
   01. MULTI-STEP NAVIGATION
========================================================= */
const sections = document.querySelectorAll(".registration-section");
let currentStep = 0;
function showStep(step) {
    if (step < 0 || step >= sections.length) return;
    sections.forEach((section, index) => {
        section.classList.toggle("active", index === step);
    });
    currentStep = step;
    window.scrollTo({ top: 0, behavior: "smooth" });
}
function isHidden(element) {
    return window.getComputedStyle(element).display === "none";
}
function validateFields(section, conditionalSelectors = []) {
    const fields = section.querySelectorAll("input, select, textarea");
    for (const field of fields) {
        const hiddenParent = conditionalSelectors
            .map(selector => field.closest(selector))
            .find(parent => parent && isHidden(parent));
        if (hiddenParent) continue;
        if (!field.checkValidity()) {
            field.reportValidity();
            return false;
        }
    }
    return true;
}
document.querySelectorAll("[data-prev]").forEach(button => {
    button.addEventListener("click", () => {
        if (currentStep > 0) showStep(currentStep - 1);
    });
});
/* =========================================================
   02. SECTION 01 — ACCOUNT REGISTRATION
========================================================= */
const accountSection = document.getElementById("accountSection");
const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const registrationType = document.getElementById("registrationType");
const accountNext = document.getElementById("accountNext");
function validatePassword() {
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
        return false;
    }
    confirmPassword.setCustomValidity("");
    return true;
}
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validatePassword);
function validateAccount() {
    validatePassword();
    return validateFields(accountSection);
}
accountNext.addEventListener("click", () => {
    if (validateAccount()) showStep(1);
});
/* =========================================================
   03. SECTION 02 — PERSONAL DETAILS
========================================================= */
const personalSection = document.getElementById("personalDetailsSection");
const personalNext = document.getElementById("personalNext");
const profession = document.getElementById("profession");
const sameWhatsapp = document.getElementById("sameWhatsapp");
const contactNumber = document.getElementById("contactNumber");
const whatsappNumber = document.getElementById("whatsappNumber");
const emergencyNumber = document.getElementById("emergencyNumber");
const professionFields = {
    School: document.querySelector(".profession-school"),
    College: document.querySelector(".profession-college"),
    Work: document.querySelector(".profession-work"),
    Others: document.querySelector(".profession-others")
};
function updateProfessionFields() {
    Object.values(professionFields).forEach(field => {
        if (!field) return;
        field.style.display = "none";
        field.querySelectorAll("input, select, textarea").forEach(input => {
            input.required = false;
        });
    });
    const activeField = professionFields[profession.value];
    if (activeField) {
        activeField.style.display = "flex";
        activeField.querySelectorAll("input, select, textarea").forEach(input => {
            input.required = true;
        });
    }
}
profession.addEventListener("change", updateProfessionFields);
sameWhatsapp.addEventListener("change", () => {
    if (sameWhatsapp.checked) {
        whatsappNumber.value = contactNumber.value;
        whatsappNumber.readOnly = true;
    } else {
        whatsappNumber.readOnly = false;
        whatsappNumber.value = "";
    }
});
contactNumber.addEventListener("input", () => {
    contactNumber.value = contactNumber.value.replace(/[^0-9]/g, "");
    if (sameWhatsapp.checked) {
        whatsappNumber.value = contactNumber.value;
    }
});
whatsappNumber.addEventListener("input", () => {
    whatsappNumber.value = whatsappNumber.value.replace(/[^0-9]/g, "");
});
emergencyNumber.addEventListener("input", () => {
    emergencyNumber.value = emergencyNumber.value.replace(/[^0-9]/g, "");
});
function validatePersonalDetails() {
    return validateFields(personalSection, [".profession-conditional"]);
}
personalNext.addEventListener("click", () => {
    if (validatePersonalDetails()) showStep(2);
});
/* =========================================================
   04. SECTION 03 — ART FORM & EXPERIENCE
========================================================= */
const artDetailsSection = document.getElementById("artDetailsSection");
const artDetailsNext = document.getElementById("artDetailsNext");
const priorExperience = document.getElementById("priorExperience");
const previousOrganization = document.getElementById("previousOrganization");
const artistArtForm = document.querySelector(".artist-art-form");
const trainerArtForm = document.querySelector(".trainer-art-form");
const experienceConditional = document.querySelector(".experience-conditional");
const organizationConditional = document.querySelector(".organization-conditional");
const experienceDetails = document.getElementById("experienceDetails");
const organizationName = document.getElementById("organizationName");
function updateArtFormFields() {
    artistArtForm.style.display = "none";
    trainerArtForm.style.display = "none";
    if (registrationType.value === "artist") {
        artistArtForm.style.display = "flex";
    } else if (registrationType.value === "trainer") {
        trainerArtForm.style.display = "flex";
    }
}
registrationType.addEventListener("change", updateArtFormFields);
function updateExperienceFields() {
    const showDetails = priorExperience.value === "Yes";
    experienceConditional.style.display = showDetails ? "flex" : "none";
    if (!showDetails) experienceDetails.value = "";
}
priorExperience.addEventListener("change", updateExperienceFields);
function updateOrganizationFields() {
    const showDetails = previousOrganization.value === "Yes";
    organizationConditional.style.display = showDetails ? "flex" : "none";
    if (!showDetails) organizationName.value = "";
}
previousOrganization.addEventListener("change", updateOrganizationFields);
function validateArtDetails() {
    return validateFields(artDetailsSection, [
        ".artist-art-form",
        ".trainer-art-form",
        ".experience-conditional",
        ".organization-conditional"
    ]);
}
artDetailsNext.addEventListener("click", () => {
    if (validateArtDetails()) showStep(3);
});
/* =========================================================
   05. SECTION 04 — ADDITIONAL INFORMATION
========================================================= */
const otherDetailsSection = document.getElementById("otherDetailsSection");
const otherDetailsNext = document.getElementById("otherDetailsNext");
function validateOtherDetails() {
    return validateFields(otherDetailsSection);
}
otherDetailsNext.addEventListener("click", () => {
    if (validateOtherDetails()) showStep(4);
});
/* =========================================================
   06. SECTION 05 — AVAILABILITY & DECLARATION
========================================================= */
const availabilitySection = document.getElementById("availabilitySection");
const previousEvents = document.getElementById("previousEvents");
const previousEventsConditional = document.querySelector(".previous-events-conditional");
const previousEventDetails = document.getElementById("previousEventDetails");
const submitRegistration = document.getElementById("submitRegistration");
function updatePreviousEventsFields() {
    const showDetails = previousEvents.value === "Yes";
    previousEventsConditional.style.display = showDetails ? "flex" : "none";
    if (!showDetails) previousEventDetails.value = "";
}
previousEvents.addEventListener("change", updatePreviousEventsFields);
function validateAvailability() {
    return validateFields(availabilitySection, [".previous-events-conditional"]);
}
submitRegistration.addEventListener("click", event => {
    event.preventDefault();
    if (!validateAvailability()) return;
    showRegistrationSuccess();
});
/* =========================================================
   07. INITIALIZE ALL CONDITIONAL FIELDS
========================================================= */
updateProfessionFields();
updateArtFormFields();
updateExperienceFields();
updateOrganizationFields();
updatePreviousEventsFields();
/* =========================================================
   08. INITIALIZE REGISTRATION
========================================================= */
showStep(0);

/* ============================ */
/* REGISTRATION SUCCESS */
/* ============================ */
function showRegistrationSuccess() {
    document.querySelectorAll(".registration-section").forEach(section => {
        section.style.display = "none";
    });
    document.getElementById("registrationSuccess").classList.add("active");
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
