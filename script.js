const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

const plainNumber = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});

function numberValue(id) {
  const element = document.getElementById(id);
  return element ? Number(element.value) : 0;
}

function setResult(id, text) {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
}

function updateBmiPointer(bmi) {
  const pointer = document.getElementById("bmi-pointer");
  if (!pointer) return;
  const position = Math.min(Math.max((bmi - 14) / 26, 0), 1) * 100;
  pointer.style.left = `${position}%`;
}

function calculateBmi() {
  const height = numberValue("bmi-height") / 100;
  const weight = numberValue("bmi-weight");
  if (!height || !weight) {
    setResult("bmi-result", "Please enter height and weight.");
    return;
  }
  const bmi = weight / (height * height);
  const category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy range" : bmi < 30 ? "Overweight" : "Obesity range";
  updateBmiPointer(bmi);
  setResult("bmi-result", `BMI: ${bmi.toFixed(1)} - ${category}`);
}

function calculateAge() {
  const rawDate = document.getElementById("age-date").value;
  if (!rawDate) {
    setResult("age-result", "Please choose a birth date.");
    return;
  }
  const birth = new Date(`${rawDate}T00:00:00`);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const hadBirthday = today.getMonth() > birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  if (!hadBirthday) age -= 1;
  setResult("age-result", `Age: ${age} years old`);
}

function calculateDateDifference() {
  const start = document.getElementById("date-start").value;
  const end = document.getElementById("date-end").value;
  if (!start || !end) {
    setResult("date-result", "Please pick both dates.");
    return;
  }
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  const days = Math.round(Math.abs(endDate - startDate) / 86400000);
  setResult("date-result", `${days.toLocaleString()} days between these dates`);
}

function calculateLoan() {
  const amount = numberValue("loan-amount");
  const annualRate = numberValue("loan-rate");
  const years = numberValue("loan-years");
  if (!amount || annualRate < 0 || !years) {
    setResult("loan-result", "Please enter loan amount, rate, and years.");
    return;
  }
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;
  const payment = monthlyRate === 0 ? amount / months : amount * monthlyRate * ((1 + monthlyRate) ** months) / (((1 + monthlyRate) ** months) - 1);
  setResult("loan-result", `Estimated monthly payment: ${money.format(payment)}`);
}

function calculateTip() {
  const bill = numberValue("tip-bill");
  const rate = numberValue("tip-rate");
  const people = numberValue("tip-people") || 1;
  if (!bill || rate < 0) {
    setResult("tip-result", "Please enter bill and tip percentage.");
    return;
  }
  const tip = bill * rate / 100;
  const total = bill + tip;
  setResult("tip-result", `Tip: ${money.format(tip)} | Per person: ${money.format(total / people)}`);
}

function calculatePercent() {
  const value = numberValue("percent-value");
  const total = numberValue("percent-total");
  if (!total) {
    setResult("percent-result", "Please enter a total greater than zero.");
    return;
  }
  setResult("percent-result", `${plainNumber.format(value)} is ${plainNumber.format((value / total) * 100)}% of ${plainNumber.format(total)}.`);
}

function calculateUnit() {
  const value = numberValue("unit-value");
  const type = document.getElementById("unit-type").value;
  if (!Number.isFinite(value)) {
    setResult("unit-result", "Please enter a value.");
    return;
  }
  const conversions = {
    "km-mi": [value * 0.621371, "miles"],
    "mi-km": [value * 1.60934, "kilometers"],
    "kg-lb": [value * 2.20462, "pounds"],
    "lb-kg": [value * 0.453592, "kilograms"],
    "c-f": [(value * 9 / 5) + 32, "deg F"],
    "f-c": [(value - 32) * 5 / 9, "deg C"]
  };
  const [converted, label] = conversions[type];
  setResult("unit-result", `Result: ${plainNumber.format(converted)} ${label}`);
}

function calculateSalary() {
  const monthly = numberValue("salary-monthly");
  const bonus = numberValue("salary-bonus") || 0;
  if (!monthly) {
    setResult("salary-result", "Please enter monthly salary.");
    return;
  }
  const annual = monthly * 12 + bonus;
  setResult("salary-result", `Estimated annual pay: ${money.format(annual)}`);
}

function calculateCalories() {
  const weight = numberValue("calorie-weight");
  const multiplier = numberValue("calorie-activity");
  if (!weight) {
    setResult("calorie-result", "Please enter body weight.");
    return;
  }
  const calories = Math.round(weight * multiplier);
  setResult("calorie-result", `Estimated maintenance: ${calories.toLocaleString()} calories per day`);
}

function calculateTime() {
  const rawTime = document.getElementById("time-input").value;
  const from = numberValue("time-from");
  const to = numberValue("time-to");
  if (!rawTime) {
    setResult("time-result", "Please choose a time.");
    return;
  }
  const [hours, minutes] = rawTime.split(":").map(Number);
  const convertedMinutes = (((hours * 60 + minutes) - (from * 60) + (to * 60)) % 1440 + 1440) % 1440;
  const convertedHours = Math.floor(convertedMinutes / 60).toString().padStart(2, "0");
  const convertedMins = (convertedMinutes % 60).toString().padStart(2, "0");
  setResult("time-result", `Converted time: ${convertedHours}:${convertedMins}`);
}

document.querySelectorAll("[data-calc]").forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.calc;
    if (type === "bmi") calculateBmi();
    if (type === "age") calculateAge();
    if (type === "date") calculateDateDifference();
    if (type === "loan") calculateLoan();
    if (type === "tip") calculateTip();
    if (type === "percent") calculatePercent();
    if (type === "unit") calculateUnit();
    if (type === "salary") calculateSalary();
    if (type === "calorie") calculateCalories();
    if (type === "time") calculateTime();
  });
});

const adClose = document.getElementById("ad-close");
if (adClose) {
  adClose.addEventListener("click", () => {
    document.getElementById("floating-ad").classList.add("is-hidden");
  });
}
