
/* =========================================================
   TEAM UNITY
   FIVE-STAGE REGISTRATION SYSTEM
   Artist | Trainer | Volunteer
========================================================= */


/* =========================================================
   01. ELEMENT REFERENCES
========================================================= */

const steps = [1, 2, 3, 4, 5].map(
    number => document.getElementById(`step${number}`)
);

const forms = [1, 2, 3, 4, 5].map(
    number => document.getElementById(`step${number}Form`)
);

const progress = document.getElementById("registrationProgress");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const progressPercentage = document.getElementById("progressPercentage");
const progressSteps = document.querySelectorAll(".progress-steps span");

const personalFields = document.getElementById("personalFields");
const professionFields = document.getElementById("professionFields");
const experienceFields = document.getElementById("experienceFields");
const interestFields = document.getElementById("interestFields");

const successPage = document.getElementById("successPage");
const successMessage = document.getElementById("successMessage");


/* =========================================================
   02. REGISTRATION STATE
========================================================= */

let currentStep = 1;
let selectedRole = "";

let accountData = {};
let registrationData = {};


/* =========================================================
   03. FIELD CREATION HELPERS
========================================================= */

function createInput({
    name,
    label,
    type = "text",
    required = false,
    placeholder = "",
    options = [],
    attributes = "",
    hint = ""
}) {
    const requiredMark = required ? " *" : "";

    if (type === "select") {
        return `
            <div class="form-group">
                <label for="${name}">${label}${requiredMark}</label>

                <select
                    id="${name}"
                    name="${name}"
                    ${required ? "required" : ""}
                    ${attributes}
                >
                    <option value="">Select ${label}</option>

                    ${options.map(option => `
                        <option value="${option}">${option}</option>
                    `).join("")}
                </select>

                ${hint ? `<small>${hint}</small>` : ""}
            </div>
        `;
    }

    if (type === "textarea") {
        return `
            <div class="form-group">
                <label for="${name}">${label}${requiredMark}</label>

                <textarea
                    id="${name}"
                    name="${name}"
                    placeholder="${placeholder}"
                    ${required ? "required" : ""}
                    ${attributes}
                ></textarea>

                ${hint ? `<small>${hint}</small>` : ""}
            </div>
        `;
    }

    return `
        <div class="form-group">
            <label for="${name}">${label}${requiredMark}</label>

            <input
                type="${type}"
                id="${name}"
                name="${name}"
                placeholder="${placeholder}"
                ${required ? "required" : ""}
                ${attributes}
            >

            ${hint ? `<small>${hint}</small>` : ""}
        </div>
    `;
}


function createRadio({
    name,
    label,
    required = false,
    options = ["Yes", "No"]
}) {
    return `
        <div class="form-group">
            <label>${label}${required ? " *" : ""}</label>

            <div class="radio-group">
                ${options.map(option => `
                    <label class="radio-option">
                        <input
                            type="radio"
                            name="${name}"
                            value="${option}"
                            ${required ? "required" : ""}
                        >
                        <span>${option}</span>
                    </label>
                `).join("")}
            </div>
        </div>
    `;
}


function createCheckbox({
    name,
    label,
    options,
    required = false
}) {
    return `
        <div class="form-group checkbox-field"
             data-checkbox-group="${name}"
             data-required="${required}">

            <label>
                ${label}${required ? " *" : ""}
            </label>

            <div class="checkbox-group">
                ${options.map(option => `
                    <label class="checkbox-option">
                        <input
                            type="checkbox"
                            name="${name}"
                            value="${option}"
                        >
                        <span>${option}</span>
                    </label>
                `).join("")}
            </div>

            <small class="checkbox-error hidden">
                Please select at least one option.
            </small>
        </div>
    `;
}


function createHeading(title, description = "") {
    return `
        <div class="section-heading">
            <h3>${title}</h3>
            ${description ? `<p>${description}</p>` : ""}
        </div>
    `;
}


/* =========================================================
   04. COMMON OPTIONS
========================================================= */

const professionOptions = [
    "Student",
    "Working",
    "Other"
];

const qualificationOptions = [
    "10th Standard",
    "12th Standard",
    "Diploma",
    "Undergraduate",
    "Postgraduate",
    "PhD",
    "Other"
];

