let age
let hasMembershipCard = false
let hasMoney = false
let openCinema = false

age = Number(prompt("How old are you?"))
let optionMembershipCard = prompt("Do you have a membership card ? (yes/no)").trim().toLowerCase()
let optionHasMoney = prompt("Do you have money ? (yes/no)").trim().toLowerCase()
let optionCinema = prompt("Is the cinema open? (yes/no)").trim().toLowerCase()

if (optionMembershipCard === "yes"){
    hasMembershipCard = true   
}
if(optionHasMoney === "yes"){
    hasMoney = true
}
if(optionCinema === "yes"){
    openCinema = true
}
if(age <14 || !hasMoney ){
    console.log("Movie at home tonight")

}else if(age >=14 && hasMoney && !openCinema){
    console.log("Wacth a streaming movie")

}else{
    if(hasMembershipCard){
        console.log("Let's go to the cinema – half-price ticket!")
    }else{
        console.log("Let's go to the cinema – full price ticket!")
    }
}