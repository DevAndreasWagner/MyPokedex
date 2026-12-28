const POKE_API = `https://pokeapi.co/api/v2/pokemon/`;

async function loadPokemon() {
    try {
        const resp = await fetch(POKE_API + `?limit=50`);
        if (!resp.ok) {
            throw new Error(`HTTP-Fehler! Status: ${resp.status}`);
        }
        const data =await resp.json();
        console.log(data);
        
    } catch (error) {
        if (error instanceof Error) {
            console.error('Abruf fehlgeschlagen:', error.message);
        } else {
            console.error('Ein unerwarteter Fehler ist aufgetreten:', error)
        }
    }

}

loadPokemon();