let numberWins = 125
let numberDefeats = 35

function classification (numberWins, numberDefeats){
   let balance = numberWins - numberDefeats
   let level
   if (balance <= 10){level = "Ferro"}
   else if (balance <= 20){level = "Bronze"}
   else if ( balance <= 50) {level = "Prata"}
   else if ( balance <= 80) {level = "Ouro"}
   else if ( balance <= 90) {level = "Diamante"}
   else if ( balance <= 100) {level = "Lendário"}
   else {level = "Imortal"}
   
   return "O Herói tem de saldo de " + balance + " vitórias" + " e está no nível de " + level
 }

	let result = classification (numberWins, numberDefeats) 
	console.log (result)
 


