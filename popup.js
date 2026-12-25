// Get the HTML elements
const toggleButton = document.getElementById("reminder-toggle");
const intervalSelect = document.getElementById("interval");

// Load saved settings
chrome.storage.local.get(
    {
        remindersEnabled: false,
        reminderInterval: 15
    },
    function (data) {

        remindersEnabled = data.remindersEnabled;
        intervalSelect.value = data.reminderInterval;

        updateButton();
    }
);

// Current reminder state
let remindersEnabled = false;

// Update button appearance
function updateButton() {

    if (remindersEnabled) {
        toggleButton.textContent = "ON";
        toggleButton.style.backgroundColor = "#245642";
    } else {
        toggleButton.textContent = "OFF";
        toggleButton.style.backgroundColor = "#999999";
    }

}

// Listen for button clicks
toggleButton.addEventListener("click", function () {

    remindersEnabled = !remindersEnabled;

    chrome.storage.local.set({
        remindersEnabled: remindersEnabled
    });

    updateButton();

});

// Listen for interval changes
intervalSelect.addEventListener("change", function () {

    chrome.storage.local.set({
        reminderInterval: Number(intervalSelect.value)
    });

});
