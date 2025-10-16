let items = ["read","buy"]

const itemsDiv = document.getElementById("items")


function renderItems() {
    itemsDiv.innerHTML = ""
    items.forEach((item,idx)  => {

        const container = document.createElement("div")
        container.style.marginBottom = ("15px")

        const text = document.createElement("p")
        text.style.marginRight = ("20px")
        text.style.display = ("inline")
        text.textContent = item
        
        const button = document.createElement("button")
        button.textContent = "delete"
        button.onclick = () => removeItem(idx)

        container.appendChild(text)
        container.appendChild(button)

        itemsDiv.appendChild(container)
    }) 
}

const input = document.getElementById("itemInput")

function addItem() {
    const value = input.value
    if (!value) {
        alert("you cannot add empty item")
        return      
    }
    items.push(value)
    renderItems()
    input.value = ""
    saveItems()
}

function removeItem(idx) {
    items.splice(idx,1)
    renderItems()
    saveItems()
}

function saveItems() {
    const stringItems = JSON.stringify(items)
    localStorage.setItem("items",stringItems)
}


function loadItems() {
    const oldItems = localStorage.getItem("items")
    if (oldItems) {
        items = JSON.parse(oldItems)
    } else {
        items = []
    }
    renderItems()
}

document.addEventListener("DOMContentLoaded",loadItems)







