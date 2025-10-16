const input = document.getElementById("input1")  // getElementById() 找 id!



function reverseString(str) {
    return str.split("").reverse().join("")
}

function check() {
    const value = input.value
    const reverse = reverseString(value)    // 放入value

    if (value === reverse) {
        alert("PALINDROME!")
    } else {
        alert("not today!")
    }
    
    input.value = ""
}




