const articles = [
  {
    "id": 1,
    "title": "Account Access Troubleshooting",
    "category": "Account & Access",
    "keywords": [
      "login",
      "password"
    ],
    "steps": [
      "Confirm the reported symptoms and affected application.",
      "Follow the organization\u2019s approved identity verification and account recovery process.",
      "Ask the user to confirm access has been restored.",
      "Document the outcome without recording credentials."
    ]
  },
  {
    "id": 2,
    "title": "Locked Account Assistance",
    "category": "Account & Access",
    "keywords": [
      "locked",
      "unlock"
    ],
    "steps": [
      "Confirm the error message.",
      "Refer the request to authorized identity support using approved procedures.",
      "Confirm resolution and document the outcome."
    ]
  },
  {
    "id": 3,
    "title": "Network Connectivity",
    "category": "Connectivity",
    "keywords": [
      "wifi",
      "network",
      "vpn"
    ],
    "steps": [
      "Check whether other applications are affected.",
      "Confirm the device is connected to an approved network.",
      "Record error messages and escalate persistent issues."
    ]
  },
  {
    "id": 4,
    "title": "Application Troubleshooting",
    "category": "Applications",
    "keywords": [
      "software",
      "error"
    ],
    "steps": [
      "Identify the affected application and version.",
      "Record the error and steps to reproduce it.",
      "Check approved documentation and escalate if needed."
    ]
  },
  {
    "id": 5,
    "title": "Incident or Service Request",
    "category": "Ticket Management",
    "keywords": [
      "incident",
      "request"
    ],
    "steps": [
      "Identify whether an existing service is disrupted or a new service is requested.",
      "Select the appropriate ticket type.",
      "Record the impact and route to the appropriate team."
    ]
  },
  {
    "id": 6,
    "title": "Logging an IT Incident",
    "category": "Ticket Management",
    "keywords": [
      "ticket",
      "notes"
    ],
    "steps": [
      "Summarize the reported issue.",
      "Record impact and troubleshooting steps.",
      "Document the outcome and next action."
    ]
  }
];



const searchInput = document.getElementById("search");
const articleList = document.getElementById("article-list");
const articleDetail = document.getElementById("article-detail");
const backButton = document.getElementById("back-to-articles");

function displayArticles(query = "") {
  articleList.replaceChildren();

  const filtered = articles.filter(article => {
    const searchableText = [
      article.title,
      article.category,
      ...article.keywords,
      ...article.steps
    ].join(" ").toLowerCase();

    return searchableText.includes(query.toLowerCase());
  });

  if (!filtered.length) {
    articleList.textContent = "No matching articles found.";
    return;
  }

  filtered.forEach(article => {
    const button = document.createElement("button");
    button.className = "article-card";
    button.type = "button";

    const title = document.createElement("strong");
    title.textContent = article.title;

    const category = document.createElement("span");
    category.textContent = article.category;

    button.append(title, category);
    button.addEventListener("click", () => openArticle(article));

    articleList.appendChild(button);
  });
}

function openArticle(article) {
  articleList.hidden = true;
  articleDetail.hidden = false;

  document.getElementById("article-title").textContent = article.title;
  document.getElementById("article-category").textContent =
    `Category: ${article.category}`;

  const stepsContainer = document.getElementById("article-steps");
  const stepList = document.createElement("ol");

  article.steps.forEach(step => {
    const item = document.createElement("li");
    item.textContent = step;
    stepList.appendChild(item);
  });

  stepsContainer.replaceChildren(stepList);

  if (article.title === "Logging an IT Incident") {
    const template = `Troubleshooting Steps:
[Insert steps attempted here]

Computer Name: [Computer Name]
Contact: [Approved contact reference]
Additional notes: [Important findings]`;

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Copy Work Notes Template";

    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(template);
        copyButton.textContent = "Copied!";
      } catch (error) {
        copyButton.textContent = "Copy failed";
        console.error("Clipboard error:", error);
      }
    });

    stepsContainer.appendChild(copyButton);
  }

  articleDetail.scrollIntoView({ behavior: "smooth" });
}

backButton.addEventListener("click", () => {
  articleDetail.hidden = true;
  articleList.hidden = false;
});

