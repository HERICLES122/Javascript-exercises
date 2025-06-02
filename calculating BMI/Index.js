let user = prompt("what is your name ?").trim()
let age = Number(prompt("How old are you ?"))
let heightInput = prompt("What is your height in meters?");
let height = parseFloat(heightInput.replace(",", "."));
let weight = parseFloat(prompt("What is your weight in kilograms?"))

let yearofbirth = 2025 - age 
let BMI = (weight / (height * height))

console.log(`Hello, ${user}. You are ${age} years old, born in ${yearofbirth}.
    You are ${height}m tall, your weight is ${weight}kg, and your BMI is ${BMI}.`)
    