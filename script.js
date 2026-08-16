// =========================
// BUTTONS
// =========================

const startButton = document.getElementById("startButton");
const readButton = document.getElementById("readButton");
const timeButton = document.getElementById("timeButton");
const backButton = document.getElementById("backButton");
const continueButton = document.getElementById("continueButton");
const yesButton = document.getElementById("yesButton");
const questionTimeButton = document.getElementById("questionTimeButton");
const nextButton = document.getElementById("nextButton");
const understandButton = document.getElementById("understandButton");
const backToQuestionButton = document.getElementById("backToQuestionButton");
const backToLetterButton = document.getElementById("backToLetterButton");


// =========================
// PAGES
// =========================

const page1 = document.querySelector(".page-1");
const page2 = document.querySelector(".page-2");
const page3 = document.querySelector(".page-3");
const page4 = document.querySelector(".page-4");
const page5 = document.querySelector(".page-5");
const page6 = document.querySelector(".page-6");
const page7 = document.querySelector(".page-7");
const page8 = document.querySelector(".page-8");
const page9 = document.querySelector(".page-9");


// =========================
// PAGE 1 → PAGE 2
// START
// =========================

if (startButton) {

    startButton.addEventListener("click", function () {

        page1.classList.remove("active");
        page2.classList.add("active");

    });

}


// =========================
// PAGE 2 → PAGE 3
// READ
// =========================

if (readButton) {

    readButton.addEventListener("click", function () {

        page2.classList.remove("active");
        page3.classList.add("active");

    });

}


// =========================
// PAGE 2 → PAGE 4
// I NEED MORE TIME
// =========================

if (timeButton) {

    timeButton.addEventListener("click", function () {

        page2.classList.remove("active");
        page4.classList.add("active");

    });

}


// =========================
// PAGE 4 → PAGE 2
// BACK
// =========================

if (backButton) {

    backButton.addEventListener("click", function () {

        page4.classList.remove("active");
        page2.classList.add("active");

    });

}


// =========================
// PAGE 3 → PAGE 5
// CONTINUE
// =========================

if (continueButton) {

    continueButton.addEventListener("click", function () {

        page3.classList.remove("active");
        page5.classList.add("active");

    });

}


// =========================
// PAGE 5 → PAGE 6
// YES
// =========================

if (yesButton) {

    yesButton.addEventListener("click", function () {

        page5.classList.remove("active");
        page6.classList.add("active");

    });

}


// =========================
// PAGE 6 → PAGE 7
// CONTINUE
// =========================

if (nextButton) {

    nextButton.addEventListener("click", function () {

        page6.classList.remove("active");
        page7.classList.add("active");

    });

}


// =========================
// PAGE 5 → PAGE 8
// I NEED MORE TIME
// =========================

if (questionTimeButton) {

    questionTimeButton.addEventListener("click", function () {

        page5.classList.remove("active");
        page8.classList.add("active");

    });

}


// =========================
// PAGE 8 → PAGE 9
// I UNDERSTAND
// =========================

if (understandButton) {

    understandButton.addEventListener("click", function () {

        page8.classList.remove("active");
        page9.classList.add("active");

    });

}


// =========================
// PAGE 9 → PAGE 5
// BACK
// =========================

if (backToQuestionButton) {

    backToQuestionButton.addEventListener("click", function () {

        page9.classList.remove("active");
        page5.classList.add("active");

    });

}


// =========================
// PAGE 7 → PAGE 3
// BACK
// =========================

if (backToLetterButton) {

    backToLetterButton.addEventListener("click", function () {

        page7.classList.remove("active");
        page3.classList.add("active");

    });

}