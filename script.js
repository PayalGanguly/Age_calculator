const form = document.querySelector("#age-form");
const nameInput = document.querySelector("#name");
const dateInput = document.querySelector("#birth-date");
const nameError = document.querySelector("#name-error");
const dateError = document.querySelector("#date-error");
const result = document.querySelector("#result");

let statsTimer = null;
dateInput.max = toInputDate(getToday());

const birthdayScenes = [
  {
    quote: "May your year ahead be filled with laughter, love, and lovely surprises.",
    image: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="24" width="264" height="132" rx="24" fill="#F1EFFF"/>
      <path d="M75 91c-8-12-5-32 8-38 15-7 27 9 22 23-3 9-14 17-22 22m22-22 10 54M158 72c-9-13-4-31 10-35 16-4 25 13 18 27-4 8-15 14-24 18m23-18 2 62M223 92c-8-12-5-32 8-38 15-7 27 9 22 23-3 9-14 17-22 22m22-22 10 54" fill="#FFB5C2" stroke="#6856D9" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>
      <path d="M93 133h134M120 144h80" stroke="#6856D9" stroke-linecap="round" stroke-width="4"/>
      <path d="m52 60 4 7m207 45 4 7M145 45l3-7" stroke="#F2B84B" stroke-linecap="round" stroke-width="4"/>
      <path d="m136 103 4 4-4 4-4-4zm79-61 4 4-4 4-4-4z" fill="#F2B84B"/>
    </svg>`,
  },
  {
    quote: "Another trip around the sun, and another reason to celebrate you.",
    image: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="24" width="264" height="132" rx="24" fill="#FFF2E8"/>
      <path d="M92 105h136l-13 39h-110z" fill="#FFB5C2" stroke="#6856D9" stroke-linejoin="round" stroke-width="3"/>
      <path d="M103 89h114v20H103z" fill="#fff" stroke="#6856D9" stroke-width="3"/>
      <path d="M112 89c0-11 12-11 12 0m20 0c0-11 12-11 12 0m20 0c0-11 12-11 12 0m20 0c0-11 12-11 12 0" fill="#F1EFFF" stroke="#6856D9" stroke-width="3"/>
      <path d="M151 68c-8-10 8-13 0-23m18 23c-8-10 8-13 0-23" fill="none" stroke="#F2B84B" stroke-linecap="round" stroke-width="4"/>
      <path d="M89 66h9m-4-4v9m135-9h9m-4-4v9" stroke="#FF8094" stroke-linecap="round" stroke-width="3"/>
      <path d="m127 55 4 4-4 4-4-4zm69 11 4 4-4 4-4-4z" fill="#6856D9"/>
    </svg>`,
  },
  {
    quote: "Wishing you a day as bright, wonderful, and one-of-a-kind as you are.",
    image: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="24" width="264" height="132" rx="24" fill="#EAF8F2"/>
      <path d="M80 105h70v42H80z" fill="#FFB5C2" stroke="#6856D9" stroke-linejoin="round" stroke-width="3"/>
      <path d="M75 94h80v17H75z" fill="#FF8094" stroke="#6856D9" stroke-width="3"/>
      <path d="M108 94c-20-5-16-20-5-18 8 1 11 9 12 18m0 0c20-5 16-20 5-18-8 1-11 9-12 18" fill="#F2B84B" stroke="#6856D9" stroke-width="3"/>
      <path d="M177 107h62v40h-62z" fill="#C5B9FF" stroke="#6856D9" stroke-linejoin="round" stroke-width="3"/>
      <path d="M172 96h72v17h-72z" fill="#A795F5" stroke="#6856D9" stroke-width="3"/>
      <path d="M204 97c-18-5-14-18-4-17 7 1 10 8 10 17m0 0c18-5 14-18 4-17-7 1-10 8-10 17" fill="#F2B84B" stroke="#6856D9" stroke-width="3"/>
      <path d="m160 52 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#F2B84B"/>
    </svg>`,
  },
];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const value = dateInput.value;
  showError(nameError, nameInput, name ? "" : "Please enter your name.");
  showError(dateError, dateInput, value ? "" : "Please enter your date of birth.");

  if (!name || !value) {
    hideResult();
    return;
  }

  const today = getToday();
  const birthDate = parseLocalDate(value);
  if (birthDate > today) {
    showError(dateError, dateInput, "Birth date cannot be in the future.");
    hideResult();
    return;
  }

  const age = calculateAge(birthDate, today);
  showResult(name, age, birthDate, today);
});

function getToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getBirthday(birthDate, year) {
  const lastDay = new Date(year, birthDate.getMonth() + 1, 0).getDate();
  return new Date(year, birthDate.getMonth(), Math.min(birthDate.getDate(), lastDay));
}

function calculateAge(birthDate, currentDate) {
  let years = currentDate.getFullYear() - birthDate.getFullYear();
  let anniversary = getBirthday(birthDate, currentDate.getFullYear());

  if (anniversary > currentDate) {
    years -= 1;
    anniversary = getBirthday(birthDate, currentDate.getFullYear() - 1);
  }

  let months =
    (currentDate.getFullYear() - anniversary.getFullYear()) * 12 +
    currentDate.getMonth() -
    anniversary.getMonth();

  if (currentDate.getDate() < anniversary.getDate()) {
    months -= 1;
  }

  const lastAnniversary = addMonths(anniversary, months);
  const msPerDay = 24 * 60 * 60 * 1000;
  const days = Math.round((currentDate - lastAnniversary) / msPerDay);

  return { years, months, days };
}

function addMonths(date, months) {
  const monthIndex = date.getFullYear() * 12 + date.getMonth() + months;
  const year = Math.floor(monthIndex / 12);
  const month = monthIndex % 12;
  const lastDay = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(date.getDate(), lastDay));
}

function calculateCountdown(startDate, targetDate) {
  let months =
    (targetDate.getFullYear() - startDate.getFullYear()) * 12 +
    targetDate.getMonth() -
    startDate.getMonth();

  while (months > 0 && addMonths(startDate, months) > targetDate) {
    months -= 1;
  }

  const monthDate = addMonths(startDate, months);
  const days = Math.round((targetDate - monthDate) / (24 * 60 * 60 * 1000));
  return { months, days };
}

function countLeapDays(birthDate, currentDate) {
  let leapDays = 0;
  for (let year = birthDate.getFullYear(); year <= currentDate.getFullYear(); year += 1) {
    const leapDay = new Date(year, 1, 29);
    if (
      leapDay.getMonth() === 1 &&
      leapDay >= birthDate &&
      leapDay <= currentDate
    ) {
      leapDays += 1;
    }
  }
  return leapDays;
}

function formatDuration(months, days) {
  const parts = [];
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  }
  if (days > 0) {
    parts.push(`${days} ${days === 1 ? "day" : "days"}`);
  }
  return parts.join(" and ");
}

function updateLifetimeStats(birthDate, age, now) {
  const elapsedMilliseconds = Math.max(0, now.getTime() - birthDate.getTime());
  const totalSeconds = Math.floor(elapsedMilliseconds / 1000);
  const totalDays = Math.floor(elapsedMilliseconds / (24 * 60 * 60 * 1000));
  const totalWeeks = Math.floor(totalDays / 7);
  const values = {
    "total-years": age.years,
    "total-months": age.years * 12 + age.months,
    "total-weeks": totalWeeks,
    "total-days": totalDays,
    "total-hours": Math.floor(totalSeconds / 3600),
    "total-minutes": Math.floor(totalSeconds / 60),
    "total-seconds": totalSeconds,
  };

  for (const [id, value] of Object.entries(values)) {
    document.querySelector(`#${id}`).textContent = value.toLocaleString();
  }
}