const artOptions = [
    "Parai",
    "Oyilattam",
    "Karagattam",
    "Thirumarakkal",
    "Saattai Kutchi",
    "Street Theatre",
    "Mime",
    "Other"
];

const availabilityOptions = [
    "Weekdays",
    "Weekends",
    "Both Weekdays and Weekends",
    "Flexible"
];


/* =========================================================
   05. STEP 2: PERSONAL INFORMATION
========================================================= */

function renderPersonalFields() {

    personalFields.innerHTML = `

        ${createHeading(
            "Personal Information",
            "Please provide your basic personal details."
        )}

        ${createInput({
            name: "fullName",
            label: "Full Name",
            required: true,
            placeholder: "Enter your full name"
        })}

        ${createInput({
            name: "dateOfBirth",
            label: "Date of Birth",
            type: "date",
            required: true
        })}

        ${createInput({
            name: "gender",
            label: "Gender",
            type: "select",
            required: true,
            options: [
                "Male",
                "Female",
                "Other",
                "Prefer not to say"
            ]
        })}

        ${createInput({
            name: "contactNumber",
            label: "Contact Number",
            type: "tel",
            required: true,
            placeholder: "10-digit mobile number",
            attributes: 'pattern="[0-9]{10}" maxlength="10" inputmode="numeric"'
        })}

        ${createInput({
            name: "whatsappNumber",
            label: "WhatsApp Number",
            type: "tel",
            required: true,
            placeholder: "10-digit WhatsApp number",
            attributes: 'pattern="[0-9]{10}" maxlength="10" inputmode="numeric"'
        })}

        <div class="form-group">
            <label class="checkbox-option">
                <input type="checkbox" id="sameAsContact">
                <span>WhatsApp number is the same as contact number</span>
            </label>
        </div>

        ${createInput({
            name: "email",
            label: "Email Address",
            type: "email",
            required: true,
            placeholder: "example@email.com"
        })}

        ${createInput({
            name: "address",
            label: "Residential Address",
            type: "textarea",
            required: true,
            placeholder: "Enter your complete address"
        })}

        ${createInput({
            name: "emergencyContact",
            label: "Emergency Contact Number",
            type: "tel",
            required: true,
            placeholder: "10-digit mobile number",
            attributes: 'pattern="[0-9]{10}" maxlength="10" inputmode="numeric"'
        })}

        ${createInput({
            name: "bloodGroup",
            label: "Blood Group",
            type: "select",
            options: [
                "A+", "A-", "B+", "B-",
                "AB+", "AB-", "O+", "O-", "Unknown"
            ]
        })}
    `;

    const sameAsContact = document.getElementById("sameAsContact");
    const contact = document.getElementById("contactNumber");
    const whatsapp = document.getElementById("whatsappNumber");

    sameAsContact.addEventListener("change", () => {
        whatsapp.readOnly = sameAsContact.checked;

        if (sameAsContact.checked) {
            whatsapp.value = contact.value;
        }
    });

    contact.addEventListener("input", () => {
        if (sameAsContact.checked) {
            whatsapp.value = contact.value;
        }
    });
}


/* =========================================================
   06. STEP 3: EDUCATION & PROFESSION
========================================================= */

function renderProfessionFields() {

    professionFields.innerHTML = `

        ${createHeading(
            "Professional Information",
            "Tell us about your current education or profession."
        )}

        ${createInput({
            name: "profession",
            label: "Current Status",
            type: "select",
            required: true,
            options: professionOptions
        })}

        <div id="professionConditionalFields"></div>

        ${createInput({
            name: "currentYearRole",
            label: "Current Year of Study / Role in Profession",
            required: true,
            placeholder: "E.g. 2nd Year / Dance Instructor"
        })}

        ${createInput({
            name: "currentInstitution",
            label: "Current Institution / Organisation",
            required: true,
            placeholder: "Enter institution or organisation name"
        })}

        ${createInput({
            name: "portfolioLink",
            label: "Portfolio / Social Media Link",
            type: "url",
            placeholder: "https://..."
        })}
    `;

    const profession = document.getElementById("profession");
    const conditional = document.getElementById("professionConditionalFields");

    function updateProfessionFields() {

        if (profession.value === "Working") {
            conditional.innerHTML = createInput({
                name: "qualification",
                label: "Educational Qualification",
                type: "select",
                required: true,
                options: qualificationOptions
            });
        } else {
            conditional.innerHTML = "";
        }

        const yearRole = document.getElementById("currentYearRole");
        const institution = document.getElementById("currentInstitution");

        const isOther = profession.value === "Other";

        yearRole.required = !isOther;
        institution.required = !isOther;
    }

    profession.addEventListener("change", updateProfessionFields);
    updateProfessionFields();
}


