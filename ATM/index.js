let name
let operation
let idNumber = 0 
let withdraw = 0
let deposit = 0
let value = 0
let total = 1000
let transactionMade = 0
let continuar = true 
let highestValueEntered = 0
let overallTransaction = 0


do{
    name = prompt(`Enter your name : `)
    idNumber = prompt(`Enter you ID number :`)
    value = parseInt(prompt(" Enter the amount of money:"))
    operation = prompt(`Which banking transaction would you like to perform? \nWithdraw (W) \nDeposit (D)`).toUpperCase()

    if(total < 0){
        console.log("Invalid amount. Bank transaction was not completed");
    }else if(operation === "W" && value>total){
        console.log("Insufficient funds. The transaction was not completed.");
    }else if(operation === "W"){
        console.log(`Hello, ${name} ID number ${idNumber}, your current balance is £${total} `);
        total -= value ;
        transactionMade++ ;
        overallTransaction += value 
        if(value > highestValueEntered){
            highestValueEntered = value;
        }
        console.log(`Transaction completed successfully. Your current balance is ${total}`);
    } else if (operation==="D"){
        console.log(`Hello, ${name}, ID number ${idNumber}, your current balance is: ${total}`)
            total += value
            transactionMade++ 
            overallTransaction+= value
        
            if(value > highestValueEntered){
                highestValueEntered = value
            }
            console.log(`Transaction completed successfully. Your current balance is ${total}`);
    }
    continuar = prompt(`Would you like to make another transaction ? \n1 = YES  \n2 = NO`).toUpperCase()
    if(continuar === "2"){
        continuar = false
    }

} while(continuar);

let average = 0
if( transactionMade > 0){
    average = overallTransaction / transactionMade;
}else {
    average = 0;
}
