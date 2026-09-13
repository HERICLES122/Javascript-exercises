let note = 0
let gender 
let registerNote
let overallAverage = 0
let men = 0
let womenScoreAbove7 = 0
let highestScoreMen = 0
let condiction = true 
let counter = 1

while(condiction){
    note = parseInt(prompt(`Enter the grade of ${counter}º student:`))
    gender = prompt(`Enter the student's gender (M/F)`).toUpperCase()
    registerNote = prompt(`Would like to register a new student's grade: (S/N)`).toUpperCase()
    counter++

    if(gender === "M"){
        if(note>highestScoreMen){
            highestScoreMen = note
        }
        men++
    }
    if(gender === "F" && note >7){
        womenScoreAbove7++
    }

    if(registerNote === "N"){
        condiction = false
        console.log("Finished the student records.")
    }
    overallAverage += note
}

overallAverage = overallAverage / (counter -1)

console.log(`The student's overall average is ${overallAverage}`)
console.log(`The number of men who sent the note ${men}`)
console.log(`Then number of women who scored above 7 ${womenScoreAbove7}`)
console.log(`The highest score among men was ${highestScoreMen} `)