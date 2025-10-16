//Capturas de tags
const form = document.querySelector('form');
const inputPoke = document.getElementById('inputPoke');
const pokeImg = document.querySelector('img');
const pokeName = document.querySelector('p');

//Logica 
//assicrono

const fetchAPI = (pokemon) => {
    const result = fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((res) => res.json())
        .then((data) => data);

        return result;
}



//Funcoes 

form.addEventListener('submit', async (event) => {
    event.preventDefault();


    const apiResult = await (fetchAPI(inputPoke.value));


    pokeName.innerText = `${apiResult.name}`;
    pokeImg.src = `${apiResult.sprites.front_default}`;
});


