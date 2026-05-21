
// - Recognise How Objects Are Stored, Traverse Keys of an Object, Array as Object.

         // Recognise How Objects Are Stored
               //   let obj = {
               //    name: "shahnawaj",
               //    age: 21,
               //    address: {
               //          city: "bhopal",
               //          state: "mp",
               //    }
               //   }

         // Traverse Keys of an Object
         
         
// - Timing Events -> setTimeout(), setInterval(), clearTimeout(), clearInterval().

       // setTimeout() -> ye eak bar chalta hai
           //   setTimeout(function () {
           //     console.log("Hello");
           //   }, 2000);

      // setInterval() -> ye bar bar chalta hai
            //  setInterval(function () {
            //    console.log("Hello");
            //  }, 1000);

      // clearTimeout() -> delayed code ko cancel
            //   let timer = setTimeout(function () {
            //      console.log("Hello");
            //    }, 3000);

            //    clearTimeout(timer);

      // clearInterval() -> repeating loop stop
            //  let timer = setInterval(function () {
            //    console.log("Hello");
            //  }, 1000);

            //  clearInterval(timer);


// - Operation in Objects - [freeze, seal, destructuring, object method, this keyword].

        // freeze
            // let user = {
            //   name: "Khan"
            // };
            // Object.freeze(user);
            // user.name = "Ali";
            // console.log(user.name);

       // seal
      //      let user = {
      //        name: "Khan"
      //      };
      //      Object.seal(user);
      //      user.name = "Ali";
      //      console.log(user.name);

       // destructuring
            //  let user = {
            //    name: "Khan",
            //    age: 20
            //  };
            //  let { name, age } = user;
            //  console.log(name);
   
      // object method
            // let user = {
            //   name: "Khan",
            //   hello: function () {
            //         console.log("Hello");
            //   }
            //   };
            //   user.hello(); 

       // this keyword
            //    let user = {
            //      name: "Khan",
            //      hello: function () {
            //        console.log(this.name);
            //      }
            //    };
            //    user.hello();




// ###  question solve

// 1. write a function sayHello() that prints "Hello js" 
      //  function sayHello(){
      //       console.log("Hello js")
      //  }
      //  sayHello()


// 2. Create a function add(a, b) that returns their sum and log the result
      //      function add (a, b){
      //       return a + b;
      //      }
      //      add(2,5)

// 3. Write a function with a default parameter name = "Guest" that prints "Hi <name>".
            //  function greeting (guest = "Guest"){
            //       console.log(`hi ${guest}`)
            //  }
            //  greeting()

// 4. Use rest parameter to make a function that adds unlimited numbers.
            //   function addUnlimited(...nums){
            //       let sum = 0;
            //       nums.forEach(function(val){
            //             sum = sum + val;
            //       })
            //       console.log(sum)
            //   }
            //   addUnlimited(1, 2, 3)

               // OR

            //   function addUnlimited(...nums){
            //       let sum = 0;
            //       for(let i = 0; i<nums.length; i++){
            //             sum = sum + [i]
            //       }
            //       console.log(sum)
            //   }
            //   addUnlimited(1, 2, 3)

// 5. Create an IIFE that prints " I run instantly".
            //   (function(){
            //       console.log("I run instantly")
            //   })

// 6. make a nested function where the inner one prints a variable from the outer one.
            // function outer(){
            //       let a = 12;
            //       function inner (){
            //             console.log(a)
            //       }
            //       inner()
            // }
            // outer()

// 7. Create an array of 5 fruits. add one at the end and remove one from the beginning.
            //     let arr = ["apple", "mango", "grapes", "banana", "guava"]
            //     arr.push("pear")
            //     arr.unshift(orange)

// 8. use a for loop to print all element of an array.
      //     let arr = [1, 2, 3, 4, 5]
      //     for(let i = 0; i<arr.length; i++){
      //       console.log(arr[i])
      //     }

// 9. Create an object person with keys name, age, nad city, and print each key's value.
            //   let obj =  {
            //       name: "harsh",
            //       age: 27,
            //       city: "bhopal",
            //    }
            //    for(let key in obj){
            //       console.log(obj[key])
            //    }

// 10. Use setTimeout() to log "Time's up!" after 2 second.
      //    setTimeout(function () {
      //       console.log("Time's up!");
      //     }, 2000);