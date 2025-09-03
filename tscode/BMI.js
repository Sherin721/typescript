function toNumber(input) {
    if (typeof input === "number") {
        return input;
    }
    if (typeof input === "string") {
        var parsed = parseFloat(input);
        if (!isNaN(parsed))
            return parsed;
    }
    return null;
}
function calculateBMI(height, weight) {
    var h = toNumber(height);
    var w = toNumber(weight);
    if (h === null || w === null || h <= 0 || w <= 0) {
        console.error("Invalid height or weight.");
        return null;
    }
    var bmi = w / (h * h);
    var category;
    if (bmi < 18.5) {
        category = "Underweight";
    }
    else if (bmi < 25) {
        category = "Normal weight";
    }
    else if (bmi < 30) {
        category = "Overweight";
    }
    else {
        category = "Obese";
    }
    return { bmi: bmi, category: category };
}
var userHeight = "1.75";
var userWeight = 68;
var result = calculateBMI(userHeight, userWeight);
if (result) {
    console.log("BMI: ".concat(result.bmi.toFixed(2), ", Category: ").concat(result.category));
}
