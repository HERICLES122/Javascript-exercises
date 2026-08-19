let hungry = promp("Hello, are you  hungry? YES/NO")
let money  = prompt("Do you have money? YES/NO")
let restaurant = prompt("Is the restaurant opening? YES/NO")

if(hungry === "YES" || money === "NO"){
    console.log("Tonight, the dinner is at home");
}else if(money === "Yes" && restaurant === "YES"){
    console.log("Tonight, the dinner will be at my favourite restaurant!");
}else {
    console.log("Order a delivery!");
}