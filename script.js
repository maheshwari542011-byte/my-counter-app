// Step 1: Create counter variable

let count = 0;


// Step 2: Get HTML elements

const countDisplay = document.getElementById("count");

const increaseBtn = document.getElementById("increase");

const decreaseBtn = document.getElementById("decrease");

const resetBtn = document.getElementById("reset");

const increaseFiveBtn = document.getElementById("increaseFive");


// Step 3: Create display function

function updateCounter() {

    countDisplay.textContent = count;

    // Change number color

    if (count > 0) {
        countDisplay.style.color = "green";
    }

    else if (count < 0) {
        countDisplay.style.color = "red";
    }

    else {
        countDisplay.style.color = "blue";
    }

}


// Step 4: Increase counter

increaseBtn.addEventListener("click", function() {

    count++;

    updateCounter();

});


// Step 5: Decrease counter

decreaseBtn.addEventListener("click", function() {

    if (count > 0) {

        count--;

    }

    updateCounter();

});


// Step 6: Reset counter

resetBtn.addEventListener("click", function() {

    count = 0;

    updateCounter();

});


// Step 7: Increase by 5

increaseFiveBtn.addEventListener("click", function() {

    count = count + 5;

    updateCounter();

});