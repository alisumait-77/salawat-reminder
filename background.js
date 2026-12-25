// Update the reminder alarm
function updateAlarm() {

    chrome.storage.local.get(
        ["remindersEnabled", "reminderInterval"],
        function (data) {

            if (data.remindersEnabled) {

                const interval = data.reminderInterval || 15;

                chrome.alarms.create("salawatReminder", {
                    delayInMinutes: interval,
                    periodInMinutes: interval
                });

            } else {

                chrome.alarms.clear("salawatReminder");

            }

        }
    );

}

// Listen for changes in settings
chrome.storage.onChanged.addListener(function (changes, area) {

    if (area === "local") {
        updateAlarm();
    }

});

// Check when Chrome starts
chrome.runtime.onStartup.addListener(updateAlarm);

// Check when the extension is installed
chrome.runtime.onInstalled.addListener(updateAlarm);

// Listen for reminder alarms
chrome.alarms.onAlarm.addListener(function (alarm) {

    if (alarm.name === "salawatReminder") {

        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "Salawat Reminder ﷺ",
            message: "اللهم صلِّ وسلم على نبينا محمد ﷺ"
        });

    }

});
