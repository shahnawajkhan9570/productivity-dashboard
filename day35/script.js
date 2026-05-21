// 11. Allow only 3 attempts to enter correct password If user gets it right early, stop. If not → “Account locked”

    //    let attempts = 0;
    //    let correctPasword = "khan123";
    //    let userPassword = prompt("enter password");

    //    attempts++;

    //    while (correctPasword !== userPassword) {
    //        if (attempts === 3) {
    //            console.error("Account locked 🔒");
    //            break;
    //        }

    //        userPassword = prompt("enter password");
    //        attempts++;
    //    }

    //    if (correctPasword === userPassword) {
    //        console.log("Login successful ✅");
    //    }
       

// 12. Ask user for words until they type “stop”. Count how many times they typed “yes” Loop until "stop" is typed. Count "yes".

    //   let word = prompt("enter word")
    //   let counter = 0

    //   while (word !== "stop"){
    //     if (word === "yes") counter++
    //     word = prompt("enter word")
    //   }
    //    console.log(`you typed "yes" ${counter} times`)


// 13. Print numbers divisible by 7 from 1 to 50 Use modulo % and loop.

    //   for (let i = 1; i < 51; i++) {
    //     if (i % 7 === 0) {
    //       console.log(i);
    //     }
    //   }


// 14. Sum of all odd numbers from 1 to 30 Add only odd numbers. Print final sum.
   
    //  let sum = 0

    //  for(let i = 1; i < 31; i++){
    //     if (i % 2 !== 0){
    //         sum += i
    //     }
    //  }
    //  console.log(sum)


// 15. Keep asking number until user enters an even number Use while loop. Stop only if input is even.

    //  let number = +prompt("enter a number");

    //  while (number % 2 !== 0) {
    //      number = parseInt(prompt("enter a number"));
    //  }

    //  console.log("You entered an even number!");


// 16. Print numbers between two user inputs Input start and end using prompt() → print all between.

    // let start = prompt("enters start number")
    // let end = prompt("enters end number")
        
    // if (start > end) console.error("start number should be less than end number");   

    // for(let i = start; i <= end; i++){
    //     console.log(i)
    // }


// 17. Print only first 3 odd numbers from 1 to 20 Use loop. Stop with break after 3 odd prints.

    // let count = 0

    // for(let i = 1; i < 21; i++){
    //     if (i % 2 !== 0){
    //         console.log(i)
    //         count++
    //         if (count === 3) break
    //     }
    // }