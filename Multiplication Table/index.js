let userNumber = parseInt(prompt("Enter a number, please !"))

for(let n = userNumber; n<= userNumber + 2; n++){
    console.log(`Multiplcation table of your number : ${userNumber}`)
    for( let j = 0; j<=10; j++){
        console.log(n + "x" + j + "=" + (n*j))
    }
}