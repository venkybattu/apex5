// =========================
// DARK MODE
// =========================

const themeToggle =
document.getElementById(
"themeToggle"
);

themeToggle.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"dark"
);

if(
document.body.classList.contains(
"dark"
)
){

themeToggle.innerHTML =
"☀️";

}
else{

themeToggle.innerHTML =
"🌙";

}

}
);

// =========================
// TYPING ANIMATION
// =========================

const textArray = [

"AI Engineer",
"Machine Learning Enthusiast",
"Computer Vision Developer",
"Web Developer"

];

let textIndex = 0;
let charIndex = 0;

const typingText =
document.getElementById(
"typingText"
);

function typeEffect(){

if(
charIndex <
textArray[textIndex].length
){

typingText.textContent +=
textArray[textIndex].charAt(
charIndex
);

charIndex++;

setTimeout(
typeEffect,
100
);

}
else{

setTimeout(
eraseEffect,
1500
);

}

}

function eraseEffect(){

if(charIndex > 0){

typingText.textContent =
textArray[textIndex].substring(
0,
charIndex-1
);

charIndex--;

setTimeout(
eraseEffect,
50
);

}
else{

textIndex++;

if(
textIndex >=
textArray.length
){

textIndex = 0;

}

setTimeout(
typeEffect,
500
);

}

}

typeEffect();


// =========================
// TODO APP
// =========================

let tasks =
JSON.parse(
localStorage.getItem(
"tasks"
)
) || [];

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function renderTasks(){

const taskList =
document.getElementById(
"taskList"
);

taskList.innerHTML = "";

tasks.forEach(
(task,index)=>{

const li =
document.createElement("li");

li.innerHTML = `

<span style="
text-decoration:
${task.completed
?
"line-through"
:
"none"};
">

${task.text}

</span>

<div>

<button
onclick="toggleTask(${index})">

✔

</button>

<button
onclick="deleteTask(${index})">

🗑

</button>

</div>

`;

taskList.appendChild(
li
);

});

}

function addTask(){

const input =
document.getElementById(
"taskInput"
);

const text =
input.value.trim();

if(text === ""){

alert(
"Please enter a task"
);

return;

}

tasks.push({

text:text,
completed:false

});

saveTasks();

renderTasks();

input.value = "";

}

function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();

renderTasks();

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();

renderTasks();

}

renderTasks();


// =========================
// NOTES APP
// =========================

let notes =
JSON.parse(
localStorage.getItem(
"notes"
)
) || [];

function saveNote(){

const noteInput =
document.getElementById(
"noteInput"
);

const note =
noteInput.value.trim();

if(note === ""){

alert(
"Please enter a note"
);

return;

}

notes.push(note);

localStorage.setItem(
"notes",
JSON.stringify(notes)
);

noteInput.value = "";

displayNotes();

}

function displayNotes(){

const savedNotes =
document.getElementById(
"savedNotes"
);

savedNotes.innerHTML = "";

notes.forEach(
(note,index)=>{

const div =
document.createElement(
"div"
);

div.classList.add(
"note-card"
);

div.innerHTML = `

<p>

${note}

</p>

<button
onclick="deleteNote(${index})">

Delete

</button>

`;

savedNotes.appendChild(
div
);

});

}

function deleteNote(index){

notes.splice(index,1);

localStorage.setItem(
"notes",
JSON.stringify(notes)
);

displayNotes();

}

displayNotes();


// =========================
// CONTACT FORM
// =========================


// =========================
// PROJECT SEARCH
// =========================

const projectSearch =
document.getElementById(
"projectSearch"
);

if(projectSearch){

projectSearch.addEventListener(
"keyup",
()=>{

const searchValue =
projectSearch.value.toLowerCase();

const projects =
document.querySelectorAll(
".project-card"
);

projects.forEach(project=>{

const text =
project.innerText.toLowerCase();

if(
text.includes(searchValue)
){

project.style.display =
"block";

}
else{

project.style.display =
"none";

}

});

});

}

// =========================
// PROJECT FILTER
// =========================

function filterProjects(category){

const projects =
document.querySelectorAll(
".project-card"
);

projects.forEach(project=>{

if(category === "all"){

project.style.display =
"block";

}
else if(
project.classList.contains(
category
)
){

project.style.display =
"block";

}
else{

project.style.display =
"none";

}

});

}

// =========================
// IMAGE CAROUSEL
// =========================

const images = [

"images/disease-prediction.png",

"images/resume-screening.png",

"images/face-attendance.png"

];

let currentImage = 0;

const carouselImage =
document.getElementById(
"carouselImage"
);

const nextBtn =
document.getElementById(
"nextBtn"
);

const prevBtn =
document.getElementById(
"prevBtn"
);

if(nextBtn){

nextBtn.addEventListener(
"click",
()=>{

currentImage++;

if(
currentImage >=
images.length
){

currentImage = 0;

}

carouselImage.src =
images[currentImage];

});

}

if(prevBtn){

prevBtn.addEventListener(
"click",
()=>{

currentImage--;

if(
currentImage < 0
){

currentImage =
images.length - 1;

}

carouselImage.src =
images[currentImage];

});

}

// Auto Slide

setInterval(()=>{

if(carouselImage){

currentImage++;

if(
currentImage >=
images.length
){

currentImage = 0;

}

carouselImage.src =
images[currentImage];

}

},4000);


// =========================
// WEATHER API
// =========================

