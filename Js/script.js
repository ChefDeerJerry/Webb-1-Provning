
// ACTIVITY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const activityCards = document.querySelectorAll(".activity-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const filter = button.getAttribute("data-filter");

        // Change active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter activities
        activityCards.forEach(function(card) {

            const category = card.getAttribute("data-category");

            if (filter === "all" || filter === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// SAVE SELECTED ACTIVITIES

const activityCheckboxes = document.querySelectorAll(
    ".activity-card input[type='checkbox']"
);

activityCheckboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        let selectedActivities = [];

        activityCheckboxes.forEach(function(item) {

            if (item.checked) {
                selectedActivities.push(item.value);
            }

        });

        localStorage.setItem(
            "selectedActivities",
            JSON.stringify(selectedActivities)
        );

    });

});


// LOAD SELECTED ACTIVITIES ON APPLY PAGE

const applicationCheckboxes = document.querySelectorAll(
    "#application-activities input[type='checkbox']"
);

if (applicationCheckboxes.length > 0) {

    const savedActivities = JSON.parse(
        localStorage.getItem("selectedActivities") || "[]"
    );

    applicationCheckboxes.forEach(function(checkbox) {

        if (savedActivities.includes(checkbox.value)) {
            checkbox.checked = true;
        }

    });

}


// APPLICATION FORM

const applicationForm = document.getElementById("application-form");

if (applicationForm) {

    applicationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const message = document.querySelector(".form-message");

        let selectedActivities = [];

        applicationCheckboxes.forEach(function(checkbox) {

            if (checkbox.checked) {
                selectedActivities.push(checkbox.value);
            }

        });

        if (selectedActivities.length === 0) {
            message.textContent = "Please select at least one activity.";
            return;
        }

        message.textContent =
            "Thank you, " + name + "! Your application is ready.";

        applicationForm.reset();

        localStorage.removeItem("selectedActivities");

    });

}
