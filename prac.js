// this is for the practice page

// variable to hold the correct answer
let ans = -1;

// functions for converting between degrees and radians
function toDegrees(rad) {
    return rad * (180 / Math.PI);
}
function toRadians(deg) {
    return deg * (Math.PI / 180);
}

// this function grabs a random item from an array
// ritem stands for random item
// it makes it more conventient to use in strings
function ritem(arr) {
    return arr[Math.floor(Math.random()*arr.length)];
}

// this function rounds values to a specific amount (tenths place) that we will use to verify answers
// cround stands for custom round
function cround(num) {
    return Math.round(num*10)/10;
}

// sets up a new problem
function problem() {

    // define things that can go in the word problem
    const NAMES = ["Eric","Stan","Kyle","Kenny","Randy","Shannon","Lianne","Sheila","Gerald","Herbert"];
    const NOUNS = ["ball","football","soccer ball","sports ball","kickball"];
    const VERBS = ["kicks","throws","kicked","threw","hit","hits","hurls"];
    const VARS = ["angle","initial velocity","time"];

    // come up with some random variables
    let x_vel = cround(Math.random()*15+5);
    let y_vel = cround(Math.random()*15+5);

    // pick a variable to solve for and solve for it
    // svar stands for solved variable
    // I would've just wrote "var" but that's a keyword in JS
    let svar = ritem(VARS);
    if (svar == "angle") {
        ans = toDegrees(Math.atan(y_vel/x_vel));
    } else if (svar == "initial velocity") {
        ans = Math.sqrt(x_vel**2+y_vel**2);
    } else if (svar == "time") {
        // i copied this from calc.js
        ans = (y_vel+Math.sqrt(y_vel**2+2*9.8*0))/9.8;
    }

    // write and display the text
    let txt = `${ritem(NAMES)} ${ritem(VERBS)} a ${ritem(NOUNS)} with a horizontal velocity of ${x_vel}m/s and an initial vertical velocity of ${y_vel}m/s. What is the ${svar}?`;
    document.getElementById("problem").textContent = txt;

    // clear the entry
    document.getElementById("ans").value = "";
}

problem();

// check the status of the problem (if they got it correct)
function check() {
    let input = document.getElementById("ans").value;
    if (cround(ans) == cround(input)) {
        document.getElementById("result").textContent = input + " is correct! You have been given a new problem.";
        problem();
    } else {
        document.getElementById("result").textContent = `Sorry, but ${input} is incorrect...`;
    }
}