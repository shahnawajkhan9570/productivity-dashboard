var main = document.querySelector('main')
var btn = document.querySelector('button')

var arr = ['afzal', 'rahul', 'arju', 'abdul', 'azam', 'naaz', 'kamalu']

btn.addEventListener('click', function(){
   var h1 =  document.createElement('h1')

   var a = Math.floor(Math.random()*arr.length)
   var x = Math.random()*100
   var y =  Math.random()*100

   var c1 = Math.floor(Math.random()*256)
   var c2 = Math.floor(Math.random()*256)
   var c3 = Math.floor(Math.random()*256)

   h1.innerHTML = arr[a]
   
   h1.style.position = 'absolute'
   h1.style.left = x+'%'
   h1.style.top = y+'%'
   h1.style.color =  `rgb(${c1}, ${c2}, ${c3})`


   main.appendChild(h1)

})