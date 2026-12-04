
/* =========================================================
   TEAM UNITY - REGISTRATION
   MULTI-STEP NAVIGATION + COMPLETE VALIDATION
========================================================= */

/* =========================================================
   01. ELEMENT REFERENCES
========================================================= */

const sections = document.querySelectorAll(".registration-section");
const accountSection = document.getElementById("accountSection");
const personalSection = document.getElementById("personalDetailsSection");
const artSection = document.getElementById("artDetailsSection");
const otherSection = document.getElementById("otherDetailsSection");
const availabilitySection = document.getElementById("availabilitySection");
const successSection = document.getElementById("registrationSuccess");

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
        const label = option.querySelector("strong").textContent;

        registrationType.value = value;
        registrationTypeLabel.textContent = label;

        registrationTypeButton.classList.add("has-value");
        registrationTypeButton.classList.remove("invalid");
        registrationTypeDropdown.classList.remove("invalid");
        registrationTypeError.textContent = "";

        registrationTypeMenu.querySelectorAll(".custom-select-option").forEach(item => {
            const selected = item === option;
            item.classList.toggle("selected", selected);
            item.setAttribute("aria-selected", String(selected));
        });

        closeRegistrationTypeMenu();

        registrationType.dispatchEvent(
            new Event("change", { bubbles: true })
        );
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
    if (step < 0 || step >= sections.length) return;

    sections.forEach((section, index) => {
        section.classList.toggle("active", index === step);
    });

    currentStep = step;

    closeRegistrationTypeMenu();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function nextStep() {
    if (!validateCurrentStep()) return;

    if (currentStep < sections.length - 1) {
        showStep(currentStep + 1);
    }
}

function previousStep() {
    if (currentStep > 0) {
        showStep(currentStep - 1);
    }
}

/* =========================================================
   04. NAVIGATION BUTTONS
========================================================= */

document.getElementById("accountNext").addEventListener("click", nextStep);
document.getElementById("personalNext").addEventListener("click", nextStep);
document.getElementById("artDetailsNext").addEventListener("click", nextStep);
document.getElementById("otherDetailsNext").addEventListener("click", nextStep);

document.querySelectorAll("[data-prev]").forEach(button => {
    button.addEventListener("click", previousStep);
});

/* =========================================================
   05. FIELD VALIDATION
========================================================= */

function validateFields(section) {
    const fields = section.querySelectorAll("input, select, textarea");

    for (const field of fields) {
        if (field.disabled) continue;

        if (field.type === "hidden") continue;

        if (field.id === "registrationType") continue;

        if (field.closest(".profession-conditional, .artist-art-form, .trainer-art-form, .experience-conditional, .organization-conditional, .previous-events-conditional")) {
            const parent = field.closest(".profession-conditional, .artist-art-form, .trainer-art-form, .experience-conditional, .organization-conditional, .previous-events-conditional");
            if (parent.style.display === "none") continue;
        }

        if (!field.checkValidity()) {
            field.reportValidity();
            field.focus();
            return false;
        }
    }

    return true;
}

/* =========================================================
   06. CURRENT STEP VALIDATION
========================================================= */

function validateCurrentStep() {
    const currentSection = sections[currentStep];

    if (currentSection === accountSection) {
        return validateAccount();
    }

    return validateFields(currentSection);
}

/* =========================================================
   07. PASSWORD CONDITIONS
========================================================= */

const passwordConditionsBox = document.getElementById("passwordConditions");

const passwordRules = {
    length: /.{8,}/,
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /[0-9]/,
    special: /[@#$!%&*]/
};

function validatePassword() {
    const value = password.value;

    passwordConditionsBox.hidden = value.length === 0;

    let passwordValid = true;

    Object.entries(passwordRules).forEach(([id, regex]) => {
        const element = document.getElementById(id);
        const valid = regex.test(value);

        element.classList.toggle("valid", valid);
        element.classList.toggle("invalid", !valid);

        element.style.display = valid ? "none" : "block";

        if (!valid) passwordValid = false;
    });

    checkPasswordMatch();

    return passwordValid;
}

function checkPasswordMatch() {
    const matchElement = document.getElementById("passwordMatch");

    if (!confirmPassword.value) {
        matchElement.textContent = "";
        matchElement.className = "password-match";
        confirmPassword.setCustomValidity("");
        return false;
    }

    const matched = password.value === confirmPassword.value;

    matchElement.textContent = matched ? "Passwords match" : "Passwords do not match";

    matchElement.classList.toggle("valid", matched);
    matchElement.classList.toggle("invalid", !matched);

    confirmPassword.setCustomValidity(
        matched ? "" : "Passwords do not match."
    );

    return matched;
}

password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", checkPasswordMatch);

/* =========================================================
   08. ACCOUNT VALIDATION
========================================================= */

function validateAccount() {
    const passwordValid = validatePassword();

    if (!registrationType.value) {
        registrationTypeDropdown.classList.add("invalid");
        registrationTypeButton.classList.add("invalid");
        registrationTypeError.textContent = "Please select your registration type.";
        registrationTypeButton.focus();
        return false;
    }

    registrationTypeDropdown.classList.remove("invalid");
    registrationTypeButton.classList.remove("invalid");
    registrationTypeError.textContent = "";

    if (!validateFields(accountSection)) return false;

    if (!passwordValid) {
        password.focus();
        return false;
    }

    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPassword.reportValidity();
        confirmPassword.focus();
        return false;
    }

    return true;
}

