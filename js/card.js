
function loadCard(element) {
    return/*html*/`
    <div class="card-container">
        <h2>${element.name}</h2>
        <section>
            <div id="types">
                <p id="type">${element.types[0].type.name}</p>
                <p>type</p>
            </div>

            <img src="${element.sprites.front_default}" alt="">
        </section>
    </div>
    `
}

