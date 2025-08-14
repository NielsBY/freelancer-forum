/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

const freelancers = Array.from({ length: NUM_FREELANCERS }, createFreelancer);
const averageRate = findAverageRate();

function createFreelancer() {
  const name = sample(NAMES);
  const occupation = sample(OCCUPATIONS);
  const rate =
    PRICE_RANGE.min +
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min));

  return { name, occupation, rate };
}

function findAverageRate() {
  const total = freelancers.reduce(
    (total, freelancer) => total + freelancer.rate,
    0
  );
  return total / freelancers.length;
}

function sample(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function FreelanceRow({ name, occupation, rate }) {
  const $tr = document.createElement("tr");
  $tr.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>${rate}</td>
  `;
  return $tr;
}

function FreelanceRows() {
  const $tbody = document.createElement("tbody");
  const $freelancerRows = freelancers.map(FreelanceRow);
  $tbody.append(...$freelancerRows);
  return $tbody;
}

function AverageRate() {
  const $p = document.createElement("p");
  $p.textContent = `Average Rate: $${averageRate.toFixed(2)}`;
  return $p;
}

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <AverageRate></AverageRate>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
  `;

  $app.querySelector("#FreelancerRows").replaceWith(FreelanceRows());
  $app.querySelector("AverageRate").replaceWith(AverageRate());
}

render();
