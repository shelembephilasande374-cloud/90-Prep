let flashcards=[];

function generate(){

const notes=document.getElementById("notes").value;

const sentences=notes.split(".");

flashcards=[];

sentences.forEach(s=>{

if(s.trim().length>10){

flashcards.push({
q:"Explain: "+s.trim(),
a:s.trim()
});

}

});

document.getElementById("summary").innerText=
notes.substring(0,200)+"...";

render();

}

function render(){

const container=document.getElementById("cards");

container.innerHTML="";

flashcards.forEach(card=>{

const div=document.createElement("div");

div.className="card";

div.innerHTML="<b>"+card.q+"</b><div class='back'>"+card.a+"</div>";

div.onclick=()=>{

const back=div.querySelector(".back");

back.style.display=
back.style.display==="block"?"none":"block";

};

container.appendChild(div);

});

}

function saveDeck(){

localStorage.setItem("deck",JSON.stringify(flashcards));

alert("Deck saved");

}

function exportCSV(){

let csv="Question,Answer\n";

flashcards.forEach(c=>{

csv+="${c.q}","${c.a}"\n;

});

const blob=new Blob([csv],{type:"text/csv"});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="flashcards.csv";

link.click();

}