async function getWeather(){

const city =
document.getElementById(
"cityInput"
).value.trim();

const weatherResult =
document.getElementById(
"weatherResult"
);

if(city === ""){

weatherResult.innerHTML =
"Enter a city name";

return;

}

try{

const geoResponse =
await fetch(
`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
);

const geoData =
await geoResponse.json();

if(
!geoData.results ||
geoData.results.length === 0
){

weatherResult.innerHTML =
"City not found";

return;

}

const lat =
geoData.results[0].latitude;

const lon =
geoData.results[0].longitude;

const weatherResponse =
await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
);

const weatherData =
await weatherResponse.json();

weatherResult.innerHTML =

`
<h3>

📍 ${geoData.results[0].name}

</h3>

<p>

🌡 Temperature:
${weatherData.current.temperature_2m}°C

</p>

<p>

💧 Humidity:
${weatherData.current.relative_humidity_2m}%

</p>

<p>

🌬 Wind Speed:
${weatherData.current.wind_speed_10m} km/h

</p>

`;

}
catch(error){

weatherResult.innerHTML =
"Unable to fetch weather.";

}

}

// =========================
// JOKE API
// =========================

async function getJoke(){

const jokeText =
document.getElementById(
"jokeText"
);

jokeText.innerHTML =
"Loading joke...";

try{

const response =
await fetch(
"https://official-joke-api.appspot.com/random_joke"
);

const data =
await response.json();

jokeText.innerHTML =

`
😂 ${data.setup}

<br><br>

🤣 ${data.punchline}
`;

}
catch(error){

jokeText.innerHTML =
"Unable to fetch joke.";

}

}

// =========================
// GITHUB API
// =========================

async function loadGitHubRepos(){

const repoContainer =
document.getElementById(
"githubRepos"
);

if(!repoContainer) return;

try{

const response =
await fetch(
"https://api.github.com/users/247r1a05c2-b/repos"
);

const repos =
await response.json();

repoContainer.innerHTML =
"";

repos.slice(0,6).forEach(repo=>{

const card =
document.createElement(
"div"
);

card.classList.add(
"repo-card"
);

card.innerHTML =

`
<h3>

${repo.name}

</h3>

<p>

⭐ Stars:
${repo.stargazers_count}

</p>

<p>

🍴 Forks:
${repo.forks_count}

</p>

<a
href="${repo.html_url}"
target="_blank">

View Repository

</a>
`;

repoContainer.appendChild(
card
);

});

}
catch(error){

repoContainer.innerHTML =
"Unable to load repositories.";

}

}

loadGitHubRepos();
// =========================
// LOADING SCREEN
// =========================

window.addEventListener(
"load",
()=>{

const loader =
document.getElementById(
"loader"
);

if(loader){

loader.style.opacity = "0";

setTimeout(()=>{

loader.style.display =
"none";

},500);

}

}
);

// =========================
// SCROLL REVEAL
// =========================

const revealElements =
document.querySelectorAll(
".section"
);

function revealOnScroll(){

const trigger =
window.innerHeight * 0.85;

revealElements.forEach(el=>{

const top =
el.getBoundingClientRect().top;

if(top < trigger){

el.classList.add(
"active"
);

}

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

// =========================
// BACK TO TOP BUTTON
// =========================

const topButton =
document.createElement(
"button"
);

topButton.innerHTML = "⬆";

topButton.id =
"backToTop";

document.body.appendChild(
topButton
);

window.addEventListener(
"scroll",
()=>{

if(
window.scrollY > 500
){

topButton.style.display =
"block";

}
else{

topButton.style.display =
"none";

}

}
);

topButton.addEventListener(
"click",
()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

}
);

// =========================
// SKILL BAR ANIMATION
// =========================

const skillBars =
document.querySelectorAll(
".progress-bar"
);

function animateSkills(){

skillBars.forEach(bar=>{

const width =
bar.style.width;

bar.style.width = "0";

setTimeout(()=>{

bar.style.width = width;

},300);

});

}

window.addEventListener(
"load",
animateSkills
);

// =========================
// VISITOR COUNTER
// =========================

let visits =
localStorage.getItem(
"portfolioVisits"
);

if(!visits){

visits = 1;

}
else{

visits =
parseInt(visits) + 1;

}

localStorage.setItem(
"portfolioVisits",
visits
);

const visitorDiv =
document.createElement(
"div"
);

visitorDiv.classList.add(
"visitor-counter"
);

visitorDiv.innerHTML =

`
👥 Portfolio Visits:
${visits}
`;

document.body.appendChild(
visitorDiv
);

// =========================
// GITHUB PROFILE CARD
// =========================

async function loadGitHubProfile(){

try{

const response =
await fetch(
"https://api.github.com/users/247r1a05c2-b"
);

const user =
await response.json();

const githubSection =
document.getElementById(
"github"
);

if(!githubSection) return;

const card =
document.createElement(
"div"
);

card.classList.add(
"repo-card"
);

card.innerHTML =

`
<h3>
GitHub Profile Stats
</h3>

<p>
👤 ${user.login}
</p>

<p>
📦 Public Repos:
${user.public_repos}
</p>

<p>
👥 Followers:
${user.followers}
</p>

<p>
Following:
${user.following}
</p>

<a
href="${user.html_url}"
target="_blank">

Visit Profile

</a>
`;

githubSection.appendChild(
card
);

}
catch(error){

console.log(error);

}

}

loadGitHubProfile();

// =========================
// CURRENT YEAR FOOTER
// =========================

const footer =
document.querySelector(
"footer p:last-child"
);

if(footer){

footer.innerHTML =

`© ${new Date().getFullYear()}
Shaik Irfan Hussain.
All Rights Reserved.`;

}

// =========================
// CONSOLE MESSAGE
// =========================

console.log(
"Professional Portfolio Loaded Successfully 🚀"
);