let user = parseInt(prompt("Enter the first number : "))
let user1 = parseInt(prompt("Enter the second number :"))
let option = parseInt(prompt("Chose the operation you wish to perform:"
+ "\n1 = +; \n2 = -; \n3 = *; \n4 = /"))

switch(option){
    case 1:
        console.log(`${user} + ${user1} = ${user+user1} `)
        break;
    case 2:
        console.log(`${user} - ${user1} = ${user-user1}`)
        break;
    case 3:
        console.log(`${user} * ${user1} = ${user*user1}`)
        break;
    case 4:
        console.log(`${user} / ${user1} = ${user/user1}`)
        break;
    default:
        console.log("invalid option")
        break;
}