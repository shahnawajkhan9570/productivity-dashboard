// 1. print numbes from 1 to 10.
    //  for(let i=1; i<11; i++){
    //      console.log(i);
    //  }

// 2. print only even Number 1 to 20.
    // for(let i=1; i<21; i++){
    //   if(i%2===0){
    //     console.log(i)
    //   }
    // }

// 3. print Number 10 to 1.
    //  for(i = 10; i>0; i--){
    //   console.log(i)
    //  }

// 4. print the word "yes" 5 times
    // for(let i=0; i<5; i++){
    //   console.log("yes")
    // }

// 5. print wether numbers from 1 to 10 are even or odd. for each number, check: even -> "Even", else -> "odd".
    // for(let i=1; i<11; i++){
    //   if(i%2===0){
    //     console.log(i + " is even")
    //   } else {
    //     console.log(i + " is odd")
    //   }
    // }

// 6. ask user for a number say if it's positive and negative usre prompt() and a Conditional.
      //  let number = +prompt("enter a number")
      //  if(number > 0){
      //    console.log("the number is positive")
      //  } else {
      //    console.log("the number is negative")
      //  }








//  CANCLE, SPACE
  //  let age = prompt("enter age");
  //  if(age === null){
  //   console.error("user pressed cancelled ")
  //  }
  //  else{
  //     if(age.trim() === ""){
  //      console.error("user pressed space enter OK")
  //    }
  //    else{
  //     age = Number(age.trim());
  //    if(isNaN(age)){
  //     console.error("user entered non number")
  //    }
  //    else{
  //     console.log("confirm number")
  //    }
  //    }

  //  }

// OR

// let age = prompt("Enter age")?.trim();

// if (!age) {
//   console.error("Invalid input");
// } else if (isNaN(age)) {
//   console.error("Not a number");
// } else {
//   console.log("Valid number:", Number(age));
// }