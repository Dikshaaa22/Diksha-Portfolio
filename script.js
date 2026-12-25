// Get the player element
const player = document.getElementById("player");

// Get the game map
const gameMap = document.getElementById("game-map");

// Get all walls
const walls = document.querySelectorAll(".wall");

// Get all danger zones
const hazards = document.querySelectorAll(".hazard");

// Get the lives display
const livesDisplay = document.getElementById("lives");

// Player starting position
const startX = 435;
const startY = 260;

// Player current position
let playerX = startX;
let playerY = startY;

// Movement speed
const speed = 10;

// Number of lives
let lives = 3;

// Game state
let gameOver = false;


// ---------------------------------------
// Check collision with walls
// ---------------------------------------

function isCollidingWithWall(newX, newY) {

    const playerRect = {
        left: newX,
        right: newX + player.offsetWidth,
        top: newY,
        bottom: newY + player.offsetHeight
    };

    for (const wall of walls) {

        const wallRect = {
            left: wall.offsetLeft,
            right: wall.offsetLeft + wall.offsetWidth,
            top: wall.offsetTop,
            bottom: wall.offsetTop + wall.offsetHeight
        };

        if (
            playerRect.right > wallRect.left &&
            playerRect.left < wallRect.right &&
            playerRect.bottom > wallRect.top &&
            playerRect.top < wallRect.bottom
        ) {
            return true;
        }
    }

    return false;
}


// ---------------------------------------
// Check collision with danger zones
// ---------------------------------------

function isCollidingWithHazard(newX, newY) {

    const playerRect = {
        left: newX,
        right: newX + player.offsetWidth,
        top: newY,
        bottom: newY + player.offsetHeight
    };

    for (const hazard of hazards) {

        const hazardRect = {
            left: hazard.offsetLeft,
            right: hazard.offsetLeft + hazard.offsetWidth,
            top: hazard.offsetTop,
            bottom: hazard.offsetTop + hazard.offsetHeight
        };

        if (
            playerRect.right > hazardRect.left &&
            playerRect.left < hazardRect.right &&
            playerRect.bottom > hazardRect.top &&
            playerRect.top < hazardRect.bottom
        ) {
            return true;
        }
    }

    return false;
}


// ---------------------------------------
// Update lives on screen
// ---------------------------------------

function updateLives() {

    livesDisplay.textContent = "❤️".repeat(lives);

}


// ---------------------------------------
// Lose a life
// ---------------------------------------

function loseLife() {

    lives--;

    updateLives();

    // Move player back to starting position
    playerX = startX;
    playerY = startY;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";


    // Check for game over
    if (lives <= 0) {

        gameOver = true;

        showGameOver();
    }
}


// ---------------------------------------
// Show game over screen
// ---------------------------------------

function showGameOver() {

    const gameOverScreen = document.createElement("div");

    gameOverScreen.id = "game-over";

    gameOverScreen.innerHTML = `
        <div id="game-over-box">
            <h2>GAME OVER</h2>

            <p>You ran out of lives!</p>

            <button id="restart-button">
                TRY AGAIN
            </button>
        </div>
    `;

    document.body.appendChild(gameOverScreen);


    // Restart button
    document.getElementById("restart-button")
        .addEventListener("click", restartGame);
}


// ---------------------------------------
// Restart game
// ---------------------------------------

function restartGame() {

    lives = 3;

    gameOver = false;

    playerX = startX;
    playerY = startY;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    updateLives();

    const gameOverScreen = document.getElementById("game-over");

    if (gameOverScreen) {
        gameOverScreen.remove();
    }
}


// ---------------------------------------
// Move player
// ---------------------------------------

function movePlayer(direction) {

    // Don't move after game over
    if (gameOver) {
        return;
    }

    let newX = playerX;
    let newY = playerY;


    // Calculate new position
    if (direction === "up") {
        newY -= speed;
    }

    if (direction === "down") {
        newY += speed;
    }

    if (direction === "left") {
        newX -= speed;
    }

    if (direction === "right") {
        newX += speed;
    }


    // Keep player inside the map
    const maxX = gameMap.clientWidth - player.clientWidth;
    const maxY = gameMap.clientHeight - player.clientHeight;

    newX = Math.max(0, Math.min(newX, maxX));
    newY = Math.max(0, Math.min(newY, maxY));


    // Check walls
    if (isCollidingWithWall(newX, newY)) {
        updateInteractionPrompt();
        return;
    }


    // Check danger zones
    if (isCollidingWithHazard(newX, newY)) {

        loseLife();
        updateInteractionPrompt();

        return;
    }


    // Move player
    playerX = newX;
    playerY = newY;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";


    // Update interaction prompt
    updateInteractionPrompt();
}


