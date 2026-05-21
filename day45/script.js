// 1. setTimeout -> delay

var btn = document.querySelector('button')
var h1 = document.querySelector('h1')

btn.addEventListener('click', function(){

   h1.innerHTML = 'changing user....'

   setTimeout(function(){
      h1.innerHTML = 'hyy harsh'
   }, 2000)
})



// 2. setInterval -> controlled loop

// setInterval(function(){
//    console.log('huu')
// }, 1000)
