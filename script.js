// --- 1. HERO SECTION TYPING ANIMATION ---
const phrases = [
    "Electronics & Communication Engineer",
    "Video Game Developer",
    "Cloud Engineer (AWS & Terraform)",
    "Linux & Git Specialist",
    "Robotics & Embedded Systems Developer"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 80;
const eraseSpeed = 40;
const delayBetweenPhrases = 2000;

function typeEffect() {
    const textElement = document.getElementById("typing-text");
    if (!textElement) return;

    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let currentSpeed = isDeleting ? eraseSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
        currentSpeed = delayBetweenPhrases;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        currentSpeed = 500;
    }

    setTimeout(typeEffect, currentSpeed);
}

// --- 2. TERMINAL SECTION TYPING ANIMATION ---
const commandText = "cat about_me.txt";
let cmdIndex = 0;
const cmdTypingSpeed = 200;
let hasTyped = false;

function typeCommand() {
    if (hasTyped) return;

    const cmdTextElement = document.getElementById("cmd-text");
    const termCursor = document.getElementById("term-cursor");
    const cmdOutput = document.getElementById("cmd-output");

    if (!cmdTextElement || !termCursor || !cmdOutput) return;

    if (cmdIndex < commandText.length) {
        cmdTextElement.textContent += commandText.charAt(cmdIndex);
        cmdIndex++;
        setTimeout(typeCommand, cmdTypingSpeed);
    } else {
        hasTyped = true;
        termCursor.style.display = "none";
        setTimeout(() => {
            cmdOutput.style.display = "block";
        }, 150);
    }
}

// --- 3. PROJECTS TERMINAL EXPLORER LOGIC ---
const projectData = {
    rover: {
        title: "ROS2 Autonomous Mobile Security Rover",
        tags: ["ROS2", "Raspberry Pi", "ESP32", "Python", "C++"],
        description: "Autonomous security rover designed for proactive intrusion detection, continuous patrol, and event-driven threat response. Integrates LiDAR-based SLAM, Nav2 autonomous navigation, mmWave human detection, environmental sensing, and distributed wireless perimeter nodes into a unified security platform.",
        features: [
            "Built a ROS 2 autonomous navigation stack using SLAM Toolbox + Nav2 for mapping, localization, path planning, and obstacle avoidance.",
            "Implemented a Raspberry Pi + ESP32 distributed architecture, separating high-level autonomy from real-time motor control and sensor acquisition.",
            "Developed a dual-layer security system where remote ESP32 WSN nodes can trigger the rover to autonomously navigate to the intrusion location for visual verification.",
            "Integrated RPLIDAR, LD2420 mmWave radar, IMU, MQ-135, DHT11, and camera for navigation, intrusion detection, and environmental monitoring.",
            "Developed a mobile-responsive web dashboard with live video, SLAM map visualization, telemetry, alerts, operational modes, and manual teleoperation.",
            "Validated the system through Gazebo simulation and physical deployment, including autonomous patrol, dynamic obstacle avoidance, and remote intrusion-response scenarios."
        ],
        image: "assets/rover.jpeg"
    },
    videogame: {
        title: "Custom Action RPG / Indie Game Project",
        tags: ["Game Dev", "C#", "System Architecture"],
        description: "Custom game project designed with focus on mechanics, player movement physics, and optimized resource rendering.",
        features: [
            "Implemented state machines for responsive player inputs.",
            "Custom level design and dynamic lighting systems."
        ],
        image: ""
    },
    fpga: {
        title: "FPGA & SystemVerilog Digital Logic Design",
        tags: ["SystemVerilog", "FPGA", "Verilog", "Digital Design"],
        description: "Hardware description design and simulation of hardware modules, state machines, and customized custom shaft/register interfaces.",
        features: [
            "Wrote synthesis-ready SystemVerilog logic modules.",
            "Simulated waveforms and timing verification."
        ],
        image: ""
    },
    cloud: {
        title: "Serverless AWS Cloud Portfolio & Pipeline",
        tags: ["AWS S3", "Lambda", "Terraform", "GitHub Actions"],
        description: "Infrastructure as Code portfolio hosted serverlessly on AWS with automated CI/CD deployment pipelines.",
        features: [
            "Terraform managed S3, CloudFront, and DynamoDB.",
            "Python Lambda function powering live visitor telemetry."
        ],
        image: ""
    }
};