// ---------------------------------------
// Keyboard controls
// ---------------------------------------

document.addEventListener("keydown", function (event) {

    if (
        event.key === "ArrowUp" ||
        event.key.toLowerCase() === "w"
    ) {
        movePlayer("up");
    }

    if (
        event.key === "ArrowDown" ||
        event.key.toLowerCase() === "s"
    ) {
        movePlayer("down");
    }

    if (
        event.key === "ArrowLeft" ||
        event.key.toLowerCase() === "a"
    ) {
        movePlayer("left");
    }

    if (
        event.key === "ArrowRight" ||
        event.key.toLowerCase() === "d"
    ) {
        movePlayer("right");
    }

});

// ---------------------------------------
// Portfolio Section Interaction
// ---------------------------------------

const projectsSection =
    document.querySelector(".projects");

const experienceSection =
    document.querySelector(".experience");

const skillsSection =
    document.querySelector(".skills");

const contactSection =
    document.querySelector(".contact");

const interactionPrompt =
    document.getElementById("interaction-prompt");

const projectModal =
    document.getElementById("project-modal");

const experienceModal =
    document.getElementById("experience-modal");

const skillsModal =
    document.getElementById("skills-modal");

const contactModal =
    document.getElementById("contact-modal");

const closeProjects =
    document.getElementById("close-projects");

const closeExperience =
    document.getElementById("close-experience");

const closeSkills =
    document.getElementById("close-skills");

const closeContact =
    document.getElementById("close-contact");


// ---------------------------------------
// Calculate distance to a section
// ---------------------------------------

function getDistanceToSection(section) {

    const playerCenterX =
        playerX + player.offsetWidth / 2;

    const playerCenterY =
        playerY + player.offsetHeight / 2;

    const sectionCenterX =
        section.offsetLeft +
        section.offsetWidth / 2;

    const sectionCenterY =
        section.offsetTop +
        section.offsetHeight / 2;

    const distanceX =
        playerCenterX - sectionCenterX;

    const distanceY =
        playerCenterY - sectionCenterY;

    return Math.sqrt(
        distanceX * distanceX +
        distanceY * distanceY
    );
}


// ---------------------------------------
// Update interaction prompt
// ---------------------------------------

function updateInteractionPrompt() {

    // Hide prompt if game is over
    if (gameOver) {

        interactionPrompt.style.display = "none";

        return;
    }


    const projectDistance =
        getDistanceToSection(projectsSection);

    const experienceDistance =
        getDistanceToSection(experienceSection);

    const skillsDistance =
        getDistanceToSection(skillsSection);

    const contactDistance =
        getDistanceToSection(contactSection);


    // -----------------------------------
    // Near Projects
    // -----------------------------------

    if (projectDistance < 180) {

        interactionPrompt.textContent =
            "Press E to investigate Projects";

        interactionPrompt.style.display = "block";

        interactionPrompt.style.left =
            (projectsSection.offsetLeft + 10) + "px";

        interactionPrompt.style.top =
            (projectsSection.offsetTop + projectsSection.offsetHeight + 10) + "px";

        return;
    }


    // -----------------------------------
    // Near Experience
    // -----------------------------------

    if (experienceDistance < 180) {

        interactionPrompt.textContent =
            "Press E to view Experience";

        interactionPrompt.style.display = "block";

        interactionPrompt.style.left =
            (experienceSection.offsetLeft + 10) + "px";

        interactionPrompt.style.top =
            (
                experienceSection.offsetTop -
                40
            ) + "px";

        return;
    }

    // Near Skills
    if (skillsDistance < 180) {

        interactionPrompt.textContent =
            "Press E to view Skills";

        interactionPrompt.style.display = "block";

        interactionPrompt.style.left =
            (skillsSection.offsetLeft + 10) + "px";

        interactionPrompt.style.top =
            (
                skillsSection.offsetTop +
                skillsSection.offsetHeight +
                10
            ) + "px";

        return;
    }

    // Near Contact
    if (contactDistance < 180) {

        interactionPrompt.textContent =
            "Press E to view Contact";

        interactionPrompt.style.display = "block";

        interactionPrompt.style.left =
            (contactSection.offsetLeft + 10) + "px";

        interactionPrompt.style.top =
            (
                contactSection.offsetTop +
                contactSection.offsetHeight +
                10
            ) + "px";

        return;
    }


    // -----------------------------------
    // Not near any section
    // -----------------------------------

    interactionPrompt.style.display = "none";
}