/* =========================================================
   07. STEP 4: ARTIST EXPERIENCE
========================================================= */

function renderArtistExperience() {

    experienceFields.innerHTML = `

        ${createHeading(
            "Artist Information",
            "Tell us about your artistic background and experience."
        )}

        ${createInput({
            name: "artistIntroduction",
            label: "Introduce Yourself as an Artist",
            type: "textarea",
            required: true,
            placeholder: "Tell us about your artistic journey..."
        })}

        ${createCheckbox({
            name: "culturalArts",
            label: "Cultural Arts / Art Forms You Practise",
            options: artOptions,
            required: true
        })}

        ${createRadio({
            name: "artistExperience",
            label: "Do you have previous performance experience?",
            required: true
        })}

        <div id="artistExperienceDetails"></div>

        ${createInput({
            name: "otherSkills",
            label: "Other Skills",
            type: "textarea",
            placeholder: "Mention any other skills..."
        })}

        ${createInput({
            name: "yearsExperience",
            label: "Years of Experience",
            type: "number",
            placeholder: "Enter number of years",
            attributes: 'min="0"'
        })}
    `;
}


/* =========================================================
   08. STEP 4: TRAINER EXPERIENCE
========================================================= */

function renderTrainerExperience() {

    experienceFields.innerHTML = `

        ${createHeading(
            "Trainer Information",
            "Tell us about your teaching and training experience."
        )}

        ${createInput({
            name: "specialization",
            label: "Area of Specialization",
            required: true,
            placeholder: "Enter your specialization"
        })}

        ${createCheckbox({
            name: "artSkills",
            label: "Art Forms / Skills You Can Teach",
            options: artOptions,
            required: true
        })}

        ${createInput({
            name: "yearsExperience",
            label: "Years of Training Experience",
            type: "number",
            required: true,
            attributes: 'min="0"'
        })}

        ${createRadio({
            name: "previousOrganisation",
            label: "Have you worked with any previous organisation?",
            required: true
        })}

        <div id="trainerOrganisationDetails"></div>

        ${createRadio({
            name: "teachingExperience",
            label: "Do you have previous teaching experience?",
            required: true
        })}

        <div id="teachingExperienceDetails"></div>

        ${createInput({
            name: "additionalSkills",
            label: "Additional Skills",
            type: "textarea",
            placeholder: "Mention additional skills..."
        })}
    `;
}


/* =========================================================
   09. STEP 4: VOLUNTEER EXPERIENCE
========================================================= */

function renderVolunteerExperience() {

    experienceFields.innerHTML = `

        ${createHeading(
            "Volunteer Information",
            "Tell us about your interests, skills and experience."
        )}

        ${createInput({
            name: "areaOfInterest",
            label: "Area of Interest",
            type: "select",
            required: true,
            options: [
                "Event Management",
                "Public Relations",
                "Photography",
                "Content Creation",
                "Social Media",
                "Technical Support",
                "Logistics",
                "Administration",
                "Other"
            ]
        })}

        ${createInput({
            name: "skills",
            label: "Your Skills",
            type: "textarea",
            required: true,
            placeholder: "Mention your skills..."
        })}

        ${createInput({
            name: "languages",
            label: "Languages Known",
            required: true,
            placeholder: "E.g. Tamil, English"
        })}

        ${createRadio({
            name: "previousOrganisation",
            label: "Have you volunteered with any previous organisation?",
            required: true
        })}

        <div id="volunteerOrganisationDetails"></div>
    `;
}


/* =========================================================
   10. STEP 4 CONDITIONAL QUESTIONS
========================================================= */

