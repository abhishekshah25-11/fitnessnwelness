

function calculateBMI() {
    let w = document.getElementById("weight").value;
    let h = document.getElementById("height").value;
    let a = document.getElementById("bmiResult");

  

    let weight = parseFloat(w);
    let height = parseFloat(h) / 100;

    let bmi = weight / (height * height);

    let result = "";

    if (bmi < 18.5) {
        result = "Underweight";
    }

    if (bmi >= 18.5 && bmi < 25) {
        result = "Normal weight";
    }

    if (bmi >= 25 && bmi < 30) {
        result = "Overweight";
    }

    if (bmi >= 30) {
        result = "Obese";
    }

    a.innerHTML = "BMI: " + bmi.toFixed(1) + " (" + result + ")";
   
}



function showTip() {
    let b = document.getElementById("tipBox");
    b.innerHTML = "Sip water every hour (even 2–3 sips helps your brain and skin).";
}