/* =========================================================
   09. CONDITIONAL REGISTRATION TYPE FIELDS
========================================================= */

function updateArtFormFields() {
    const selectedType = registrationType.value;

    const artistFields = document.querySelectorAll(".artist-art-form");
    const trainerFields = document.querySelectorAll(".trainer-art-form");

    artistFields.forEach(field => {
        field.style.display = selectedType === "artist" ? "flex" : "none";

        if (selectedType !== "artist") {
            field.querySelectorAll("textarea, input").forEach(input => {
                input.value = "";
            });
        }
    });

    trainerFields.forEach(field => {
        field.style.display = selectedType === "trainer" ? "flex" : "none";

        if (selectedType !== "trainer") {
            field.querySelectorAll("textarea, input").forEach(input => {
                input.value = "";
            });
        }
    });
}

registrationType.addEventListener("change", updateArtFormFields);

/* =========================================================
   10. CONDITIONAL PROFESSION FIELDS
========================================================= */

const profession = document.getElementById("profession");

const professionConditions = {
    Others: ".profession-others",
    School: ".profession-school",
    College: ".profession-college",
    Work: ".profession-work"
};

function updateProfessionFields() {
    Object.values(professionConditions).forEach(selector => {
        const field = document.querySelector(selector);
        field.style.display = "none";

        field.querySelectorAll("input, select, textarea").forEach(input => {
            input.value = "";
        });
    });

    const selected = professionConditions[profession.value];

    if (selected) {
        document.querySelector(selected).style.display = "flex";
    }
}

profession.addEventListener("change", updateProfessionFields);

/* =========================================================
   11. CONDITIONAL PRIOR EXPERIENCE
========================================================= */

const priorExperience = document.getElementById("priorExperience");
const experienceField = document.querySelector(".experience-conditional");

function updateExperienceFields() {
    const show = priorExperience.value === "Yes";

    experienceField.style.display = show ? "flex" : "none";

    if (!show) {
        document.getElementById("experienceDetails").value = "";
    }
}

priorExperience.addEventListener("change", updateExperienceFields);

/* =========================================================
   12. CONDITIONAL PREVIOUS ORGANISATION
========================================================= */

const previousOrganization = document.getElementById("previousOrganization");
const organizationField = document.querySelector(".organization-conditional");

function updateOrganizationFields() {
    const show = previousOrganization.value === "Yes";

    organizationField.style.display = show ? "flex" : "none";

    if (!show) {
        document.getElementById("organizationName").value = "";
    }
}

previousOrganization.addEventListener("change", updateOrganizationFields);

/* =========================================================
   13. CONDITIONAL PREVIOUS EVENTS
========================================================= */

const previousEvents = document.getElementById("previousEvents");
const previousEventsField = document.querySelector(".previous-events-conditional");

function updatePreviousEventsFields() {
    const show = previousEvents.value === "Yes";

    previousEventsField.style.display = show ? "flex" : "none";

    if (!show) {
        document.getElementById("previousEventDetails").value = "";
    }
}

previousEvents.addEventListener("change", updatePreviousEventsFields);

/* =========================================================
   14. WHATSAPP SAME AS CONTACT
========================================================= */

const sameWhatsapp = document.getElementById("sameWhatsapp");
const contactNumber = document.getElementById("contactNumber");
const whatsappNumber = document.getElementById("whatsappNumber");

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
    if (sameWhatsapp.checked) {
        whatsappNumber.value = contactNumber.value;
    }
});

/* =========================================================
   15. DATE OF BIRTH VALIDATION
========================================================= */

const dob = document.getElementById("dob");

dob.max = new Date().toISOString().split("T")[0];

/* =========================================================
   16. DECLARATION VALIDATION
========================================================= */

const declaration = document.getElementById("declaration");

function validateDeclaration() {
    if (!declaration.checked) {
        alert("Please accept the declaration before submitting.");
        declaration.focus();
        return false;
    }

    return true;
}

/* =========================================================
   17. FINAL FORM SUBMISSION
========================================================= */

const submitButton = document.getElementById("submitRegistration");

submitButton.addEventListener("click", () => {

    if (!validateFields(availabilitySection)) return;

    if (!validateDeclaration()) return;

    // Validate every registration section before submission.

    for (let i = 0; i < sections.length; i++) {
        const section = sections[i];

        if (!validateAccount() && i === 0) {
            showStep(0);
            return;
        }

        if (i > 0 && !validateFields(section)) {
            showStep(i);
            return;
        }
    }

    // Registration is valid.
    // Connect Supabase submission here.

    console.log("Registration form is valid.");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    successSection.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =========================================================
   18. INITIALIZE REGISTRATION
========================================================= */

updateArtFormFields();
updateProfessionFields();
updateExperienceFields();
updateOrganizationFields();
updatePreviousEventsFields();

showStep(0);
