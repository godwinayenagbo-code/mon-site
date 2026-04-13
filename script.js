// let nombreSecret = Math.floor(Math.random()*100)+ 1 ; 

// function verifier() {
// 	let guess = document.getElementbyId("guess").Value; 
// 	let message = document.getElementbyId("message"); 

// 	if(guess == "") {
// 		message.textContent = " Trop grand "; 
// 	} 
// 	else if(guess < nombreSecret) {
// 		message.textContent = "Trop petit !"
// 	}
// else {
// 	message.textContent = "Bravo! Tu as trouvé ! "
// }




let nombreSecret = 5;

function verifier() {
    let valeur = document.getElementById("nombre").value;

    if (valeur == nombreSecret) {
        document.getElementById("resultat").textContent = "Bravo 🎉";
    } else {
        document.getElementById("resultat").textContent = "Essaie encore 😅";
    }
}