function displayProject(projectKey) {
    const outputContainer = document.getElementById("project-output");
    const terminalBody = document.getElementById("project-terminal-body");
    const data = projectData[projectKey];
    if (!outputContainer || !data || !terminalBody) return;

    // Remove active blinking cursor line from previous output
    const previousCursorLine = outputContainer.querySelector(".active-cursor-line");
    if (previousCursorLine) {
        previousCursorLine.remove();
    }

    let newEntryHTML = `
    <div class="terminal-log-entry" style="margin-bottom: 25px;">
    <p class="prompt">Arman@node-01:~/projects$ ./inspect.sh ${projectKey}.project</p>
    <br>
    <h3 class="project-title-print">[ ${data.title} ]</h3>
    <div>
    ${data.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
    </div>
    <p>> <strong>STATUS:</strong> DEPLOYED / ACTIVE</p>
    <p>> <strong>SUMMARY:</strong> ${data.description}</p>
    <br>
    <p>> <strong>KEY HIGHLIGHTS:</strong></p>
    <ul>
    ${data.features.map(feat => `<li style="margin-left: 20px;">- ${feat}</li>`).join('')}
    </ul>
    `;

    if (data.image) {
        newEntryHTML += `<br><img src="${data.image}" alt="${data.title}" class="project-img-preview">`;
    }

    newEntryHTML += `</div>`;

    // Append output
    outputContainer.insertAdjacentHTML("beforeend", newEntryHTML);

    // Append active cursor line at bottom
    const activeCursorHTML = `
    <div class="active-cursor-line" style="margin-top: 15px;">
    <p><span class="prompt">Arman@node-01:~/projects$</span> <span class="blinking-cursor">_</span></p>
    </div>
    `;
    outputContainer.insertAdjacentHTML("beforeend", activeCursorHTML);

    // Scroll to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

function clearTerminal() {
    const outputContainer = document.getElementById("project-output");
    if (outputContainer) {
        outputContainer.innerHTML = `
        <div class="active-cursor-line">
            <p><span class="prompt">Arman@node-01:~/projects$</span> <span class="blinking-cursor">_</span></p>
        </div>
        `;
    }
}


// --- 4. AWS API GATEWAY CONNECTION ---
// Single-stroke digit paths (viewBox 0 0 40 64)
const DIGIT_PATHS = {
    "0": "M20 8 A12 24.5 0 0 1 20 57 A12 24.5 0 0 1 20 8 Z",
    "1": "M11 18 L22 8 L22 57",
    "2": "M9 19 A11 11 0 0 1 31 19 C31 31 9 42 9 57 L32 57",
    "3": "M9 15 C10 5 31 5 31 18 C31 27 25 30 17 30 C26 30 32 34 32 43 C32 56 11 59 8 47",
    "4": "M25 57 L25 8 L7 40 L33 40",
    "5": "M30 9 L12 9 L10 29 C13 26 17 25 21 25 C28 25 32 31 32 41 C32 51 27 57 19 57 C13 57 9 54 8 48",
    "6": "M29 10 C16 10 8 22 8 40 C8 52 12 57 20 57 C28 57 32 51 32 43 C32 35 27 30 20 30 C13 30 8 35 8 41",
    "7": "M8 9 L32 9 L16 57",
    "8": "M20 31 C11 31 9 26 9 19 C9 12 13 8 20 8 C27 8 31 12 31 19 C31 26 29 31 20 31 C10 31 8 37 8 44 C8 52 12 57 20 57 C28 57 32 52 32 44 C32 37 30 31 20 31 Z",
    "9": "M11 55 C24 55 32 43 32 25 C32 13 28 8 20 8 C12 8 8 14 8 22 C8 30 13 35 20 35 C27 35 32 30 32 24"
};

const HALO_LAYERS = 14; // try anything from 10 to 20

function haloPaths(d) {
    let out = "";
    for (let i = HALO_LAYERS - 1; i >= 0; i--) {   // widest first, tightest on top
        const t = i / (HALO_LAYERS - 1);            // 0 = near core, 1 = outermost
        const width = (12 + t * 36).toFixed(1);     // 12 -> 48
        const alpha = (0.075 - t * 0.045).toFixed(3);
        const g = Math.round(180 - t * 80);         // yellow-orange -> deep orange
        const b = Math.round(40 - t * 40);
        out += `<path class="spark" d="${d}" pathLength="100" style="stroke:rgba(255,${g},${b},${alpha});stroke-width:${width}"/>`;
    }
    return out;
}

function renderElectricDigits(el, value) {
    el.innerHTML = value.toLocaleString("en-US").split("").map(ch => {
        if (ch === ",") {
            return `<svg class="visitor-digit comma" viewBox="0 0 14 64" aria-hidden="true">
                <path class="trace-base" d="M7 54 L4 63" pathLength="100"/>
            </svg>`;
        }
        const d = DIGIT_PATHS[ch];
        return `<svg class="visitor-digit" viewBox="0 0 40 64" aria-hidden="true">
            <path class="trace-base" d="${d}" pathLength="100"/>
            ${haloPaths(d)}
            <path class="spark core" d="${d}" pathLength="100"/>
        </svg>`;
    }).join("");
    el.setAttribute("aria-label", value.toLocaleString("en-US") + " visitors");
}
const API_URL = "https://h4lbvqpbwb.execute-api.ap-south-2.amazonaws.com/visitors";

async function testBackend() {
    const countElement = document.getElementById("visitor-count");
    const statusElement = document.getElementById("visitor-status");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!Number.isFinite(Number(data.visitors))) {
            throw new Error("Invalid visitor count received");
        }

        const finalCount = Number(data.visitors);

        // Animate the counter from zero to the returned value
        const duration = 1200;
        const startTime = performance.now();

        function animateCount(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.round(finalCount * easedProgress);

            if (progress < 1) {
                countElement.textContent = currentCount.toLocaleString("en-US");
                requestAnimationFrame(animateCount);
            } else {
                renderElectricDigits(countElement, finalCount);
            }
        }

        requestAnimationFrame(animateCount);

        statusElement.textContent = "[ LIVE · AWS SERVERLESS ]";
        statusElement.classList.add("online");

        console.log("AWS Backend Connected!");
        console.log("Backend response:", data);

    } catch (error) {
        console.error("AWS API connection failed:", error);

        countElement.textContent = "---";
        statusElement.textContent = "[ BACKEND OFFLINE ]";
        statusElement.classList.add("error");
    }
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    testBackend();

    const introSection = document.querySelector(".intro-section");
    if (introSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasTyped) {
                    typeCommand();
                }
            });
        }, { threshold: 0.1 });

        observer.observe(introSection);
    }

    // Handle project clicks and clear action
    const items = document.querySelectorAll(".project-item");
    items.forEach(item => {
        item.addEventListener("click", () => {
            const action = item.getAttribute("data-action");
            const projectKey = item.getAttribute("data-project");

            if (action === "clear") {
                clearTerminal();
            } else if (projectKey) {
                items.forEach(i => {
                    if (!i.classList.contains("clear-action")) {
                        i.classList.remove("active");
                    }
                });
                item.classList.add("active");
                displayProject(projectKey);
            }
        });
    });

    // Default load first project
    displayProject("rover");
});
