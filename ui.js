/**
 * @file ui.js
 * @description This file contains the UI logic for the application.
 */

// DOM Elements
const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeBtn = document.getElementById("close-btn");
const content = document.getElementById("content");

/**
 * Opens the side menu.
 */
function openMenu() {
    sideMenu.style.width = "300px";
    menuBtn.classList.add("rotate");
    sideMenu.setAttribute("aria-hidden", "false");
}

/**
 * Closes the side menu.
 */
function closeMenu() {
    sideMenu.style.width = "0";
    menuBtn.classList.remove("rotate");
    sideMenu.setAttribute("aria-hidden", "true");
}

/**
 * Displays the content and sets the active link.
 * @param {string} newContent - The HTML content to display.
 * @param {string} linkId - The ID of the link to set as active.
 */
function showContent(newContent, linkId) {
    content.innerHTML = newContent;
    content.classList.add('fade-in');
    setActiveLink(linkId);
}

/**
 * Sets the active class on a menu link.
 * @param {string} linkId - The ID of the link to set as active.
 */
function setActiveLink(linkId) {
    const links = document.querySelectorAll('.side-menu a');
    links.forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.getElementById(linkId);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}