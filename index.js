let nameTopic;
let numFC;



//let nameTopic;
function one() {
    nameTopic = document.getElementById("nameTopic").value;
    console.log(nameTopic); 
    }

function two() {
    numFC = document.getElementById("numberFlashcards").value;
    console.log(numFC);
    }
function three() {
    window.location.href = "flashcardCreateCards.html";
}
function backFlashcards() {
    window.location.href = "flashcards.html";
}
function backFlashcardQuestions(){
    window.location.href = "flashcardCreate.html";
}
/*
document.getElementById("submitNameTopic").onclick = function(){
    nameTopic = document.getElementById("nameTopic").value;
    console.log(nameTopic);
}
    */