function updateFunFacts(age, totalDays, birthDate, currentDate) {
  const totalWeeks = Math.floor(totalDays / 7);
  const leapDays = countLeapDays(birthDate, currentDate);
  const tripsAroundSun =
    age.years === 0
      ? "Your first trip around the Sun is underway."
      : `You have completed about ${age.years} trip${age.years === 1 ? "" : "s"} around the Sun.`;
  const facts = [
    tripsAroundSun,
    `You have lived through ${totalWeeks.toLocaleString()} full weeks.`,
    `You have experienced ${leapDays} leap day${leapDays === 1 ? "" : "s"} since your birth.`,
  ];
  const factsList = document.querySelector("#fun-facts");
  factsList.replaceChildren(...facts.map((fact) => {
    const item = document.createElement("li");
    item.textContent = fact;
    return item;
  }));
}

function showResult(name, age, birthDate, currentDate) {
  document.querySelector("#greeting").textContent = `Here you go, ${name}!`;
  document.querySelector("#years").textContent = age.years;
  document.querySelector("#months").textContent = age.months;
  document.querySelector("#days").textContent = age.days;

  let nextBirthday = getBirthday(birthDate, currentDate.getFullYear());
  if (nextBirthday < currentDate) {
    nextBirthday = getBirthday(birthDate, currentDate.getFullYear() + 1);
  }

  const birthdayHeading = document.querySelector("#birthday-heading");
  const birthdayDate = document.querySelector("#birthday-date");
  const birthdayWeekday = document.querySelector("#birthday-weekday");
  const countdown = document.querySelector("#countdown");

  if (nextBirthday.getTime() === currentDate.getTime()) {
    birthdayHeading.textContent = "Birthday status";
    birthdayDate.textContent = "Today is your birthday!";
    birthdayWeekday.textContent = "Make it a wonderful day";
    countdown.textContent = `Your special day is here, ${name} — happy birthday!`;
  } else {
    birthdayHeading.textContent = "Upcoming birthday";
    birthdayDate.textContent = nextBirthday.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    birthdayWeekday.textContent = nextBirthday.toLocaleDateString("en-US", {
      weekday: "long",
    });

    const timeLeft = calculateCountdown(currentDate, nextBirthday);
    const timeLeftText = document.createElement("strong");
    timeLeftText.textContent = formatDuration(timeLeft.months, timeLeft.days);
    countdown.replaceChildren(
      "Your special day is arriving in ",
      timeLeftText,
      `, ${name}!`,
    );
  }

  const scene = birthdayScenes[Math.floor(Math.random() * birthdayScenes.length)];
  document.querySelector("#birthday-art").innerHTML = scene.image;
  document.querySelector("#birthday-quote").textContent = `“${scene.quote}”`;
  result.hidden = false;

  if (statsTimer !== null) {
    clearInterval(statsTimer);
  }

  const updateStats = () => {
    const now = new Date();
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const currentAge = calculateAge(birthDate, today);
    updateLifetimeStats(birthDate, currentAge, now);
  };

  updateStats();
  statsTimer = setInterval(updateStats, 1000);

  const totalDays = Math.floor((currentDate - birthDate) / (24 * 60 * 60 * 1000));
  updateFunFacts(age, totalDays, birthDate, currentDate);
}

function hideResult() {
  result.hidden = true;
  if (statsTimer !== null) {
    clearInterval(statsTimer);
    statsTimer = null;
  }
}

function showError(errorElement, inputElement, message) {
  errorElement.textContent = message;
  inputElement.setAttribute("aria-invalid", message ? "true" : "false");
}