function handleExperienceChanges(event) {

    const target = event.target;

    if (target.type !== "radio") return;

    if (target.name === "artistExperience") {

        document.getElementById("artistExperienceDetails").innerHTML =
            target.value === "Yes"
                ? createInput({
                    name: "experienceDetails",
                    label: "Describe Your Previous Performance Experience",
                    type: "textarea",
                    required: true
                })
                : "";
    }

    if (target.name === "previousOrganisation") {

        const container =
            selectedRole === "trainer"
                ? document.getElementById("trainerOrganisationDetails")
                : document.getElementById("volunteerOrganisationDetails");

        if (!container) return;

        container.innerHTML =
            target.value === "Yes"
                ? createInput({
                    name: "previousOrganisationNames",
                    label: "Previous Organisation Names",
                    type: "textarea",
                    required: true
                })
                : "";
    }

    if (target.name === "teachingExperience") {

        document.getElementById("teachingExperienceDetails").innerHTML =
            target.value === "Yes"
                ? createInput({
                    name: "teachingExperienceYears",
                    label: "Describe Your Teaching Experience",
                    type: "textarea",
                    required: true
                })
                : "";
    }
}


/* =========================================================
   11. RENDER STEP 4
========================================================= */

function renderExperienceFields() {

    if (selectedRole === "artist") {
        renderArtistExperience();
    }

    if (selectedRole === "trainer") {
        renderTrainerExperience();
    }

    if (selectedRole === "volunteer") {
        renderVolunteerExperience();
    }
}


/* =========================================================
   12. STEP 5: ARTIST INTERESTS
========================================================= */

function renderArtistInterests() {

    interestFields.innerHTML = `

        ${createHeading(
            "Participation and Interests",
            "Let us know how you would like to participate."
        )}

        ${createRadio({
            name: "previousEventParticipation",
            label: "Have you participated in any previous events?",
            required: true
        })}

        <div id="artistPreviousEventDetails"></div>

        ${createCheckbox({
            name: "activitiesInterested",
            label: "Events / Activities You Are Interested In",
            options: [
                "Performances",
                "Workshops",
                "Competitions",
                "Cultural Events",
                "Community Programmes",
                "Other"
            ]
        })}

        ${createInput({
            name: "availability",
            label: "Your Availability",
            type: "select",
            required: true,
            options: availabilityOptions
        })}
    `;
}


/* =========================================================
   13. STEP 5: TRAINER INTERESTS
========================================================= */

function renderTrainerInterests() {

    interestFields.innerHTML = `

        ${createHeading(
            "Teaching Preferences",
            "Select the areas where you are interested in contributing."
        )}

        ${createCheckbox({
            name: "teachingArts",
            label: "Art Forms You Are Interested in Teaching",
            options: artOptions,
            required: true
        })}

        ${createCheckbox({
            name: "activitiesInterested",
            label: "Events / Activities You Are Interested In",
            options: [
                "Workshops",
                "Training Sessions",
                "Cultural Events",
                "Community Programmes",
                "Competitions",
                "Other"
            ]
        })}

        ${createInput({
            name: "availability",
            label: "Your Availability",
            type: "select",
            required: true,
            options: availabilityOptions
        })}
    `;
}


/* =========================================================
   14. STEP 5: VOLUNTEER INTERESTS
========================================================= */

function renderVolunteerInterests() {

    interestFields.innerHTML = `

        ${createHeading(
            "Volunteer Preferences",
            "Tell us when and where you would like to contribute."
        )}

        ${createRadio({
            name: "volunteerExperience",
            label: "Do you have previous volunteering experience?",
            required: true
        })}

        ${createCheckbox({
            name: "interestedEvents",
            label: "Events / Activities You Are Interested In",
            options: [
                "Cultural Events",
                "Workshops",
                "Community Programmes",
                "Competitions",
                "Awareness Programmes",
                "Other"
            ]
        })}

        ${createInput({
            name: "availability",
            label: "Your Availability",
            type: "select",
            required: true,
            options: availabilityOptions
        })}

        ${createInput({
            name: "preferredTime",
            label: "Preferred Time",
            type: "select",
            options: [
                "Morning",
                "Afternoon",
                "Evening",
                "Flexible"
            ]
        })}

        ${createRadio({
            name: "outreachEvents",
            label: "Are you interested in outreach events?"
        })}

        ${createRadio({
            name: "previousEventParticipation",
            label: "Have you participated in any previous events?"
        })}

        <div id="volunteerPreviousEventDetails"></div>

        ${createInput({
            name: "hobbies",
            label: "Hobbies and Interests",
            type: "textarea"
        })}

        ${createInput({
            name: "additionalInformation",
            label: "Additional Information",
            type: "textarea"
        })}
    `;
}


