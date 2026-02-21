// ============================================
// DUMMY DATA
// ============================================

const dummyReports = [
    {
        case: "Cyber Harassment",
        date: "21-02-2026",
        status: "Completed",
        sections: ["IPC 354D", "IT Act 2000 Section 66A"],
    },
    {
        case: "Property Dispute",
        date: "19-02-2026",
        status: "Pending",
        sections: ["Land Revenue Act", "Property Registration Act"],
    },
    {
        case: "Employment Dispute",
        date: "15-02-2026",
        status: "Resolved",
        sections: ["Labour Code, 2023", "Industrial Disputes Act"],
    },
];

const caseAnalysis = {
    "Cyber Harassment": {
        type: "Cyber Harassment",
        section: "IPC Section 354D - Stalking",
        evidence: [
            "Screenshots of harassment messages",
            "Chat logs and conversation history",
            "Harasser's profile URLs and handles",
            "Timestamps of incidents",
        ],
    },
    "Property Dispute": {
        type: "Property Dispute",
        section: "Land Revenue Act",
        evidence: [
            "Property agreement",
            "ID proof documents",
            "Land registry documents",
            "Survey reports",
        ],
    },
    "Employment Issue": {
        type: "Employment Dispute",
        section: "Labour Code, 2023",
        evidence: [
            "Employment contract",
            "Termination letter",
            "Email communications",
            "Performance reviews",
        ],
    },
};

let isLoggedIn = false;
let isDarkMode = false;

// ============================================
// PAGE NAVIGATION
// ============================================

function goToLogin() {
    switchPage("auth-page");
    document.getElementById("login-form").classList.add("active");
    document.getElementById("signup-form").classList.remove("active");
}

function switchPage(pageId) {
    document.querySelectorAll(".page").forEach((page) => {
        page.classList.remove("active");
    });
    document.getElementById(pageId).classList.add("active");
    window.scrollTo(0, 0);
}

function scrollToFeatures() {
    const featuresSection = document.getElementById("features");
    if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: "smooth" });
    }
}

function tryDemo() {
    alert("Demo mode: Try our platform with sample data!");
}

// ============================================
// AUTHENTICATION
// ============================================

function toggleAuthForm() {
    document.getElementById("login-form").classList.toggle("active");
    document.getElementById("signup-form").classList.toggle("active");
}

function handleLogin(event) {
    event.preventDefault();
    isLoggedIn = true;
    switchPage("dashboard-page");
    showNotification("Welcome! You're now logged in.", "success");
}

function handleSignup(event) {
    event.preventDefault();
    isLoggedIn = true;
    switchPage("dashboard-page");
    showNotification("Account created successfully!", "success");
}

// ============================================
// DASHBOARD NAVIGATION
// ============================================

function switchDashboardTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll(".dashboard-tab").forEach((tab) => {
        tab.classList.remove("active");
    });

    // Remove active class from all nav items
    document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.remove("active");
    });

    // Add active class to current tab and nav item
    document.getElementById(`${tabName}-tab`).classList.add("active");
    event.target.closest(".nav-item").classList.add("active");

    // Close sidebar on mobile
    if (window.innerWidth <= 1024) {
        document.querySelector(".sidebar").classList.remove("active");
    }
}

// ============================================
// SIDEBAR TOGGLE
// ============================================

function toggleSidebar() {
    document.querySelector(".sidebar").classList.toggle("active");
}

// ============================================
// DARK MODE
// ============================================

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle("dark-mode");

    // Save preference to localStorage
    localStorage.setItem("darkMode", isDarkMode);

    // Update button text
    const btn = document.querySelector(".dark-mode-toggle");
    btn.textContent = isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode";

    showNotification(
        isDarkMode ? "Dark mode enabled" : "Light mode enabled",
        "info"
    );
}

// Load dark mode preference on page load
window.addEventListener("DOMContentLoaded", () => {
    const savedDarkMode = localStorage.getItem("darkMode");
    if (savedDarkMode === "true") {
        isDarkMode = true;
        document.body.classList.add("dark-mode");
        const btn = document.querySelector(".dark-mode-toggle");
        if (btn) btn.textContent = "☀️ Light Mode";
    }
});

// ============================================
// LEGAL QUERY ANALYSIS
// ============================================

