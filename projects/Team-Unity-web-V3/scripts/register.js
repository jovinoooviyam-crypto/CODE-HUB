
/* =========================================================
   TEAM UNITY - REGISTRATION FORM
   MULTI-STEP NAVIGATION + VALIDATION
========================================================= */

/* =========================================================
   01. ELEMENT REFERENCES
========================================================= */

const sections = document.querySelectorAll(".registration-section");
const accountSection = document.getElementById("accountSection");
const personalSection = document.getElementById("personalSection");
const addressSection = document.getElementById("addressSection");
const artSection = document.getElementById("artSection");
const otherSection = document.getElementById("otherSection");
const availabilitySection = document.getElementById("availabilitySection");

const registrationType = document.getElementById("registrationType");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

let currentStep = 0;

/* =========================================================
   02. CUSTOM REGISTRATION TYPE DROPDOWN
========================================================= */

const registrationTypeDropdown = document.getElementById("registrationTypeDropdown");
const registrationTypeButton = document.getElementById("registrationTypeButton");
const registrationTypeMenu = document.getElementById("registrationTypeMenu");
const registrationTypeLabel = document.getElementById("registrationTypeLabel");
const registrationTypeError = document.getElementById("registrationTypeError");

function closeRegistrationTypeMenu() {
    registrationTypeMenu.hidden = true;
    registrationTypeDropdown.classList.remove("open");
    registrationTypeButton.setAttribute("aria-expanded", "false");
}

registrationTypeButton.addEventListener("click", () => {
    const isOpening = registrationTypeMenu.hidden;
    registrationTypeMenu.hidden = !isOpening;
    registrationTypeDropdown.classList.toggle("open", isOpening);
    registrationTypeButton.setAttribute("aria-expanded", String(isOpening));
});

registrationTypeMenu.querySelectorAll(".custom-select-option").forEach(option => {
    option.addEventListener("click", () => {
        const value = option.dataset.value;
        registrationType.value = value;
        registrationTypeLabel.textContent = option.querySelector(".option-title").textContent;
        registrationTypeButton.classList.add("has-value");
        registrationTypeDropdown.classList.remove("invalid");
        registrationTypeError.textContent = "";

        registrationTypeMenu.querySelectorAll(".custom-select-option").forEach(item => {
            item.classList.toggle("selected", item === option);
            item.setAttribute("aria-selected", String(item === option));
        });

        closeRegistrationTypeMenu();
        registrationType.dispatchEvent(new Event("change", { bubbles: true }));
    });
});

document.addEventListener("click", event => {
    if (!registrationTypeDropdown.contains(event.target)) {
        closeRegistrationTypeMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeRegistrationTypeMenu();
    }
});

/* =========================================================
   03. MULTI-STEP NAVIGATION
========================================================= */

function showStep(step) {
    sections.forEach((section, index) => {
        section.classList.toggle("active", index === step);
    });

    currentStep = step;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function nextStep() {
    if (currentStep < sections.length - 1) {
        if (!validateCurrentStep()) return;
        showStep(currentStep + 1);
    }
}

function previousStep() {
    if (currentStep > 0) {
        showStep(currentStep - 1);
    }
}

/* =========================================================
   04. STEP VALIDATION
========================================================= */

function validateCurrentStep() {
    const currentSection = sections[currentStep];

    if (currentSection === accountSection) {
        return validateAccount();
    }

    return validateFields(currentSection);
}

function validateFields(section, conditionalSelectors = []) {
    const fields = section.querySelectorAll("input, select, textarea");

    for (const field of fields) {
        if (field.disabled) continue;

        const isConditional = conditionalSelectors.some(selector => {
            return field.matches(selector);
        });

        if (isConditional) continue;

        if (!field.checkValidity()) {
            field.reportValidity();
            field.focus();
            return false;
        }
    }

    return true;
}

/* =========================================================
   05. ACCOUNT VALIDATION
========================================================= */

function validateAccount() {
    validatePassword();

    if (!registrationType.value) {
        registrationTypeDropdown.classList.add("invalid");
        registrationTypeError.textContent = "Please select your registration type.";
        registrationTypeButton.focus();
        return false;
    }

    registrationTypeDropdown.classList.remove("invalid");
    registrationTypeError.textContent = "";

    return validateFields(accountSection);
}

/* =========================================================
   06. PASSWORD VALIDATION
========================================================= */

function validatePassword() {
    if (confirmPassword.value === "") {
        confirmPassword.setCustomValidity("");
        return;
    }

    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
    } else {
        confirmPassword.setCustomValidity("");
    }
}

