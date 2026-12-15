const form = document.querySelector("#age-form");
const dateInput = document.querySelector("#birth-date");
const errorMessage = document.querySelector("#date-error");
const result = document.querySelector("#result");

const today = new Date();
today.setHours(0, 0, 0, 0);
dateInput.max = toInputDate(today);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = dateInput.value;
  if (!value) {
    showError("Please enter your date of birth.");
    return;
  }

  const birthDate = parseLocalDate(value);
  if (birthDate > today) {
    showError("Birth date cannot be in the future.");
    return;
  }

  showError("");
  const age = calculateAge(birthDate, today);
  showResult(age, birthDate);
});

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

function showResult(age, birthDate) {
  document.querySelector("#years").textContent = age.years;
  document.querySelector("#months").textContent = age.months;
  document.querySelector("#days").textContent = age.days;

  let nextBirthday = getBirthday(birthDate, today.getFullYear());
  if (nextBirthday < today) {
    nextBirthday = getBirthday(birthDate, today.getFullYear() + 1);
  }

  const birthdayHeading = document.querySelector("#birthday-heading");
  const birthdayDate = document.querySelector("#birthday-date");
  const birthdayWeekday = document.querySelector("#birthday-weekday");

  if (nextBirthday.getTime() === today.getTime()) {
    birthdayHeading.textContent = "Birthday status";
    birthdayDate.textContent = "Today is your birthday!";
    birthdayWeekday.textContent = "Make it a wonderful day";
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
  }

  result.hidden = false;
}

function showError(message) {
  errorMessage.textContent = message;
  dateInput.setAttribute("aria-invalid", message ? "true" : "false");
  if (message) {
    result.hidden = true;
  }
}