function analyzeQuery(event) {
    event.preventDefault();

    const textarea = document.querySelector(".query-input");
    const query = textarea.value.trim();

    if (!query) {
        showNotification("Please describe your legal issue", "error");
        return;
    }

    // Show loading state
    const btn = document.querySelector(".analyze-btn");
    const spinner = btn.querySelector(".loading-spinner");
    const text = btn.querySelector(".analyze-text");

    text.style.display = "none";
    spinner.style.display = "inline";
    btn.disabled = true;

    // Simulate AI analysis delay
    setTimeout(() => {
        text.style.display = "inline";
        spinner.style.display = "none";
        btn.disabled = false;

        // Determine case type from query
        let caseType = "General Legal Issue";
        let caseKey = "Employment Issue";

        if (
            query.toLowerCase().includes("harassment") ||
            query.toLowerCase().includes("social media")
        ) {
            caseType = "Cyber Harassment";
            caseKey = "Cyber Harassment";
        } else if (
            query.toLowerCase().includes("property") ||
            query.toLowerCase().includes("land")
        ) {
            caseType = "Property Dispute";
            caseKey = "Property Dispute";
        } else if (
            query.toLowerCase().includes("job") ||
            query.toLowerCase().includes("employment")
        ) {
            caseType = "Employment Dispute";
            caseKey = "Employment Issue";
        }

        // Display AI response
        displayAiResponse(caseKey);
        showNotification("Analysis completed successfully!", "success");
    }, 2000);
}

function displayAiResponse(caseKey) {
    const analysis = caseAnalysis[caseKey];
    const responseDiv = document.getElementById("ai-response");

    document.getElementById("case-type").textContent = analysis.type;
    document.getElementById("legal-section").textContent = analysis.section;

    const evidenceList = document.getElementById("evidence-list");
    evidenceList.innerHTML = "";

    analysis.evidence.forEach((item) => {
        const div = document.createElement("div");
        div.className = "evidence-item";
        div.innerHTML = `
            <input type="checkbox">
            <span>${item}</span>
        `;
        evidenceList.appendChild(div);
    });

    responseDiv.style.display = "block";
    responseDiv.scrollIntoView({ behavior: "smooth" });
}

function closeAiResponse() {
    document.getElementById("ai-response").style.display = "none";
}

// ============================================
// VOICE INPUT (UI Only)
// ============================================

function startVoiceInput() {
    showNotification("Voice input feature coming soon!", "info");
    // In a real app, this would use Web Speech API
}

// ============================================
// REPORTS & DOWNLOADS
// ============================================

function downloadReport(reportName) {
    showNotification(`Downloading: ${reportName}.pdf`, "success");
    // In a real app, this would trigger actual file download
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Create style for notification if not exists
    if (!document.getElementById("notification-styles")) {
        const style = document.createElement("style");
        style.id = "notification-styles";
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 0.5rem;
                color: white;
                font-weight: 600;
                animation: slideInRight 0.3s ease-out;
                z-index: 10000;
                max-width: 400px;
                word-wrap: break-word;
            }
            .notification-success {
                background: #10b981;
            }
            .notification-error {
                background: #ef4444;
            }
            .notification-info {
                background: #06b6d4;
            }
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = "slideInRight 0.3s ease-out reverse";
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function toggleNotifications() {
    alert("Notifications panel opened!");
}

// ============================================
// FLOATING CHAT
// ============================================

function openFloatingChat() {
    const chat = document.getElementById("floating-chat");
    chat.classList.toggle("hidden");
    if (!chat.classList.contains("hidden")) {
        const input = chat.querySelector("input");
        input.focus();
    }
}

function closeFloatingChat() {
    document.getElementById("floating-chat").classList.add("hidden");
}

// ============================================
// USER MENU
// ============================================

function toggleUserMenu() {
    // In a real app, this would show a dropdown menu
    showNotification("User menu clicked", "info");
}

// ============================================
// LOGOUT
// ============================================

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        isLoggedIn = false;
        switchPage("landing-page");
        showNotification("You have been logged out", "info");
    }
}

// ============================================
// SETTINGS
// ============================================

function deleteAccount() {
    if (confirm("Are you sure? This action cannot be undone.")) {
        alert("Account deletion requested. In a real app, this would delete your account.");
        logout();
    }
}

// ============================================
// MOBILE MENU HANDLING
// ============================================

function toggleMobileMenu() {
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) {
        navLinks.style.display =
            navLinks.style.display === "flex" ? "none" : "flex";
    }
}

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
    const sidebar = document.querySelector(".sidebar");
    const menuBtn = document.querySelector(".mobile-menu-btn");

    if (sidebar && sidebar.classList.contains("active")) {
        if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
            sidebar.classList.remove("active");
        }
    }
});

// ============================================
// FLOATING CHAT FUNCTIONALITY
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    const chatInput = document.querySelector(".floating-chat-input input");
    const chatSendBtn = document.querySelector(".floating-chat-input button");
    const chatContent = document.querySelector(".floating-chat-content");

    if (chatSendBtn) {
        chatSendBtn.addEventListener("click", sendChatMessage);
        chatInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                sendChatMessage();
            }
        });
    }
});

