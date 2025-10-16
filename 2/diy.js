const input = document.getElementById("input1")


function reverseString(str) {
    return str.split("").reverse().join("")
}

function check() {
    const value = input.value
    const reverse = reverseString(value)

    if (value === reverse) {
        alert("palindrome! 666")
    }else{
        alert("not today! :)")
    }
}

input.value = ""    //要指明.value