// SUPPORT TEAM DIRECTORY

const supportTeams = [
  {
    "name": "Identity Support",
    "description": "Account access and approved recovery requests."
  },
  {
    "name": "Endpoint Support",
    "description": "Workstation and peripheral troubleshooting."
  },
  {
    "name": "Network Services",
    "description": "Connectivity and remote access issues."
  },
  {
    "name": "Application Support",
    "description": "Business software incidents."
  },
  {
    "name": "Security Operations",
    "description": "Suspicious activity and security incident referrals."
  },
  {
    "name": "Service Desk",
    "description": "Initial triage and general support."
  }
];

const teamList = document.getElementById("team-list");

function displayTeams(query = "") {
  teamList.replaceChildren();

  const matches = supportTeams.filter(team =>
    `${team.name} ${team.description}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  matches.forEach(team => {
    const card = document.createElement("div");
    card.className = "entry";

    const title = document.createElement("h3");
    title.textContent = team.name;

    const description = document.createElement("p");
    description.textContent = team.description;

    card.append(title, description);
    teamList.appendChild(card);
  });

  if (!matches.length) {
    teamList.textContent = "No matching teams found.";
  }
}

// FACILITY & REGION LOOKUP

const facilities = [];

function addFacilities(region, type, names) {
  names.forEach(name => {
    facilities.push({ name, region, type });
  });
}

// Fictional demonstration locations
addFacilities("Headquarters", "Central Office", ["Demo HQ - 001"]);
addFacilities("Region 1", "Office", ["Demo Office 101", "Demo Office 102"]);
addFacilities("Region 1", "Operations", ["Demo Operations 103"]);
addFacilities("Region 2", "Office", ["Demo Office 201", "Demo Office 202"]);
addFacilities("Region 2", "Operations", ["Demo Operations 203"]);
addFacilities("Region 3", "Office", ["Demo Office 301", "Demo Office 302"]);
addFacilities("Region 3", "Operations", ["Demo Operations 303"]);
addFacilities("Region 4", "Office", ["Demo Office 401", "Demo Office 402"]);
addFacilities("Region 4", "Operations", ["Demo Operations 403"]);
const facilitySearch = document.getElementById("facility-search");
const regionFilter = document.getElementById("region-filter");
const typeFilter = document.getElementById("type-filter");
const facilityList = document.getElementById("facility-list");
const facilityCount = document.getElementById("facility-count");

function displayFacilities() {
  const query = facilitySearch.value.toLowerCase().trim();
  const globalQuery = searchInput.value.toLowerCase().trim();
  const region = regionFilter.value;
  const type = typeFilter.value;

  const matches = facilities.filter(facility => {
    const matchesSearch =
      `${facility.name} ${facility.region} ${facility.type}`
        .toLowerCase()
        .includes(query);

    return matchesSearch && `${facility.name} ${facility.region} ${facility.type}`.toLowerCase().includes(globalQuery) &&
      (!region || facility.region === region) &&
      (!type || facility.type === type);
  });

  facilityList.replaceChildren();
  facilityCount.textContent = `${matches.length} facilities found`;

  matches.forEach(facility => {
    const card = document.createElement("div");
    card.className = "entry facility-card";

    const title = document.createElement("h3");
    title.textContent = facility.name;

    const regionText = document.createElement("p");
    regionText.textContent = facility.type === "Central Office"
      ? `Assignment: ${facility.region}`
      : `Region: ${facility.region}`;

    const typeText = document.createElement("p");
    typeText.textContent = `Type: ${facility.type}`;

    card.append(title, regionText, typeText);
    facilityList.appendChild(card);
  });

  if (!matches.length) {
    facilityList.textContent = "No matching facilities found.";
  }
}

// EVENT LISTENERS

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();

  articleDetail.hidden = true;
  articleList.hidden = false;

  displayArticles(query);
  displayTeams(query);
  displayFacilities();
});

facilitySearch.addEventListener("input", displayFacilities);
regionFilter.addEventListener("change", displayFacilities);
typeFilter.addEventListener("change", displayFacilities);

// INITIAL PAGE LOAD

displayArticles();
displayTeams();
displayFacilities();


