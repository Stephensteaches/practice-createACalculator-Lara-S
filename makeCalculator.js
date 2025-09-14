const rl = require("readline-sync");
let name = rl.question("What is your name? ");
console.log(`Hello, ${name}! Welcome to the calculator program.`);

// returns the absolute value of the number
function absoluteCalculator(num) {
    return Math.abs(num);
}

// returns the power of a number raised to another number
function powerCalculator(base, exponent) {
    return Math.pow(base, exponent);
}

// returns the square root of a number
function squareRootCalculator(sqnum) {
    return Math.sqrt(sqnum);
}

//returns the maximum value from an array of numbers
function maxCalculator(arrMax) {
    return Math.max(...arrMax);
}

//returns the minimum value from an array of numbers
function minCalculator(arrMin) {
    return Math.min(...arrMin);
}

// returns a random integer between two numbers
function randomCalculator(minNum, maxNum) { //minNum is the minimum value, maxNum is the maximum value
    return Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum; // inclusive of both minNum and maxNum requires adding minNum at the end
}

//returns custom rounded value of a number to a specified number of decimal places
function roundCalculator(num, decimalPlaces) {
    const factor = Math.pow(10, decimalPlaces);
    return Math.round(num * factor) / factor;
}
// converting a comma separated string to an array of numbers
function toNumArray(input) {
    const parts = input.split(",").map(s => s.trim()).filter(s => s !== "");
    if (parts.length === 0) {
        console.log("Error: Input cannot be empty, please input at least one number.");
        return null;
    }
    const arr = parts.map(Number);
    if (arr.some(Number.isNaN)) {
        console.log("Error: Please enter only numbers separated by commas.");
        return null;
    }
    return arr;
}

while (true) {

    //Displays the menu options each time the loop runs
    console.log(
        "===Calculator Functions Menu===",
        "\n1. Absolute Value Calculator",
        "\n2. Power Calculator",
        "\n3. Square Root Calculator",
        "\n4. Maximum Value Calculator",
        "\n5. Minimum Value Calculator",
        "\n6. Random Number Generator",
        "\n7. Custom Rounding Calculator",
        "\n0. Exit"
    );

    let choice = rl.questionInt("Please select a function from the menu (0-7): ");
    console.log("Your selected choice is: " + choice);

    if (choice === 1) {// Absolute Value Calculator
        let num = rl.questionFloat("Enter the number: ");
        console.log("The absolute value is: " + absoluteCalculator(num));
        rl.question("\nPress Enter to return to the menu...");
    }

    else if (choice === 2) {// Power Calculator
        let base = rl.questionFloat("Enter the base number: ");
        let exponent = rl.questionFloat("Enter the exponent: ");
        console.log("The result is: " + powerCalculator(base, exponent));
        rl.question("\nPress Enter to return to the menu...");
    }

    else if (choice === 3) {// Square Root Calculator
        let sqnum = rl.questionFloat("Enter the number to find the square root of: ");
        if (sqnum < 0) {
            console.log("Error: Cannot compute the square root of a negative number.");
            rl.question("\nPress Enter to return to the menu...");
        } else {
            console.log("The square root is: " + squareRootCalculator(sqnum));
            rl.question("\nPress Enter to return to the menu...");
        }
    }

    else if (choice === 4) {// Maximum Value Calculator
        let arrMax = toNumArray(rl.question("Enter the series of numbers separated by commas: "));
        if (arrMax) {//only proceed if arrMax is not null
            console.log("The maximum value is: " + maxCalculator(arrMax));
            rl.question("\nPress Enter to return to the menu...");
        } else {
            rl.question("\nPress Enter to return to the menu...");
        }
    }

    else if (choice === 5) {// Minimum Value Calculator
        let arrMin = toNumArray(rl.question("Enter the series of numbers separated by commas: "));
        if (arrMin) {//only proceed if arrMin is not null
            console.log("The minimum value is: " + minCalculator(arrMin));
            rl.question("\nPress Enter to return to the menu...");
        } else {
            rl.question("\nPress Enter to return to the menu...");
        }
    }

    else if (choice === 6) {// Random Number Generator
        let minNum = rl.questionInt("Enter the minimum integer: ");
        let maxNum = rl.questionInt("Enter the maximum integer: ");
        if (minNum > maxNum) {
            console.log("Error: Minimum number cannot be greater than maximum number.");
            rl.question("\nPress Enter to return to the menu...");
        } else {
            console.log("The random number is: " + randomCalculator(minNum, maxNum));
            rl.question("\nPress Enter to return to the menu...");
        }
    }

    else if (choice === 7) {// Custom Rounding Calculator
        let num = rl.questionFloat("Enter the number to round: ");
        let decimalPlaces = rl.questionInt("Enter the number of decimal places to round to: ");
        if (decimalPlaces < 0) {
            console.log("Error: Decimal places cannot be negative.");
        } else {
            console.log("The rounded number is: " + roundCalculator(num, decimalPlaces));
            rl.question("\nPress Enter to return to the menu...");
        }
    }

    else if (choice === 0) {// Exit
        console.log(`Goodbye, ${name}! Thank you for using the calculator program.`);
        break; //break out of while loop
    }
    else {
        console.log("Invalid choice. Please select a valid option from the menu.");
        rl.question("\nPress Enter to return to the menu...");
    }
}