// ---------------------------------------
// Open Project Lab
// ---------------------------------------

function openProjects() {

    if (
        getDistanceToSection(projectsSection) < 180 &&
        !gameOver
    ) {

        projectModal.style.display = "flex";

        interactionPrompt.style.display = "none";
    }
}


// ---------------------------------------
// Open Experience
// ---------------------------------------

function openExperience() {

    if (
        getDistanceToSection(experienceSection) < 180 &&
        !gameOver
    ) {

        experienceModal.style.display = "flex";

        interactionPrompt.style.display = "none";
    }
}

// ---------------------------------------
// Open Skills
// ---------------------------------------

function openSkills() {

    if (
        getDistanceToSection(skillsSection) < 180 &&
        !gameOver
    ) {

        skillsModal.style.display = "flex";

        interactionPrompt.style.display = "none";
    }
}

// ---------------------------------------
// Open Contact
// ---------------------------------------

function openContact() {

    if (
        getDistanceToSection(contactSection) < 180 &&
        !gameOver
    ) {

        contactModal.style.display = "flex";

        interactionPrompt.style.display = "none";
    }
}


// ---------------------------------------
// Close Project Lab
// ---------------------------------------

if (closeProjects) {

    closeProjects.addEventListener("click", function() {

        projectModal.style.display = "none";

        updateInteractionPrompt();

    });

}


// ---------------------------------------
// Close Experience
// ---------------------------------------

if (closeExperience) {

    closeExperience.addEventListener("click", function() {

        experienceModal.style.display = "none";

        updateInteractionPrompt();

    });

}


// ---------------------------------------
// Close Skills
// ---------------------------------------

if (closeSkills) {

    closeSkills.addEventListener("click", function() {

        skillsModal.style.display = "none";

        updateInteractionPrompt();

    });

}


// ---------------------------------------
// Close Contact
// ---------------------------------------

if (closeContact) {

    closeContact.addEventListener("click", function() {

        contactModal.style.display = "none";

        updateInteractionPrompt();

    });

}

// ---------------------------------------
// Press E to interact
// ---------------------------------------

document.addEventListener("keydown", function(event) {

    // Only respond to the E key
    if (event.key.toLowerCase() !== "e") {
        return;
    }

    console.log("E pressed");

    // Don't interact after game over
    if (gameOver) {
        return;
    }

    const projectDistance =
        getDistanceToSection(projectsSection);

    const experienceDistance =
        getDistanceToSection(experienceSection);

    const skillsDistance =
        getDistanceToSection(skillsSection);

    const contactDistance =
        getDistanceToSection(contactSection);


    // Projects
    if (projectDistance < 180) {

        projectModal.style.display = "flex";

        interactionPrompt.style.display = "none";

        return;
    }


    // Experience
    if (experienceDistance < 180) {

        experienceModal.style.display = "flex";

        interactionPrompt.style.display = "none";

        return;
    }


    // Skills
    if (skillsDistance < 180) {

        skillsModal.style.display = "flex";

        interactionPrompt.style.display = "none";

        return;
    }


    // Contact
    if (contactDistance < 180) {

        contactModal.style.display = "flex";

        interactionPrompt.style.display = "none";

        return;
    }

});


// ---------------------------------------
// Run once when page loads
// ---------------------------------------

updateInteractionPrompt();

// ---------------------------------------
// Project Lab navigation
// ---------------------------------------

function showProjectDetails() {

    document.getElementById("project-list").style.display = "none";

    document.getElementById("project-details").style.display = "block";
}


function showProjectList() {

    document.getElementById("project-details").style.display = "none";

    document.getElementById("project-list").style.display = "block";
}

/* =========================================
   PORTFOLIO / GAME MODE SWITCHING
========================================= */

const portfolioContainer = document.getElementById("portfolio-container");
const gameMode = document.getElementById("game-mode");

const enterGameButton = document.getElementById("enter-game");
const footerGameButton = document.getElementById("footer-game-button");
const backToPortfolioButton = document.getElementById("back-to-portfolio");


function openGameMode() {

    portfolioContainer.style.display = "none";
    gameMode.style.display = "block";

}


function openPortfolioMode() {

    gameMode.style.display = "none";
    portfolioContainer.style.display = "block";

}


enterGameButton.addEventListener("click", openGameMode);

footerGameButton.addEventListener("click", openGameMode);

