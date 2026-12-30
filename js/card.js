// const types = document.getElementById("types");

function loadCard(element) {
    console.log(element);
    
    return/*html*/`
    <div class="card-container">
        <h2>${element.name}</h2>
        <section>
            <div id="types">
                ${element.types.map(x => `<p id="type">${x.type.name}</p>`).join(" ")}
            </div>
            <img src="${element.sprites.front_default}" alt="">
        </section>
    </div>
    `
}
