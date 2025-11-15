// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.style.display =
        navLinks.style.display === "flex" ? "none" : "flex";
});

// SERVICES DATA
const services = [
    {
        icon: "satellite",
        title: "Remote Sensing",
        desc: "Extract insights from aerial and satellite imagery."
    },
    {
        icon: "map",
        title: "Mapping & Cartography",
        desc: "High-quality custom maps for research and industry."
    },
    {
        icon: "database",
        title: "Data Engineering",
        desc: "Process and automate geospatial workflows."
    },
];

const projects = [
    {
        icon: "terrain",
        title: "Land Classification System",
        desc: "AI-powered classification for environmental agencies."
    },
    {
        icon: "building",
        title: "Urban Heat Mapping",
        desc: "Satellite-based heat monitoring for smart cities."
    }
];

// Render services
const servicesList = document.getElementById("servicesList");
services.forEach(s => {
    servicesList.innerHTML += `
        <div class="service-card">
            <i data-lucide="${s.icon}"></i>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
        </div>
    `;
});

// Render projects
const projectsList = document.getElementById("projectsList");
projects.forEach(p => {
    projectsList.innerHTML += `
        <div class="project-card">
            <i data-lucide="${p.icon}"></i>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
        </div>
    `;
});

// Contact form
const sendMessage = document.getElementById("sendMessage");
const successBox = document.getElementById("successBox");

sendMessage.addEventListener("click", () => {
    successBox.classList.remove("hidden");
    lucide.createIcons();
});
