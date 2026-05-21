// var a = Math.floor(Math.random() * 50)
// console.log(a)


// concept-1

// var box  = document.querySelector('#box')
// var btn = document.querySelector('button')

// btn.addEventListener('click', function(){
//     var c1 = Math.floor(Math.random()*256)
//     var c2 = Math.floor(Math.random()*256)
//     var c3 = Math.floor(Math.random()*256)

//     box.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`
// })


// concept-2

// var arr = ['faisal', 'afzal, abdul', 'kamalu', 'azam', 'naaz']
// var a = Math.floor(Math.random()*arr.length)
// console.log(arr[a])


// concept-3

var arr = [
    {
        team: 'CSK',
        primary: 'yellow',
        secondary: 'blue',
    },
    {
        team: 'RCB',
        primary: 'red',
        secondary: 'black',
    },
    {
        team: 'MI',
        primary: 'blue',
        secondary: 'orange',
    },
    {
        team: 'KKR',
        primary: 'purple',
        secondary: 'gold',
    },
    {
        team: 'GT',
        primary: 'blue',
        secondary: 'white',
    },
    {
        team: 'PBKS',
        primary: 'red',
        secondary: 'gold',
    },
    {
        team: 'DC',
        primary: 'pink',
        secondary: 'blue',
    },

]


var a = Math.floor(Math.random()*arr.length)

var btn = document.querySelector('button')
var h1 = document.querySelector('h1')
var main = document.querySelector('main')


btn.addEventListener('click', function(){
    var num = Math.floor(Math.random()*arr.length)

    h1.innerHTML = arr[num].team
    h1.style.backgroundColor = arr[num]. secondary
    main.style.backgroundColor = arr[num]. primary
})