let value 
let user = parseInt(prompt("Enter the choosen option :" +
    "\n1 = Gas , \n2 = Alcool , \n3 = calibrate tires"
))

switch(user){
    case 1:
        let gas = 5 
        value = parseInt(prompt("Enter how much fuel you would like to refuel: "))
        console.log(`You refuel ${value/gas} liters`)
        break;
    case 2:
        let alcool = 3
        value = parseInt(prompt("Enter how much fuel you would like to refuel:"))
        console.log(`You refuel ${value/alcool} liters`)
        break;
    case 3: 
        console.log("Calibrate tires")
        break;
    default:
        console.log("Nothing happened ")
        break;
}