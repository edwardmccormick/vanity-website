"use strict";


function copyThis() {
    this.select();
    this.setSelectionRange(0, 99999); // For mobile devices
    navigator.clipboard.writeText(this.value)
}

const CONTACT_EMAIL = "ted@mccormickhub.com";

async function copyEmail(button) {
    const tooltip = button.querySelector(".tooltiptext");
    try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        tooltip.textContent = `Copied ${CONTACT_EMAIL}!`;
    } catch {
        tooltip.textContent = `Couldn't copy - it's ${CONTACT_EMAIL}`;
    }
}

function outFunc(x) {
    x.querySelectorAll(':scope > .tooltiptext')[0].innerHTML = "Copy to clipboard";
}