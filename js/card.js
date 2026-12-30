
function loadCard(element) {
    return/*html*/`
    <div class="card-container ${element.types[0].type.name}">
        <h2>${element.name}</h2>
        <section>
            <div id="types">
                ${element.types.map(x => `<p id="type">${x.type.name}</p>`).join(" ")}
            </div>
            <img src="${element.sprites.front_default}" alt="">
        </section>
    </div>`
}