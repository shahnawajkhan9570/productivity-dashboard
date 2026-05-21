
// const keyMap = {
//     "A": 28, "S": 29, "D": 30, "F": 31, "G": 32, "H": 33,
//     "J": 34, "K": 35, "L": 36, ";": 37, "'": 38,

//     "Z": 39, "X": 40, "C": 41, "V": 42, "B": 43, "N": 44,
//     "M": 45, ",": 46, ".": 47, "/": 48,

//     "Q": 49, "W": 50, "E": 51, "R": 52, "T": 53, "Y": 54,
//     "U": 55, "I": 56, "O": 57, "P": 58, "[": 59, "]": 60,

//     "1": 61, "2": 62, "3": 63
// };

// document.addEventListener("keydown", function(e) {
//     let key = e.key.toUpperCase();

//     if (keyMap[key]) {
//         let soundNum = keyMap[key];
//         let audio = new Audio("sounds/" + soundNum + ".mp3");
//         audio.play();
//     }
// });




// const keyMap = {
//     "A": 28, "S": 29, "D": 30, "F": 31, "G": 32, "H": 33,
//     "J": 34, "K": 35, "L": 36, ";": 37, "'": 38,

//     "Z": 39, "X": 40, "C": 41, "V": 42, "B": 43, "N": 44,
//     "M": 45, ",": 46, ".": 47, "/": 48,

//     "Q": 49, "W": 50, "E": 51, "R": 52, "T": 53, "Y": 54,
//     "U": 55, "I": 56, "O": 57, "P": 58, "[": 59, "]": 60,

//     "1": 61, "2": 62, "3": 63
// };

// // KEY DOWN = highlight + play sound
// document.addEventListener("keydown", function(e) {
//     let key = e.key.toUpperCase();

//     if (keyMap[key]) {
//         let soundNum = keyMap[key];
//         let audio = new Audio("sounds/" + soundNum + ".mp3");
//         audio.play();

//         // HTML me jis key ka data-sound match kare use .active class do
//         let keyElement = document.querySelector(`.key[data-sound='${soundNum}']`);
//         if (keyElement) {
//             keyElement.classList.add("active");
//         }
//     }
// });

// // KEY UP = highlight remove
// document.addEventListener("keyup", function(e) {
//     let key = e.key.toUpperCase();

//     if (keyMap[key]) {
//         let soundNum = keyMap[key];
//         let keyElement = document.querySelector(`.key[data-sound='${soundNum}']`);
//         if (keyElement) {
//             keyElement.classList.remove("active");
//         }
//     }
// });





// key bg

// const keyMap = {
//     "A": 28, "S": 29, "D": 30, "F": 31, "G": 32, "H": 33,
//     "J": 34, "K": 35, "L": 36, ";": 37, "'": 38,
//     "Z": 39, "X": 40, "C": 41, "V": 42, "B": 43, "N": 44,
//     "M": 45, ",": 46, ".": 47, "/": 48,
//     "Q": 49, "W": 50, "E": 51, "R": 52, "T": 53, "Y": 54,
//     "U": 55, "I": 56, "O": 57, "P": 58, "[": 59, "]": 60,
//     "1": 61, "2": 62, "3": 63
// };

// // KEYDOWN
// document.addEventListener("keydown", function(e) {
//     let key = e.key.toUpperCase();

//     if (keyMap[key]) {
//         let soundNum = keyMap[key];
//         let audio = new Audio("sounds/" + soundNum + ".mp3");
//         audio.play();

//         let keyElement = document.querySelector(`.key[data-sound='${soundNum}']`);
        
//         if (keyElement) {
//             keyElement.classList.add("active");

//             // 🔹 random RGB color
//             var c1 = Math.floor(Math.random() * 256);
//             var c2 = Math.floor(Math.random() * 256);
//             var c3 = Math.floor(Math.random() * 256);

//             keyElement.style.background = `rgb(${c1}, ${c2}, ${c3})`;
//         }
//     }
// });

// // KEYUP
// document.addEventListener("keyup", function(e) {
//     let key = e.key.toUpperCase();

//     if (keyMap[key]) {
//         let soundNum = keyMap[key];
//         let keyElement = document.querySelector(`.key[data-sound='${soundNum}']`);

//         if (keyElement) {
//             keyElement.classList.remove("active");
//             keyElement.style.background = "white"; // reset color
//         }
//     }
// });




    

//body bg

const keyMap = {
    "A": 28, "S": 29, "D": 30, "F": 31, "G": 32, "H": 33,
    "J": 34, "K": 35, "L": 36, ";": 37, "'": 38,
    "Z": 39, "X": 40, "C": 41, "V": 42, "B": 43, "N": 44,
    "M": 45, ",": 46, ".": 47, "/": 48,
    "Q": 49, "W": 50, "E": 51, "R": 52, "T": 53, "Y": 54,
    "U": 55, "I": 56, "O": 57, "P": 58, "[": 59, "]": 60,
    "1": 61, "2": 62, "3": 63
};

document.addEventListener("keydown", function(e) {
    let key = e.key.toUpperCase();

    if (keyMap[key]) {

        // 🔊 Sound
        let soundNum = keyMap[key];
        let audio = new Audio("sounds/" + soundNum + ".mp3");
        audio.play();

        // 🎹 Highlight key
        let keyElement = document.querySelector(`.key[data-sound='${soundNum}']`);
        if (keyElement) {

            // Random RGB
            var c1 = Math.floor(Math.random() * 256);
            var c2 = Math.floor(Math.random() * 256);
            var c3 = Math.floor(Math.random() * 256);

            // Key bg
            keyElement.classList.add("active");
            keyElement.style.background = `rgb(${c1}, ${c2}, ${c3})`;

            // 🌈 Body bg change
            document.body.style.background = `rgb(${c1}, ${c2}, ${c3})`;
        }
    }
});

document.addEventListener("keyup", function(e) {
    let key = e.key.toUpperCase();

    if (keyMap[key]) {
        let soundNum = keyMap[key];
        let keyElement = document.querySelector(`.key[data-sound='${soundNum}']`);

        if (keyElement) {
            keyElement.classList.remove("active");
            keyElement.style.background = "white"; // reset key bg

            // Body ko wapas dark karna (ya koi bhi color)
            document.body.style.background = "#111";
        }
    }
});
