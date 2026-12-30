
function loadCard(element) {
    return/*html*/`
    <div class="card-container ${element.types[0].type.name}">
        <h2>${element.name.charAt(0).toUpperCase() + element.name.slice(1).toLowerCase()}</h2>
        <section>
            <div id="types">
                ${element.types.map(x => `<p id="type">${x.type.name.charAt(0).toUpperCase() + x.type.name.slice(1).toLowerCase()}</p>`).join(" ")}
            </div>
            <img src="${element.sprites.front_default}" alt="">
        </section>
    </div>`
}