password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validatePassword);

/* =========================================================
   07. CONDITIONAL ART FORM FIELDS
========================================================= */

function updateArtFormFields() {
    const selectedType = registrationType.value;

    const artistFields = document.querySelectorAll(".artist-fields");
    const trainerFields = document.querySelectorAll(".trainer-fields");

    artistFields.forEach(field => {
        field.classList.toggle("hidden", selectedType !== "artist");
    });

    trainerFields.forEach(field => {
        field.classList.toggle("hidden", selectedType !== "trainer");
    });
}

registrationType.addEventListener("change", updateArtFormFields);

/* =========================================================
   08. CONDITIONAL PRIOR EXPERIENCE
========================================================= */

const priorExperience = document.getElementById("priorExperience");
const priorExperienceField = document.getElementById("priorExperienceField");

if (priorExperience && priorExperienceField) {
    priorExperience.addEventListener("change", () => {
        const show = priorExperience.value === "yes";
        priorExperienceField.classList.toggle("hidden", !show);

        if (!show) {
            const input = priorExperienceField.querySelector("textarea, input");
            if (input) input.value = "";
        }
    });
}

/* =========================================================
   09. CONDITIONAL PREVIOUS EVENTS
========================================================= */

const previousEvents = document.getElementById("previousEvents");
const previousEventsField = document.getElementById("previousEventsField");

if (previousEvents && previousEventsField) {
    previousEvents.addEventListener("change", () => {
        const show = previousEvents.value === "yes";
        previousEventsField.classList.toggle("hidden", !show);

        if (!show) {
            const input = previousEventsField.querySelector("textarea, input");
            if (input) input.value = "";
        }
    });
}

/* =========================================================
   10. AVAILABILITY CHECKBOX VALIDATION
========================================================= */

function validateAvailability() {
    const availabilityOptions = document.querySelectorAll(
        'input[name="availability[]"]'
    );

    if (availabilityOptions.length === 0) return true;

    const isSelected = [...availabilityOptions].some(option => option.checked);

    if (!isSelected) {
        alert("Please select your availability.");
        availabilityOptions[0].focus();
        return false;
    }

    return true;
}

/* =========================================================
   11. DECLARATION VALIDATION
========================================================= */

const declaration = document.getElementById("declaration");

function validateDeclaration() {
    if (!declaration) return true;

    if (!declaration.checked) {
        alert("Please accept the declaration before submitting.");
        declaration.focus();
        return false;
    }

    return true;
}

/* =========================================================
   12. FINAL FORM SUBMISSION
========================================================= */

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {
    registrationForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!validateCurrentStep()) return;
        if (!validateAvailability()) return;
        if (!validateDeclaration()) return;

        if (!registrationForm.checkValidity()) {
            const invalidField = registrationForm.querySelector(":invalid");
            if (invalidField) {
                const sectionIndex = [...sections].findIndex(section =>
                    section.contains(invalidField)
                );

                if (sectionIndex !== -1) showStep(sectionIndex);

                invalidField.reportValidity();
                invalidField.focus();
            }
            return;
        }

        // Connect your Supabase submission code here.
        console.log("Registration form is valid.");
    });
}

/* =========================================================
   13. INITIALIZE FORM
========================================================= */

showStep(0);
updateArtFormFields();
