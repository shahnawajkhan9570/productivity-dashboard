// ### FUNCTIONS
   
    //  function abcd( ye parameter hota hai ){
    //     console.log("hello bhopal")
    //  }
    //  abcd( ye arguments hota hai )      // jitna bar chalaye ge ustna bar call karna padhe ga
     
    
    // function doSomething(){
    //     console.log(arguments [0])
    // }
    // doSomething(15,42,33,74,45)


// ### arrow functions

    // let abcd = () => {
    //     console.log("hello")
    // }
    // abcd()


// - Understanding function in js and why its widely  used -> [ parameter, arguments, rest parameter, hoisting, variable hoisting, function hoisting]

    // ### parameter, arguments

                     //parameter
    //   function abcd (age, name){

    //   }
    //   abcd(12, "harsh")
          // arguments


    // ### rest parameter
   
        // function abcd(...rest){
        //     console.log(rest)
        // }
        // abcd(12, "harsh", 45)


    // ### hoisting
    
        // console.log(x)
        // var x = 10


    // ### function hoisting
   
        // abcd()
        // function abcd(){
        //     console.log("hello")
        // }



// - parameters in js- [required, destructured, reste, Default]

    // required
       //    function abcd(a, b, c, d){
       //     console.log(a, b, c, d)
       //    }
       //    abcd(1, 2, 3, 4)

   // destructured
      //    function abcd({name, age}){
      //     console.log(name, age)
      //    }
      //    abcd({name: "harsh", age: 12})

   // reste
      //    function abcd(...val){
      //     console.log(val)
      //    }
      //    abcd(1,5,8,4,)

   // Default 
      // function abcd (a, b = 5){
      //     console.log(a, b)
      // }
      // abcd(10)


// - arguments in js- [position, default, spread]

      // position
        //  function abcd(a, b, c){
        //     console.log(a, b, c)
        //  }
        //   abcd(1, 2, 3)

     // spread
        //  function abcd (a, b, c){
        //     console.log(a, b, c)
        //  }
        //  let arr = [1, 2, 3]
        //  abcd(...arr)


// - classic function, Nested function (function withn function), Scope Chain, in js
    
    // classic function
        //  function abcd(){
        //     console.log("hello")
        //  }
        //   abcd()

    // Nested function
        // function outer(){
        //     function inner(){
        //        console.log("hello")
        //     }
        //     inner()
        // }
        // outer()

    // Scope Chain
        // function outer(){
        //     let a = 10
        //     function inner(){
        //         console.log(a)
        //     }
        //     inner()
        // }
        // outer()


//  - Understanding Immediately Invoked Function Expression (IIFE).
           
        // ( function(){
        //     console.log("hello")
        // }) ();


// - More Function in js - [Arrow Function OR Fat Arrow, Anonymous, High Order, Callback, First Class, Pure Function, Impure Function].

       // Arrow Function
          //   let abcd = ()=> {
          //     console.log("hello")
          //   }
          //   abcd()

      // Fat Arrow
            // let fnc =  () => {
            //     console.log("hello")
            //  }
            //  fnc()

      // Anonymous
            //  let abcd = function(){
            //     console.log("hello")
            //  }
            //  abcd()

      // High Order
            //   function abcd(){
            //     return function(){
            //         console.log("hello")
            //     }
            //   }
            //    let innerFunction = abcd()
            //     innerFunction()

      // Callback
          //    function hello(callback) {
          //       console.log("Hello");
          //       callback();
          //     }
          //     hello(function () {
          //       console.log("Bye");
          //     });

      // First Class
          //     let sayHello = function () {
          //       console.log("Hello");
          //    };
          //     sayHello();
