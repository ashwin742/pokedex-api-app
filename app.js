
    const resultBox = document.getElementById("result-box");
    const pokeName = document.getElementById("poke-name");
    const pokePic = document.getElementById("pokepic");
    const errorMsg = document.getElementById("error-msg");
    const input = document.getElementById("poke-input");


    input.addEventListener("keydown", function(event){
      if(event.key === "Enter"){
        getPokemon();
      }
    });

async function getPokemon() {
   const name = input.value.trim().toLowerCase();
   if(!name) return;

   //result old results and old errors
   resultBox.classList.remove("show");
   errorMsg.style.display = "none";

   const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + name);

   //check if the api sent back an error

   if(!response.ok){
    errorMsg.innerText = `No Pokemon named "${name}" found. Check the spelling`;
    errorMsg.style.display = "block";
    return;
   }

   const data = await response.json();
   console.log(data)
   pokeName.innerText = data.name;
   pokePic.src = data.sprites.front_default;

   resultBox.classList.add("show");

}