const body = document.getElementsByTagName("body")[0]

function setColor(color) {
    body.style.backgroundColor = color;

}

function randomColor() {
    const red = Math.round(Math.random() * 255)
    const green = Math.round(Math.random() * 255)
    const blue = Math.round(Math.random() * 255)

    const color = `rgb(${red}, ${green}, ${blue})`   // rgb()不是函數! 只是css會認出的指令格式!
    body.style.backgroundColor = color
}











