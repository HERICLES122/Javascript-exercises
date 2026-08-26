let user = parseInt(prompt("Enter a number, please!"))

for( let i = 0; i<= user; i++){
    console.log(`Counting up to user's number ${i}`)
}
console.log(" Counting up to user's number by fives ")

for(let i = 0; i<= user; i+= 5){
    console.log(`Counting by five: ${i}`)
}
console.log(" Counting down !")

for( let i = user; i>=0; i-=5){
    console.log(`Counting by five : ${i}`)
}