backToPortfolioButton.addEventListener("click", openPortfolioMode);

/* =========================================
   HERO INTERACTIVE TEXT
========================================= */

const changingWord = document.getElementById("changing-word");

const heroWords = [
    "models",
    "insights",
    "solutions",
    "dashboards",
    "data stories"
];

let heroWordIndex = 0;

setInterval(() => {

    changingWord.classList.add("word-changing");

    setTimeout(() => {

        heroWordIndex =
            (heroWordIndex + 1) % heroWords.length;

        changingWord.textContent =
            heroWords[heroWordIndex];

        changingWord.classList.remove("word-changing");

    }, 300);

}, 2500);

/* =========================================
   EXPERIENCE EXPAND / COLLAPSE
========================================= */

function toggleExperience(button) {

    const extraDetails =
        button.nextElementSibling;

    const icon =
        button.querySelector(".expand-icon");

    const isOpen =
        extraDetails.style.display === "block";


    if (isOpen) {

        extraDetails.style.display = "none";

        icon.textContent = "+";

        button.querySelector("span").textContent =
            "View Role Details";

    } else {

        extraDetails.style.display = "block";

        icon.textContent = "−";

        button.querySelector("span").textContent =
            "Hide Role Details";

    }

}

/* =========================================
   PROJECT CASE STUDIES
========================================= */

const projectCaseStudies = {

    mortgage: {

        category: "MACHINE LEARNING",

        title: "Mortgage Fraud Detection & Credit Risk Management",

        intro:
            "A personal machine learning project focused on identifying suspicious mortgage applications and supporting credit risk assessment.",

        problem:
            "The goal was to build a data-driven system capable of identifying patterns associated with fraudulent mortgage applications while supporting risk-based decision making.",

        approach:
            "The project followed an end-to-end machine learning workflow covering exploratory analysis, feature engineering, model development, evaluation and deployment.",

        work: [
            "Performed exploratory data analysis to identify fraud patterns and important risk indicators.",
            "Performed missing-value treatment, outlier handling, encoding, scaling, binning and feature construction.",
            "Built and evaluated Logistic Regression, Random Forest, XGBoost and LightGBM models.",
            "Evaluated models using ROC-AUC, Precision, Recall, F1-Score and PR-AUC.",
            "Developed a Flask-based application for real-time fraud prediction."
        ],

        outcome:
            "Created an end-to-end fraud prediction workflow that connected data preparation, machine learning and real-time prediction through a web application.",

        tech: [
            "Python",
            "Pandas",
            "NumPy",
            "Scikit-learn",
            "XGBoost",
            "LightGBM",
            "Matplotlib",
            "Seaborn",
            "Flask",
            "REST API"
        ]

    },


    goldloan: {

        category: "PREDICTIVE ANALYTICS",

        title: "Gold Loan Cross-Sell Model",

        intro:
            "A predictive analytics solution designed to identify customers with a higher likelihood of taking a gold loan.",

        problem:
            "The objective was to improve customer targeting by identifying customers who were more likely to respond positively to gold loan campaigns.",

        approach:
            "Historical customer behavior and product usage data were transformed into analytical features and used to develop a predictive classification model.",

        work: [
            "Performed data extraction and ETL using SQL and Python.",
            "Cleaned and transformed large customer-level datasets.",
            "Engineered domain-specific features based on customer behavior and product usage.",
            "Developed a Logistic Regression model for customer propensity scoring.",
            "Supported campaign targeting using model-driven customer prioritization."
        ],

        outcome:
            "The model supported improved campaign targeting and contributed to an increase in BAU conversion from 74% to 87%.",

        tech: [
            "Python",
            "SQL",
            "Pandas",
            "Logistic Regression",
            "Feature Engineering",
            "Predictive Analytics"
        ]

    },


    smbfraud: {

        category: "FRAUD ANALYTICS",

        title: "SMB Fraud Detection",

        intro:
            "A fraud analytics and machine learning solution designed to identify high-risk SMB orders and support proactive fraud review.",

        problem:
            "The objective was to identify potentially fraudulent SMB customers placing bulk mobile device orders on credit and subsequently defaulting on repayments.",

        approach:
            "The solution combined behavioral, order-level and network-related signals to create a risk-based view of potentially fraudulent orders.",

        work: [
            "Engineered 100+ features covering business profiles, order behavior, order velocity and network linkage variables.",
            "Created new analytical features from raw data to capture additional fraud-related signals.",
            "Built and evaluated XGBoost and Random Forest models.",
            "Developed risk segmentation to differentiate higher-risk and lower-risk orders.",
            "Supported prioritization of high-risk orders for manual review."
        ],

        outcome:
            "Supported proactive fraud identification and review prioritization while helping balance fraud-risk detection with genuine customer approvals.",

        tech: [
            "Python",
            "SQL",
            "XGBoost",
            "Random Forest",
            "Feature Engineering",
            "Fraud Analytics",
            "Risk Segmentation"
        ]

    },


    dashboards: {

        category: "DATA VISUALIZATION",

        title: "Automated Fraud Loss Dashboards",

        intro:
            "A dashboard automation initiative focused on improving fraud-loss monitoring and recurring reporting.",

        problem:
            "Fraud-loss information across multiple categories required consistent monitoring and recurring analysis. The goal was to make this information easier to access and reduce manual reporting effort.",

        approach:
            "Data was transformed into analytical views and presented through automated Tableau dashboards designed for trend monitoring and business review.",

        work: [
            "Developed Tableau dashboards for Device Fraud, International Roaming (IR) Fraud and International Long Distance (ILD) Fraud.",
            "Designed dashboard logic to monitor fraud-loss trends and high-risk segments.",
            "Created analytical views to support fraud investigations and recurring business reviews.",
            "Automated recurring reporting workflows and reduced manual consolidation.",
            "Focused dashboards on clear and actionable fraud-loss monitoring."
        ],

        outcome:
            "Improved accessibility and consistency of fraud-loss reporting while reducing manual effort involved in recurring analysis.",

        tech: [
            "Tableau",
            "Redshift",
            "Data Visualization",
            "Fraud Analytics",
            "Dashboard Automation"
        ]

    }

};


