const BASE_URL = "/api/auth";
let currentSection = "aptitude";
let sectionQuestions = [];
let sectionScores = {
  aptitude: 0,
  technical: 0,
  dsa: 0
};

/* ================= AUTH ================= */

// REGISTER
async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  document.getElementById("result").innerText = data.message;

  if (data.message === "User registered successfully") {
    setTimeout(() => window.location.href = "/login.html", 1000);
  }
}

// LOGIN
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    document.getElementById("result").innerText = "Login Success ✅";

    setTimeout(() => window.location.href = "/dashboard.html", 1000);
  } else {
    document.getElementById("result").innerText = data.message;
  }
}

/* ================= NAVIGATION ================= */

function goToLogin() {
  window.location.href = "/login.html";
}

function goToRegister() {
  window.location.href = "/register.html";
}

function startExam() {
  window.location.href = "/exam.html";
}

function beginExam() {
  const company = document.getElementById("company").value;
  const role = document.getElementById("role").value;

  if (!company || !role) {
    document.getElementById("msg").innerText = "Select both fields";
    return;
  }

  localStorage.setItem("company", company);
  localStorage.setItem("role", role);

  // start with aptitude
  localStorage.setItem("section", "aptitude");

  window.location.href = "/questions.html";
}

/* ================= QUESTION BANK ================= */

