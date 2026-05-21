// 1. Selection of an Element.

// var h1 = document.querySelector('h1')
// var h2 = document.querySelector('h2')

// console.log(h1)
// console.log(h2)


// 2. Changing HTML.

// var h1 = document.querySelector('h1')

// h1.innerHTML = 'changed'


// 3. Changing CSS.

// var h1 = document.querySelector('h1')

// h1.style.color = 'red'
// h1.style.backgroundColor = 'green'


// 4. Event listeners.

// var h1 = document.querySelector('h1')

// h1.addEventListener('dblclick', function(){
//     h1.innerHTML = 'kaise ho'
// })



var inc = document.querySelector('#inc')
var h1 = document.querySelector('h1')
var dec = document.querySelector('#dec')

var a = 0

inc.addEventListener("click", function(){

    a++
    h1.innerHTML = a
})

dec.addEventListener("click", function(){

    a--
    h1.innerHTML = a
    
})