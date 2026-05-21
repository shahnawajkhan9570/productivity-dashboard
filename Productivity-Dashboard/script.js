function openFeatures() {
  var allElems = document.querySelectorAll(".elem");
  var fullElemPage = document.querySelectorAll(".fullElem");
  var allfullElemBack = document.querySelectorAll(".fullElem .back");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElemPage[elem.id].style.display = "block";
    });
  });
  allfullElemBack.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElemPage[back.id].style.display = "none";
    });
  });
}
openFeatures();

function todoList() {
  let currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("tasj list is empty");
  }

  function renderTask() {
    let allTask = document.querySelector(".allTask");

    let sum = "";

    currentTask.forEach(function (elem, idx) {
      sum += `<div class="task">
                        <h5>${elem.task} <span class=${elem.imp}>imp</span> </h5>
                        <button id=${idx}>Mark as Completed</button>
                    </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    var markCompleterBtn = document.querySelectorAll(".task button");

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }

  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let taskChekbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: taskChekbox.checked,
    });

    renderTask();

    taskChekbox.checked = false;
    taskInput.value = "";
    taskDetailsInput.value = "";
  });
}
todoList();

function dailyPlanner() {
  var dayPlanner = document.querySelector(".day-planner");

  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  var hours = Array.from(
    { length: 18 },
    (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`,
  );

  var wholeDaySum = "";
  hours.forEach(function (elem, idx) {
    var saveData = dayPlanData[idx] || "";
    wholeDaySum =
      wholeDaySum +
      `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="..." value=${saveData}>
                </div>`;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");

  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayPlanData[elem.id] = elem.value;

      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}
dailyPlanner();

function motivationalQuote() {
  var motivationQuoteContent = document.querySelector(".motivation-2 h1");
  var motivationAuthor = document.querySelector(".motivation-3 h2");

  async function fetchQuote() {
    try {
      let response = await fetch("https://dummyjson.com/quotes/random");

      let data = await response.json();

      motivationQuoteContent.innerHTML = data.quote;
      motivationAuthor.innerHTML = data.author;
    } catch (err) {
      console.log(err);
    }
  }

  fetchQuote();
}
motivationalQuote();

function pomodoro() {
  let timer = document.querySelector(".timer-box h1");

  let startBtn = document.querySelector(".start-timer");
  let pauseBtn = document.querySelector(".pause-timer");
  let resetBtn = document.querySelector(".reset-timer");

  let session = document.querySelector(".session");
  let ring = document.querySelector(".timer-ring");

  let totalSeconds = 25 * 60;
  let maxSeconds = totalSeconds;

  let isWorkSession = true;

  let timerInterval = null;

  function updateTime() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    let progress = ((maxSeconds - totalSeconds) / maxSeconds) * 360;

    ring.style.background = `conic-gradient(
            var(--tri1) ${progress}deg,
            rgba(255,255,255,0.1) ${progress}deg
        )`;
  }

  function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;

        updateTime();
      } else {
        clearInterval(timerInterval);

        if (isWorkSession) {
          isWorkSession = false;

          totalSeconds = 5 * 60;
          maxSeconds = totalSeconds;

          session.innerHTML = "Break Time ☕";

          session.style.background = "var(--blue)";
        } else {
          isWorkSession = true;

          totalSeconds = 25 * 60;
          maxSeconds = totalSeconds;

          session.innerHTML = "Work Session";

          session.style.background = "var(--green)";
        }

        updateTime();

        startTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timerInterval);
  }

  function resetTimer() {
    clearInterval(timerInterval);

    isWorkSession = true;

    totalSeconds = 25 * 60;
    maxSeconds = totalSeconds;

    session.innerHTML = "Work Session";

    session.style.background = "var(--green)";

    updateTime();
  }

  startBtn.addEventListener("click", startTimer);

  pauseBtn.addEventListener("click", pauseTimer);

  resetBtn.addEventListener("click", resetTimer);

  updateTime();
}

