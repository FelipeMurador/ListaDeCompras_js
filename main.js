let listaDeItens = []
let ItemEditar = -1

const form = document.getElementById('form-itens')
const itensInput = document.getElementById("receber-item")
const ulItens = document.getElementById("lista-de-itens")
const ultensComprados = document.getElementById("itens-comprados")

function atualizaLocalStorage() {
    localStorage.setItem('listaDeItens', JSON.stringify(listaDeItens))
}

form.addEventListener("submit", function (evento) {
    evento.preventDefault()
    salvarItem()
    mostrarItem()
    itensInput.value = ''
})

function salvarItem() {
    const comprasItem = itensInput.value.trim()
    if (comprasItem === '') return

    const checarDuplicado = listaDeItens.some(
        (elemento) =>
            elemento.valor.toUpperCase() === comprasItem.toUpperCase()
    )

    if (checarDuplicado) {
        alert("Item já existe")
    } else {
        listaDeItens.push({
            valor: comprasItem,
            checar: false
        })
    }
}

function mostrarItem() {
    ulItens.innerHTML = ''
    ultensComprados.innerHTML = ''

    listaDeItens.forEach((elemento, index) => {
        if (elemento.checar) {
            ultensComprados.innerHTML += `
            <li class="item-compra" data-value="${index}">
              //código omitido

        <div>
            <input type="checkbox" class="is-clickable" />
            <input type="text" class="is-size-5" value="${elemento.valor}" ${index !== Number(itemAEditar) ? 'disabled' : ''}></input>
        </div>

        <div>
            ${ index === Number(itemAEditar) ? '<button onclick="salvarEdicao()"><i class="fa-regular fa-floppy-disk is-clickable"></i></button>' : '<i class="fa-regular is-clickable fa-pen-to-square editar"></i>'}
            <i class="fa-solid fa-trash is-clickable deletar"></i>
        </div>
            </li>`
        } else {
            ulItens.innerHTML += `
            <li class="item-compra" data-value="${index}">
                <div>
                    <input type="checkbox" />
                    <input type="text" value="${elemento.valor}" />
                </div>
                <div>
                    ${
                        index === ItemEditar
                            ? `<button onclick="salvarEdicao()">
                                  <i class="fa-regular fa-floppy-disk"></i>
                               </button>`
                            : `<i class="fa-regular fa-pen-to-square editar"></i>`
                    }
                    <i class="fa-solid fa-trash deletar"></i>
                </div>
            </li>`
        }
    })

    document.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.addEventListener('change', (evento) => {
            const index = Number(
                evento.target.closest('li').getAttribute('data-value')
            )
            listaDeItens[index].checar = evento.target.checked
            mostrarItem()
        })
    })

    // DELETAR
    document.querySelectorAll('.deletar').forEach(btn => {
        btn.addEventListener('click', (evento) => {
            const index = Number(
                evento.target.closest('li').getAttribute('data-value')
            )
            listaDeItens.splice(index, 1)
            mostrarItem()
        })
    })


    editarItens.forEach(i => {
        i.addEventListener('click', (evento) => {
            itemAEditar = evento.target.parentElement.parentElement.getAttribute('data-value')
            mostrarItem()
        });

});


atualizaLocalStorage()
}