const questionBank = {
  TCS: {
    "Software Engineer": {
      aptitude: [
        {
          question: "Ratio of A:B = 3:5, sum = 80. Find B.",
          options: ["50", "30", "40", "60"],
          answer: "50"
        },
        {
          question: "Train 72 km/hr crosses pole in 10 sec. Length?",
          options: ["200m", "150m", "100m", "180m"],
          answer: "200m"
        },
        {
          question: "3, 9, 27, 81, ?",
          options: ["162", "243", "108", "200"],
          answer: "243"
        }
      ],
      technical: [
        {
          question: "Which DS uses FIFO?",
          options: ["Stack", "Queue", "Tree", "Graph"],
          answer: "Queue"
        },
        {
          question: "Time complexity of Binary Search?",
          options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
          answer: "O(log n)"
        },
        {
          question: "HTML stands for?",
          options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool ML",
            "None"
          ],
          answer: "Hyper Text Markup Language"
        }
      ],
      dsa: [
        {
          question: "Which algorithm finds shortest path?",
          options: ["DFS", "BFS", "Dijkstra", "Merge"],
          answer: "Dijkstra"
        },
        {
          question: "Stack follows?",
          options: ["FIFO", "LIFO", "Both", "None"],
          answer: "LIFO"
        }
      ]
    }
  },

  Infosys: {
    "Software Engineer": {
      aptitude: [
        {
          question: "Simple Interest on 1000 at 10% for 2 years?",
          options: ["200", "100", "150", "300"],
          answer: "200"
        },
        {
          question: "Average of 2,4,6,8?",
          options: ["5", "6", "4", "3"],
          answer: "5"
        },
        {
          question: "Find next: 2, 6, 12, 20, ?",
          options: ["30", "28", "32", "26"],
          answer: "30"
        }
      ],
      technical: [
        {
          question: "Which is not OOP concept?",
          options: ["Encapsulation", "Inheritance", "Compilation", "Polymorphism"],
          answer: "Compilation"
        },
        {
          question: "CSS used for?",
          options: ["Structure", "Styling", "Database", "Logic"],
          answer: "Styling"
        },
        {
          question: "Primary key is?",
          options: ["Unique", "Duplicate", "Null", "None"],
          answer: "Unique"
        }
      ],
      dsa: [
        {
          question: "Binary tree max children?",
          options: ["1", "2", "3", "4"],
          answer: "2"
        },
        {
          question: "Search fastest?",
          options: ["Linear", "Binary", "Bubble", "DFS"],
          answer: "Binary"
        }
      ]
    }
  },

  Wipro: {
    "Software Engineer": {
      aptitude: [
        {
          question: "15% of 200?",
          options: ["30", "20", "25", "35"],
          answer: "30"
        },
        {
          question: "Find missing: 5,10,20,40,?",
          options: ["60", "70", "80", "90"],
          answer: "80"
        },
        {
          question: "Speed = 60km/hr, time 2hr. Distance?",
          options: ["120", "100", "140", "110"],
          answer: "120"
        }
      ],
      technical: [
        {
          question: "JS is?",
          options: ["Compiled", "Interpreted", "Both", "None"],
          answer: "Interpreted"
        },
        {
          question: "SQL used for?",
          options: ["UI", "Database", "Logic", "API"],
          answer: "Database"
        },
        {
          question: "Loop example?",
          options: ["if", "for", "switch", "case"],
          answer: "for"
        }
      ],
      dsa: [
        {
          question: "Queue removes from?",
          options: ["Front", "Back", "Middle", "None"],
          answer: "Front"
        },
        {
          question: "Sorting fastest avg?",
          options: ["Bubble", "Quick", "Selection", "Insertion"],
          answer: "Quick"
        }
      ]
    }
  },

  Deloitte: {
    "Software Engineer": {
      aptitude: [
        {
          question: "Profit = 20%, CP = 100. SP?",
          options: ["120", "110", "130", "125"],
          answer: "120"
        },
        {
          question: "Find next: 1,4,9,16,?",
          options: ["20", "25", "36", "30"],
          answer: "25"
        },
        {
          question: "Time = 5hr, speed = 40. Distance?",
          options: ["200", "150", "180", "160"],
          answer: "200"
        }
      ],
      technical: [
        {
          question: "React is?",
          options: ["Library", "Language", "DB", "OS"],
          answer: "Library"
        },
        {
          question: "API stands for?",
          options: [
            "Application Programming Interface",
            "App Program Internal",
            "Applied Interface",
            "None"
          ],
          answer: "Application Programming Interface"
        },
        {
          question: "Node.js is?",
          options: ["Frontend", "Backend", "DB", "OS"],
          answer: "Backend"
        }
      ],
      dsa: [
        {
          question: "Tree traversal?",
          options: ["DFS", "BFS", "Both", "None"],
          answer: "Both"
        },
        {
          question: "Graph cycle detection?",
          options: ["DFS", "Stack", "Queue", "Sort"],
          answer: "DFS"
        }
      ]
    }
  },

  Accenture: {
    "Software Engineer": {
      aptitude: [
        {
          question: "10 workers finish in 5 days. 5 workers?",
          options: ["10", "15", "20", "25"],
          answer: "10"
        },
        {
          question: "Find next: 2,3,5,7,?",
          options: ["9", "11", "13", "10"],
          answer: "11"
        },
        {
          question: "Discount 10% on 500?",
          options: ["50", "40", "60", "30"],
          answer: "50"
        }
      ],
      technical: [
        {
          question: "Python is?",
          options: ["Compiled", "Interpreted", "Both", "None"],
          answer: "Interpreted"
        },
        {
          question: "DBMS stands for?",
          options: [
            "Database Management System",
            "Data Base Machine",
            "Data Manage System",
            "None"
          ],
          answer: "Database Management System"
        },
        {
          question: "HTTP is?",
          options: ["Protocol", "Language", "DB", "OS"],
          answer: "Protocol"
        }
      ],
      dsa: [
        {
          question: "Array index starts from?",
          options: ["0", "1", "-1", "Depends"],
          answer: "0"
        },
        {
          question: "Linked list type?",
          options: ["Single", "Double", "Circular", "All"],
          answer: "All"
        }
      ]
    }
  }
};


/* ================= LOAD QUESTIONS ================= */

let currentIndex = 0;
let answersStore = {
  aptitude: {},
  technical: {},
  dsa: {}
};

let indexStore = {
  aptitude: 0,
  technical: 0,
  dsa: 0
};


let section = localStorage.getItem("section");
let company = localStorage.getItem("company");
let role = localStorage.getItem("role");

let questions = [];

if (
  questionBank[company] &&
  questionBank[company][role] &&
  questionBank[company][role][section]
) {
  questions = questionBank[company][role][section];
} else {
  console.log("Question data missing");
}

/* ================= QUESTION UI ================= */