pomodoro();

function dailyGoals() {
  let goals = JSON.parse(localStorage.getItem("goals")) || [];

  let goalForm = document.querySelector(".goal-form");
  let goalInput = document.querySelector(".goal-form input");
  let allGoals = document.querySelector(".all-goals");

  function renderGoals() {
    let sum = "";

    goals.forEach(function (elem, idx) {
      sum += `
            
            <div class="goal ${elem.completed ? "completed" : ""}">

                <h3>${elem.text}</h3>

                <div class="goal-btns">

                    <button class="complete-goal" id="${idx}">
                        ${elem.completed ? "Undo" : "Complete"}
                    </button>

                    <button class="delete-goal" id="${idx}">
                        Delete
                    </button>

                </div>

            </div>
            
            `;
    });

    allGoals.innerHTML = sum;

    localStorage.setItem("goals", JSON.stringify(goals));

    document.querySelectorAll(".complete-goal").forEach(function (btn) {
      btn.addEventListener("click", function () {
        goals[btn.id].completed = !goals[btn.id].completed;

        renderGoals();
      });
    });

    document.querySelectorAll(".delete-goal").forEach(function (btn) {
      btn.addEventListener("click", function () {
        goals.splice(btn.id, 1);

        renderGoals();
      });
    });
  }

  renderGoals();

  goalForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (goalInput.value.trim() === "") return;

    goals.push({
      text: goalInput.value,
      completed: false,
    });

    renderGoals();

    goalInput.value = "";
  });
}
dailyGoals();

function landingpage() {
  function updateDateTime() {
    let now = new Date();

    let time = now.toLocaleTimeString();

    let date = now.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    let day = now.toLocaleDateString("en-GB", {
      weekday: "long",
    });

    document.querySelector("#current-time").innerHTML = time;
    document.querySelector("#current-date").innerHTML = date;
    document.querySelector("#current-day").innerHTML = day;
  }

  updateDateTime();

  setInterval(updateDateTime, 1000);

  // THEME BUTTON

  let themeBtn = document.querySelector(".theme-btn");

  let themes = [
    {
      sec: "#381c0a",
      tri2: "#74512D",
      tri1: "#FEBA17",
    },

    {
      sec: "#071952",
      tri2: "#0B666A",
      tri1: "#35A29F",
    },

    {
      sec: "#1B262C",
      tri2: "#0F4C75",
      tri1: "#BBE1FA",
    },

    /* PURPLE */

    {
      sec: "#240046",
      tri2: "#5A189A",
      tri1: "#C77DFF",
    },

    /* RED */

    {
      sec: "#3D0000",
      tri2: "#950101",
      tri1: "#FF4C29",
    },

    /* GREEN */

    {
      sec: "#041C32",
      tri2: "#064663",
      tri1: "#00C897",
    },

    /* PINK */

    {
      sec: "#2D033B",
      tri2: "#810CA8",
      tri1: "#FF4ECD",
    },

    /* ORANGE */

    {
      sec: "#2C061F",
      tri2: "#87431D",
      tri1: "#F9813A",
    },

    /* CYBER */

    {
      sec: "#000000",
      tri2: "#001F3F",
      tri1: "#00E5FF",
    },

    /* NIGHT BLUE */

    {
      sec: "#0A1931",
      tri2: "#185ADB",
      tri1: "#FFC947",
    },
  ];

  let currentTheme = 0;

  themeBtn.addEventListener("click", function () {
    currentTheme++;

    if (currentTheme >= themes.length) {
      currentTheme = 0;
    }

    document.documentElement.style.setProperty(
      "--sec",
      themes[currentTheme].sec,
    );

    document.documentElement.style.setProperty(
      "--tri2",
      themes[currentTheme].tri2,
    );

    document.documentElement.style.setProperty(
      "--tri1",
      themes[currentTheme].tri1,
    );
  });
}
landingpage();