/* =========================================================
   15. STEP 5 CONDITIONAL QUESTIONS
========================================================= */

function handleInterestChanges(event) {

    const target = event.target;

    if (target.type !== "radio") return;

    if (target.name === "previousEventParticipation") {

        const container =
            selectedRole === "artist"
                ? document.getElementById("artistPreviousEventDetails")
                : document.getElementById("volunteerPreviousEventDetails");

        if (!container) return;

        container.innerHTML =
            target.value === "Yes"
                ? createInput({
                    name: "previousEventDetails",
                    label: "Mention Previous Events",
                    type: "textarea",
                    required: true
                })
                : "";
    }
}


/* =========================================================
   16. RENDER STEP 5
========================================================= */

function renderInterestFields() {

    if (selectedRole === "artist") {
        renderArtistInterests();
    }

    if (selectedRole === "trainer") {
        renderTrainerInterests();
    }

    if (selectedRole === "volunteer") {
        renderVolunteerInterests();
    }
}


/* =========================================================
   17. RENDER ALL DYNAMIC FIELDS
========================================================= */

function renderAllFields() {

    renderPersonalFields();
    renderProfessionFields();
    renderExperienceFields();
    renderInterestFields();

    document.getElementById("selectedRole2").textContent =
        selectedRole.toUpperCase();

    document.getElementById("selectedRole3").textContent =
        selectedRole.toUpperCase();

    document.getElementById("selectedRole4").textContent =
        selectedRole.toUpperCase();

    document.getElementById("selectedRole5").textContent =
        selectedRole.toUpperCase();
}


/* =========================================================
   18. PASSWORD SHOW / HIDE
========================================================= */

document.querySelectorAll("[data-toggle-password]").forEach(button => {

    button.addEventListener("click", () => {

        const input = document.getElementById(
            button.dataset.togglePassword
        );

        if (!input) return;

        const showPassword = input.type === "password";

        input.type = showPassword ? "text" : "password";

        button.textContent = showPassword ? "Hide" : "Show";

        button.setAttribute(
            "aria-pressed",
            String(showPassword)
        );

        button.setAttribute(
            "aria-label",
            showPassword ? "Hide password" : "Show password"
        );
    });

});


/* =========================================================
   19. FORM VALIDATION
========================================================= */

function validateCheckboxGroups(form) {

    let valid = true;

    const groups = form.querySelectorAll(
        '[data-checkbox-group][data-required="true"]'
    );

    groups.forEach(group => {

        const groupName = group.dataset.checkboxGroup;

        const checked = group.querySelectorAll(
            `input[name="${groupName}"]:checked`
        );

        const error = group.querySelector(".checkbox-error");

        if (checked.length === 0) {

            valid = false;

            if (error) error.classList.remove("hidden");

        } else {

            if (error) error.classList.add("hidden");
        }
    });

    return valid;
}


function validateForm(form) {

    const checkboxValid = validateCheckboxGroups(form);
    const fieldsValid = form.checkValidity();

    if (!checkboxValid || !fieldsValid) {

        form.reportValidity();

        const invalidField = form.querySelector(":invalid");

        if (invalidField) {
            invalidField.focus();
        }

        return false;
    }

    return true;
}


/* =========================================================
   20. ACCOUNT VALIDATION
========================================================= */