function loadQuestion() {
  if (!questions.length) return;

  const q = sectionQuestions[currentIndex];


  document.getElementById("question").innerText =
    `Q${currentIndex + 1}. ${q.question}`;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerText = opt;

    if (answersStore[currentSection][currentIndex] === opt)
 {
      div.classList.add("selected");
    }

    div.onclick = () => {
      answersStore[currentSection][currentIndex] = opt;
      loadQuestion();
      renderPalette();
    };

    optionsDiv.appendChild(div);
  });

  renderPalette();
}

function nextQuestion() {
  if (currentIndex < sectionQuestions.length - 1) {
    currentIndex++;
    indexStore[currentSection] = currentIndex;
    loadQuestion();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    indexStore[currentSection] = currentIndex;
    loadQuestion();
  }
}


/* ================= SUBMIT ================= */

function submitExam() {
  let score = 0;

  sectionQuestions.forEach((q, index) => {
    if (answersStore[currentSection][index] === q.answer) {
      score++;
    }
  });

  sectionScores[currentSection] = score;

  // If not last section → go next
  if (currentSection === "aptitude") {
    switchSection("technical");
  } 
  else if (currentSection === "technical") {
    switchSection("dsa");
  } 
  else {
    // FINAL RESULT
    const total =
      sectionScores.aptitude +
      sectionScores.technical +
      sectionScores.dsa;

    localStorage.setItem("aptitudeScore", sectionScores.aptitude);
    localStorage.setItem("technicalScore", sectionScores.technical);
    localStorage.setItem("dsaScore", sectionScores.dsa);
    localStorage.setItem("totalScore", total);

    window.location.href = "result.html";
  }
}


/* ================= PALETTE ================= */

function renderPalette() {
  const palette = document.getElementById("palette");

  if (!palette) return;

  palette.innerHTML = "";

  sectionQuestions.forEach((_, index) => {
    const btn = document.createElement("div");
    btn.innerText = index + 1;
    btn.classList.add("palette-btn");

    // show answered
    if (answersStore[currentSection][index]) {
      btn.classList.add("answered");
    }

    // show current
    if (index === currentIndex) {
      btn.classList.add("current");
    }

    btn.onclick = () => {
      currentIndex = index;
      indexStore[currentSection] = index;
      loadQuestion();
    };

    palette.appendChild(btn);
  });
}

/* ================= TIMER ================= */

let time = 600;

function startTimer() {
  const timer = document.getElementById("timer");

  const interval = setInterval(() => {
    let min = Math.floor(time / 60);
    let sec = time % 60;

    timer.innerText = `${min}:${sec < 10 ? "0" : ""}${sec}`;

    time--;

    if (time < 0) {
      clearInterval(interval);
      submitExam();
    }
  }, 1000);
}

/* ================= RESULT ================= */
function loadResult() {
  const apt = localStorage.getItem("aptitudeScore");
  const tech = localStorage.getItem("technicalScore");
  const dsa = localStorage.getItem("dsaScore");
  const total = localStorage.getItem("totalScore");

  document.getElementById("aptitudeScore").innerText =
    "Aptitude: " + apt;

  document.getElementById("technicalScore").innerText =
    "Technical: " + tech;

  document.getElementById("dsaScore").innerText =
    "DSA: " + dsa;

  document.getElementById("totalScore").innerText =
    "Total Score: " + total;
}


function goDashboard() {
  window.location.href = "dashboard.html";
}

/* ================= INIT ================= */

if (window.location.pathname.includes("questions.html")) {
  switchSection("aptitude");
  startTimer();
}


if (window.location.pathname.includes("result.html")) {
  loadResult();
}
function switchSection(section) {
  currentSection = section;

  const company = localStorage.getItem("company");
  const role = localStorage.getItem("role");

  sectionQuestions = questionBank[company][role][section];

  // restore saved index
  currentIndex = indexStore[section];

  // active tab UI
  document.querySelectorAll(".section-tabs button").forEach(btn => {
    btn.classList.remove("active");
  });

  document.getElementById(section + "Tab").classList.add("active");

  loadQuestion();
}
