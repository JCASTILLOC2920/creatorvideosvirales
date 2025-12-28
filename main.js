/**
 * @file main.js
 * @description This is the main entry point of the application.
 * It initializes the app and sets up event listeners.
 */

import { openMenu, closeMenu, showContent } from './ui.js';
import { promptLinks } from './data.js';

/**
 * Initializes the application.
 * Sets up event listeners and initial state.
 */
function init() {
    // DOM Elements
    const menuBtn = document.getElementById("menu-btn");
    const closeBtn = document.getElementById("close-btn");
    const content = document.getElementById("content");

    // Event Listeners
    menuBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);

    // Set up prompt links
    promptLinks.forEach(linkData => {
        const linkElement = document.getElementById(linkData.id);
        if (linkElement) {
            linkElement.addEventListener("click", (e) => {
                e.preventDefault();
                handleLinkClick(linkData.content, linkData.id);
            });
        }
    });

    // Apply fade-in to initial content
    document.addEventListener('DOMContentLoaded', () => {
        content.classList.add('fade-in');
    });
}

/**
 * Handles the click event on a prompt link.
 * @param {string} newContent - The HTML content to display.
 * @param {string} linkId - The ID of the clicked link.
 */
function handleLinkClick(newContent, linkId) {
    const content = document.getElementById("content");
    content.classList.remove('fade-in');
    setTimeout(() => {
        showContent(newContent, linkId);
    }, 500);
    closeMenu();
}

// Initialize the application
init();