const content = document.getElementById("content");
const limit = 20
let offset = 0;
const POKE_API = `https://pokeapi.co/api/v2/pokemon/`;
let myPokemon = [];


async function loadPokemon() {
    const newPokemon = [];
    try {
        const resp = await fetch(POKE_API + `?limit=${limit}&offset=${offset}`);
        if (!resp.ok) {
            throw new Error(`HTTP-Fehler! Status: ${resp.status}`);
        }
        const data = await resp.json();
        const firstUrl = data.results;

        // hole per fetch pokemon url
        for (const item of firstUrl) {
            const detailResp = await fetch(item.url);
            const detailData = await detailResp.json();
            myPokemon.push(detailData);
            newPokemon.push(detailData);
        }
    } catch (error) {
        if (error instanceof Error) {
            console.error('Abruf fehlgeschlagen:', error.message);
        } else {
            console.error('Ein unerwarteter Fehler ist aufgetreten:', error)
        }
    }
    
    showPokemon(myPokemon);
}

function showPokemon(pokemon) {
    pokemon.forEach(element => {
        content.innerHTML += loadCard(element);
    });

}
function loadMoreCard() {
    offset += limit;
    loadPokemon();
    content.innerHTML = "";

}

loadPokemon();
// console.log(myPokemon);