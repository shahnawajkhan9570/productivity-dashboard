// const p = document.querySelector('p')
// const text = p.innerText
// const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

// let iteration = 0

// function randomText(){
//     const str = text.split("").map(function(char,index){
//         if(index < iteration){
//             return char
//         }

//           return characters.split("") [Math.floor(Math.random()*52)]

//     }).join("")

//     p.innerText = str
//     iteration += 0.1
    
// }
// setInterval(randomText, 10)








const para = document.querySelector('p');
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const originalText = para.innerText;
let interval; 

para.addEventListener("mouseenter", () => {
    clearInterval(interval);
    let i = 0;

    interval = setInterval(() => {
        para.innerText = originalText
            .split("")
            .map((char, index) => {
                if (index < i) {
                    return originalText[index];
                }
                return characters[Math.floor(Math.random() * characters.length)];
            })
            .join("");

        i++;
        if (i > originalText.length) clearInterval(interval);
    }, 100);
});



// para.addEventListener("mouseleave", () => {
//     clearInterval(interval);
//     para.innerText = "";

//     let i = 0;
//     const reveal = setInterval(() => {
//         para.innerText = originalText.slice(0, i);
//         i++;

//         if (i > originalText.length) clearInterval(reveal);
//     }, 60);
// });