function sendChatMessage() {
    const input = document.querySelector(".floating-chat-input input");
    const message = input.value.trim();

    if (!message) return;

    const chatContent = document.querySelector(".floating-chat-content");
    const userMsg = document.createElement("div");
    userMsg.className = "chat-message user-message";
    userMsg.innerHTML = `<p>${message}</p>`;
    chatContent.appendChild(userMsg);

    input.value = "";

    // Simulate bot response
    setTimeout(() => {
        const botMsg = document.createElement("div");
        botMsg.className = "chat-message bot-message";
        botMsg.innerHTML = `<p>Thanks for your question! Our team will assist you shortly.</p>`;
        chatContent.appendChild(botMsg);
        chatContent.scrollTop = chatContent.scrollHeight;
    }, 500);

    chatContent.scrollTop = chatContent.scrollHeight;
}

// ============================================
// RESPONSIVE HANDLING
// ============================================

window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
        document.querySelector(".sidebar").classList.remove("active");
    }
});

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Set first nav item as active
    const firstNavItem = document.querySelector(".nav-item");
    if (firstNavItem) {
        firstNavItem.classList.add("active");
    }

    // Initialize floating chat as hidden
    document.getElementById("floating-chat").classList.add("hidden");

    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";

    // Add keyboard shortcuts
    document.addEventListener("keydown", (e) => {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === "k") {
            e.preventDefault();
            const searchInput = document.querySelector(".search-bar input");
            if (searchInput) searchInput.focus();
        }

        // Escape to close floating chat
        if (e.key === "Escape") {
            closeFloatingChat();
        }
    });

    // Animate stat cards on page load
    const statCards = document.querySelectorAll(".stat-card");
    statCards.forEach((card, index) => {
        card.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s both`;
    });
});

// ============================================
// ADVANCED FEATURES
// ============================================

// Typing animation for AI response
function typeText(element, text, speed = 50) {
    let index = 0;
    element.textContent = "";

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Add ripple effect to buttons
document.addEventListener("click", (e) => {
    if (e.target.matches("button")) {
        const ripple = document.createElement("span");
        ripple.style.position = "absolute";
        ripple.style.borderRadius = "50%";
        ripple.style.background = "rgba(255, 255, 255, 0.5)";
        ripple.style.pointerEvents = "none";

        const rect = e.target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = x + "px";
        ripple.style.top = y + "px";
        ripple.style.animation =
            "ripple 0.6s ease-out forwards opacity 0.6s ease-out forwards";

        if (!document.getElementById("ripple-styles")) {
            const style = document.createElement("style");
            style.id = "ripple-styles";
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        e.target.style.position = "relative";
        e.target.style.overflow = "hidden";
        e.target.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }
});

// Save user preferences to localStorage
function savePreferences() {
    const preferences = {
        theme: isDarkMode ? "dark" : "light",
        timestamp: new Date().toISOString(),
    };
    localStorage.setItem("userPreferences", JSON.stringify(preferences));
}

// Load user preferences from localStorage
function loadPreferences() {
    const saved = localStorage.getItem("userPreferences");
    if (saved) {
        const preferences = JSON.parse(saved);
        console.log("Loaded preferences:", preferences);
    }
}

// Call on startup
window.addEventListener("load", () => {
    loadPreferences();
});

// Save preferences on change
window.addEventListener("beforeunload", () => {
    savePreferences();
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add focus visible styling
const style = document.createElement("style");
style.textContent = `
    :focus-visible {
        outline: 2px solid #06b6d4;
        outline-offset: 2px;
    }
    
    .btn:focus-visible,
    input:focus-visible,
    button:focus-visible,
    a:focus-visible {
        outline: 2px solid #06b6d4;
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);

// Add skip to main content link
const skipLink = document.createElement("a");
skipLink.href = "#main-content";
skipLink.textContent = "Skip to main content";
skipLink.style.cssText = `
    position: absolute;
    left: -9999px;
    z-index: 999;
    padding: 1em;
    background-color: #0b1f3a;
    color: white;
`;
skipLink.addEventListener("focus", () => {
    skipLink.style.left = "0";
});
skipLink.addEventListener("blur", () => {
    skipLink.style.left = "-9999px";
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy loading simulation
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    document.querySelectorAll(".feature-card").forEach((card) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.5s ease-out";
        observer.observe(card);
    });
}

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener("error", (e) => {
    console.error("Global error:", e.error);
    // In a real app, send error to logging service
});

// ============================================
// FORM VALIDATION HELPER
// ============================================

function validateForm(formElement) {
    const inputs = formElement.querySelectorAll("input, textarea");
    let isValid = true;

    inputs.forEach((input) => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = "#ef4444";
        } else {
            input.style.borderColor = "";
        }
    });

    return isValid;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format date to readable format
function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

console.log(
    "Justice Bot Frontend loaded successfully! Build version: 1.0.0"
);