function validateAccount() {

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const role = document.getElementById("role");

    if (!username.value.trim()) {
        username.setCustomValidity("Please enter a username.");
        username.reportValidity();
        username.setCustomValidity("");
        username.focus();
        return false;
    }

    if (!role.value) {
        role.setCustomValidity("Please select your registration role.");
        role.reportValidity();
        role.setCustomValidity("");
        role.focus();
        return false;
    }

    const passwordPattern =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

    if (!passwordPattern.test(password.value)) {

        password.setCustomValidity(
            "Password must contain at least 6 characters, one uppercase letter, one number and one special character."
        );

        password.reportValidity();
        password.setCustomValidity("");
        password.focus();

        return false;
    }

    if (password.value !== confirmPassword.value) {

        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPassword.reportValidity();
        confirmPassword.setCustomValidity("");
        confirmPassword.focus();

        return false;
    }

    return true;
}


/* =========================================================
   21. STEP NAVIGATION
========================================================= */

function showStep(stepNumber) {

    currentStep = stepNumber;

    steps.forEach((step, index) => {
        step.classList.toggle(
            "hidden",
            index !== stepNumber - 1
        );
    });

    progress.classList.remove("hidden");

    const percentage = stepNumber * 20;

    progressFill.style.width = `${percentage}%`;
    progressLabel.textContent = `Step ${stepNumber} of 5`;
    progressPercentage.textContent = `${percentage}%`;

    progressSteps.forEach((step, index) => {
        step.classList.toggle(
            "active",
            index < stepNumber
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================================================
   22. COLLECT FORM DATA
========================================================= */

function collectFormData(form) {

    const data = {};
    const formData = new FormData(form);

    for (const [key, value] of formData.entries()) {

        if (data[key] !== undefined) {

            if (!Array.isArray(data[key])) {
                data[key] = [data[key]];
            }

            data[key].push(value);

        } else {

            data[key] = value;
        }
    }

    return data;
}


function collectAllData() {

    const profile = {};

    forms.forEach(form => {
        Object.assign(profile, collectFormData(form));
    });

    // Do not retain passwords or confirmation passwords in profile data.
    delete profile.password;
    delete profile.confirmPassword;

    return {
        account: accountData,
        role: selectedRole,
        profile
    };
}


/* =========================================================
   23. STEP 1 SUBMISSION
========================================================= */

forms[0].addEventListener("submit", event => {

    event.preventDefault();

    if (!validateAccount()) return;

    accountData = {
        username: document.getElementById("username").value.trim(),
        role: document.getElementById("role").value
    };

    selectedRole = accountData.role;

    renderAllFields();

    showStep(2);
});


/* =========================================================
   24. STEP 2, 3 AND 4 SUBMISSION
========================================================= */

[1, 2, 3].forEach(index => {

    forms[index].addEventListener("submit", event => {

        event.preventDefault();

        if (!validateForm(forms[index])) return;

        showStep(index + 2);
    });
});


/* =========================================================
   25. STEP 4 CONDITIONAL EVENT LISTENER
========================================================= */

forms[3].addEventListener("change", handleExperienceChanges);


/* =========================================================
   26. STEP 5 CONDITIONAL EVENT LISTENER
========================================================= */

forms[4].addEventListener("change", handleInterestChanges);


/* =========================================================
   27. FINAL SUBMISSION
========================================================= */

forms[4].addEventListener("submit", event => {

    event.preventDefault();

    if (!validateForm(forms[4])) return;

    const declaration = document.getElementById("declaration");

    if (!declaration.checked) {

        declaration.setCustomValidity(
            "Please accept the declaration before submitting."
        );

        declaration.reportValidity();
        declaration.setCustomValidity("");
        declaration.focus();

        return;
    }

    registrationData = collectAllData();

    console.log("TEAM UNITY Registration Data:", registrationData);

    steps.forEach(step => {
        step.classList.add("hidden");
    });

    progress.classList.add("hidden");

    successPage.classList.remove("hidden");

    successMessage.textContent =
        `Your registration as a ${selectedRole} has been completed successfully.`;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =========================================================
   28. BACK BUTTONS
========================================================= */

document.querySelectorAll("[data-back]").forEach(button => {

    button.addEventListener("click", () => {

        const targetStep = Number(button.dataset.back);

        if (targetStep >= 1 && targetStep <= 5) {
            showStep(targetStep);
        }
    });
});


/* =========================================================
   29. INITIALIZE
========================================================= */

showStep(1);