/* =========================================
   OPEN CASE STUDY
========================================= */

function openCaseStudy(projectName) {

    const project =
        projectCaseStudies[projectName];

    if (!project) {
        return;
    }


    document.getElementById("case-study-category").textContent =
        project.category;


    document.getElementById("case-study-title").textContent =
        project.title;


    document.getElementById("case-study-intro").textContent =
        project.intro;


    document.getElementById("case-study-problem").textContent =
        project.problem;


    document.getElementById("case-study-approach").textContent =
        project.approach;


    document.getElementById("case-study-outcome").textContent =
        project.outcome;


    /* WORK */

    const workContainer =
        document.getElementById("case-study-work");

    workContainer.innerHTML = "";


    const workList =
        document.createElement("ul");

    workList.className =
        "case-study-list";


    project.work.forEach(item => {

        const listItem =
            document.createElement("li");

        listItem.textContent =
            item;

        workList.appendChild(listItem);

    });


    workContainer.appendChild(workList);


    /* TECH */

    const techContainer =
        document.getElementById("case-study-tech");

    techContainer.innerHTML = "";


    project.tech.forEach(technology => {

        const tag =
            document.createElement("span");

        tag.textContent =
            technology;

        techContainer.appendChild(tag);

    });


    /* OPEN MODAL */

    document
        .getElementById("case-study-modal")
        .classList.add("active");


    document.body.style.overflow =
        "hidden";

}


/* =========================================
   CLOSE CASE STUDY
========================================= */

function closeCaseStudy() {

    document
        .getElementById("case-study-modal")
        .classList.remove("active");


    document.body.style.overflow =
        "";
}


/* =========================================
   CLOSE WHEN CLICKING OUTSIDE
========================================= */

document
    .getElementById("case-study-modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeCaseStudy();

        }

    });


/* =========================================
   CLOSE WITH ESCAPE
========================================= */

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        document
            .getElementById("case-study-modal")
            .classList.contains("active")
    ) {

        closeCaseStudy();

    }

});

/* =========================================
   SKILLS FILTER
========================================= */

const skillFilters =
    document.querySelectorAll(".skill-filter");

const skillItems =
    document.querySelectorAll(".skill-item");


skillFilters.forEach(filter => {

    filter.addEventListener("click", function() {

        /* Remove active state */

        skillFilters.forEach(item => {

            item.classList.remove("active");

        });


        /* Add active state */

        this.classList.add("active");


        const selectedCategory =
            this.dataset.category;


        /* Filter skills */

        skillItems.forEach(skill => {

            const skillCategory =
                skill.dataset.category;


            if (
                selectedCategory === "all" ||
                skillCategory === selectedCategory
            ) {

                skill.classList.remove(
                    "skill-hidden"
                );

            } else {

                skill.classList.add(
                    "skill-hidden"
                );

            }

        });

    });

});