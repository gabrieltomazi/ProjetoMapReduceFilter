
const list = document.querySelector("ul")

let myLi = '';

function showAll(productsArray) {
    myLi = ''
    productsArray.forEach(product => {

        myLi += `
                <li>
                    <img class="show" src = ${product.src}></img>
                    <p class="hamb-name">${product.name}</p>
                    <p class="hamb-price">R$${product.price}</p>
                </li>`
    });

    list.innerHTML = myLi

}

function discount() {
    const discountedMenu = menuOptions.map(product => ({
        ...product,
        price: product.price * 0.9,

    }))
    showAll(discountedMenu)
}

// { name: 'X-Salada', price: 30, vegan: false, src: 'assets/xsalada.jpeg' }

function sumHamb() {

    const total = menuOptions.reduce((acc, value) => acc += value.price, 0)

    list.innerHTML = `
    <li>
        <p>O valor total dos hamburgueres é de ${total}</p>
    </li>`
    list.style.justifyContent = 'center'

}

function filter() {
    list.innerHTML = ''
    menuOptions.filter(product => {

        if (product.vegan === true) {
            list.innerHTML += `
                <li>
                    <img class="show" src = ${product.src}></img>
                    <p class="hamb-name">${product.name}</p>
                    <p class="hamb-price">R$${product.price}</p>
                </li>`
        }
        

    })

}


