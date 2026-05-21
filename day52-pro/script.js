// addEventListener('mousemove',function(e){

//     document.body.style.setProperty("--x",e.clientX + 'px')
//     document.body.style.setProperty("--y",e.clientY + 'px')
// })


addEventListener('mousemove', function(e){
    document.body.style.setProperty("--x", e.clientX + 'px')
    document.body.style.setProperty("--y", e.clientY + 'px')
})

const video = document.getElementById("bgVideo");


function tryPlay() {
    video.play().catch(function() {});
}
tryPlay();


document.addEventListener("click", function() {
    if (video.paused) {
        
        video.muted = false;
        video.volume = 1;
        video.play();
    } else {
        
        video.pause();
    }
});
