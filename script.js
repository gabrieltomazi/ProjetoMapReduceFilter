const list = document.querySelector("ul")

function formatCurrency(value){
    const currency = value.toLocaleString('pt-br', {
        style: 'currency',
        currency: 'brl',
    })
    return currency
}



function showAll() {
    list.innerHTML = ''
    menuOptions.forEach(product => {

        list.innerHTML += `
        <li>
            <img class="show" src=${product.src}></img>
            <p class="hamb-name">${product.name}</p>
            <p class="hamb-price">${formatCurrency(product.price)}</p>
        </li>`

    });

}

function discount() {
    list.innerHTML = ''
    menuOptions.map(product => {

        const discounted = {
            ...product,
            price: product.price * 0.9
        }

        list.innerHTML += `
            <li>
                <img class="show" src=${discounted.src}></img>
                <p class="hamb-name">${discounted.name}</p>
                <p class="hamb-price">${formatCurrency(discounted.price)}</p>
            </li>`


    })

}

function sumHamb() {
    const total = menuOptions.reduce((acc, value) => {
        return acc += value.price
    }, 0)
    list.innerHTML = `
        <li>
            <p>O total da lista de hamburgueres é de ${formatCurrency(total)}<p>
        </li>`

}

function filter() {
    list.innerHTML = ''
    menuOptions.filter(product => {
        if (product.vegan) {
            list.innerHTML += `
                <li>
                    <img class="show" src=${product.src}></img>
                    <p class="hamb-name">${product.name}</p>
                    <p class="hamb-price">${formatCurrency(product.price)}</p>
                </li>`
        }

    })
}