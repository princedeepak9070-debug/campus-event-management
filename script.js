
const descriptions = [
"Reverse event title",
"Extract first, middle and last characters",
"Find longest word",
"Convert announcement to uppercase and lowercase",
"Search for a keyword",
"Count words, characters and spaces",
"Display five event names",
"Find second-last event",
"Enter three event names",
"Find event position",
"Add €5 to event prices using map",
"Sort registration fees",
"Remove cancelled event using splice",
"Insert event using splice",
"Event fee calculator",
"Calculate total registration cost",
"Calculate 15% discount",
"Check event registration capacity",
"Calculate average registration fee",
"Validate mobile number",
"Check numbers or concatenate strings",
"Validate participant ID",
"Validate email address",
"Event registration form",
"Display participants in a table",
"Count registered participants",
"Create an event object",
"Display event information card",
"Registration countdown timer",
"Double-click event card to change colour"
];

const taskNavigation = document.getElementById("taskNavigation");
const taskContainer = document.getElementById("taskContainer");

const sampleEvents = [
    "Music Festival",
    "Sports Day",
    "Technology Fair",
    "Cultural Night",
    "Career Exhibition"
];

descriptions.forEach((description, index) => {
    let number = index + 1;

    let link = document.createElement("a");
    link.href = "#task" + number;
    link.textContent = number;

    taskNavigation.appendChild(link);

    let section = document.createElement("div");
    section.className = "task-section";
    section.id = "task" + number;

    section.innerHTML = `
        <h3>Task ${number}: ${description}</h3>
        <div id="content${number}"></div>
        <div class="result" id="result${number}">
            Result will appear here.
        </div>
    `;

    taskContainer.appendChild(section);
});

// Task 1
document.getElementById("content1").innerHTML = `
    <input id="input1" placeholder="Enter event title">
    <button onclick="task1()">Reverse Title</button>
`;

function task1() {
    let value = document.getElementById("input1").value;

    document.getElementById("result1").textContent =
        value.trim() ? value.split("").reverse().join("")
        : "Please enter an event title.";
}

// Task 2
document.getElementById("content2").innerHTML = `
    <input id="input2" placeholder="Enter event name">
    <button onclick="task2()">Extract Characters</button>
`;

function task2() {
    let value = document.getElementById("input2").value.trim();

    if (!value) {
        result(2, "Please enter an event name.");
        return;
    }

    result(2, `First: ${value[0]}, Middle: ${
        value[Math.floor((value.length - 1) / 2)]
    }, Last: ${value[value.length - 1]}`);
}

// Task 3
document.getElementById("content3").innerHTML = `
    <textarea id="input3" placeholder="Enter event description"></textarea>
    <button onclick="task3()">Find Longest Word</button>
`;

function task3() {
    let words = document.getElementById("input3").value.match(/\S+/g) || [];

    if (!words.length) {
        result(3, "Please enter a description.");
        return;
    }

    result(3, "Longest word: " +
        words.reduce((a,b) => b.length > a.length ? b : a));
}

// Task 4
document.getElementById("content4").innerHTML = `
    <textarea id="input4" placeholder="Enter announcement"></textarea>
    <button onclick="task4('upper')">Uppercase</button>
    <button onclick="task4('lower')">Lowercase</button>
`;

function task4(type) {
    let value = document.getElementById("input4").value;

    result(4, value.trim() ?
        (type === "upper" ? value.toUpperCase() : value.toLowerCase())
        : "Please enter an announcement.");
}

// Task 5
document.getElementById("content5").innerHTML = `
    <input id="input5" placeholder="Enter announcement">
    <input id="keyword5" placeholder="Enter keyword">
    <button onclick="task5()">Search Keyword</button>
`;

function task5() {
    let text = document.getElementById("input5").value;
    let keyword = document.getElementById("keyword5").value;

    if (!text || !keyword.trim()) {
        result(5, "Enter both announcement and keyword.");
        return;
    }

    result(5, "Starting position: " +
        text.toLowerCase().indexOf(keyword.toLowerCase()));
}

// Task 6
document.getElementById("content6").innerHTML = `
    <textarea id="input6" placeholder="Enter event description"></textarea>
    <button onclick="task6()">Analyse Text</button>
`;

function task6() {
    let value = document.getElementById("input6").value;

    result(6,
        "Words: " + (value.trim() ? value.trim().split(/\s+/).length : 0) +
        " | Characters: " + value.length +
        " | Spaces: " + (value.match(/ /g) || []).length
    );
}

// Sample events for Task 7
document.getElementById("content7").innerHTML = `
    <button onclick="task7()">Display Events</button>
`;

function task7() {
    result(7, sampleEvents.join(", "));
}

function result(number, message) {
    document.getElementById("result" + number).textContent = message;
}

// Prepare remaining tasks for implementation
for (let i = 8; i <= 30; i++) {
    document.getElementById("content" + i).innerHTML =
        `<p>Complete the JavaScript interaction for Task ${i}.</p>`;
}

console.log("Campus Event Manager loaded successfully.");
