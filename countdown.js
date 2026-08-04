"use strict";

let timer = null;

const $ = selector => document.querySelector(selector);

const stopTimer = () => {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
};

const calculateCountdown = () => {
    const eventName = $("#event").value.trim();
    const eventDate = $("#date").value;
    const message = $("#message");

    if (!eventName || !eventDate) {
        message.textContent = "Please enter both an event name and a date.";
        return;
    }

    const now = new Date();
    const targetDate = new Date(`${eventDate}T00:00:00`);

    if (targetDate <= now) {
        message.textContent = "Please enter a date in the future.";
        return;
    }

    stopTimer();

    const updateTimer = () => {
        const currentTime = new Date();
        let seconds = Math.floor((targetDate - currentTime) / 1000);

        if (seconds <= 0) {
            stopTimer();
            message.textContent = `Hooray! ${eventName} has arrived!`;
            return;
        }

        const days = Math.floor(seconds / 86400);
        seconds %= 86400;

        const hours = Math.floor(seconds / 3600);
        seconds %= 3600;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        message.textContent = `${days} days, ${hours} hours, ${minutes} minutes, and ${remainingSeconds} seconds until ${eventName}.`;
    };

    updateTimer();
    timer = window.setInterval(updateTimer, 1000);
};

document.addEventListener("DOMContentLoaded", () => {
    $("#countdown").addEventListener("click", calculateCountdown);
});
