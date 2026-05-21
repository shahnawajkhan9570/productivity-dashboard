var grow = 0
var btn = document.querySelector('button')
var h2 = document.querySelector('h2')
var inner = document.querySelector('.inner')

btn.addEventListener('click', function () {

   btn.style.pointerEvents = 'none'

   var num = 50+Math.floor(Math.random()*50)

    var int = setInterval(() => {
        grow++
        h2.innerHTML = grow+'%'
        inner.style.width = grow+'%'
    }, num)

    setTimeout(function(){
        clearInterval(int)
        btn.innerHTML = 'Downloaded'
        btn.style.opacity = 0.5
        btn.style.pointerEvents = 'none'
    }, num*100)

})