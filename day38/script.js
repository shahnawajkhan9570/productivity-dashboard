// - More Function in js - [ Anonymous, High Order, Callback, First Class, Pure Function, Impure Function].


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

      // Pure Function
            // let a = 10
            // function abcd(val){
            //     console.log(val + 2)
            // }
            // abcd(12)
            // abcd(15)

      // Impure Function
            // let a = 10
            // function abcd(val){
            //     console.log(Math.random() + val)
            // }
            // abcd(12)
            // abcd(15)


// - Understanding Scoping in js - [ Global Scoping, Function Scoping].
      
      // Global Scoping
            //  let a = 10
            //  function abcd(){
            //     console.log(a)
            //  }
            //   abcd()

      //  Function Scoping 
            //  function abcd(){
            //     let b = 10
            //     console.log(b)
            //  }
            //   abcd()


// - Understanding - [ Closures, Scoping Rules]

  // Closures  -> eak function hai jo return karta hai function but returning jo hai wo parent function ke variables ko use kare ga. ye hof bhi hote hai
      //     function abcd(){
      //       let a = 10
      //       return function(){
      //             console.log(a)
      //       }
      //     }  

  // Scoping Rules -> 
       
  



// ### ARRAYS

 // - what are arrays in js and how to create an array.
      // let arr = [1, 2, 3, 4, 5]
            //  OR
      // let arr = new Array(1, 2, 3, 4, 5)

 // - Understand how to accessing elemeter in array.
      //  let arr = [11, 25, 30, 44, 75]
      //  console.log(arr[0]) // 11
      //  console.log(arr[2]) // 30

 // Function on array - [push, pop, shift, unshift, indexOf, array destructuring, filter, some, map, reduce, spread operator, slice, reverse, sort, join, toString ].
    
    //   push
      //  let arr = [1, 2, 3, 4, 5]
      //  arr.push(6)

   //   pop
      //  let arr = [1, 2, 3, 4, 5]
      //  arr.pop()

   //   shift
      //  let arr = [1, 2, 3, 4, 5]
      //  arr.shift()

   //   unshift
      //  let arr = [1, 2, 3, 4, 5]
      //  arr.unshift(0)

   //   indexOf
      //  let arr = [1, 2, 3, 4, 5]
      //  arr.indexOf(3)

   //   array destructuring
      //  let arr = [1, 2, 3, 4, 5]
      //  let [a, , b] = arr

   //   filter
      //  let arr = [1, 2, 3, 4, 5]
      //  let filteredArr = arr.filter(function (num) {
      //    return num > 2;
      //  });

   //   some
      //  let arr = [1, 2, 3, 4, 5]
      //  let hasValue = arr.some(function (num) {
      //    return num > 2;
      //  });

   //   map
      //  let arr = [1, 2, 3, 4, 5]
      //  let mappedArr = arr.map(function (num) {
      //    return num * 2;
      //  });

   //   reduce
      //  let arr = [1, 2, 3, 4, 5]
      //  let reducedValue = arr.reduce(function (acc, num) {
      //    return acc + num;
      //  }, 0);

   //   spread operator
      //  let arr = [1, 2, 3, 4, 5]
      //  let newArr = [...arr]

   //   slice
      //  let arr = [1, 2, 3, 4, 5]
      //  let slicedArr = arr.slice(1, 4)
      //  console.log(slicedArr)
       
   //   reverse
      //  let arr = [1, 2, 3, 4, 5]
      //    arr.reverse()
      //    console.log(arr)

   //   sort
      //  let arr = [1, 2, 3, 4, 5]
      //  arr.sort()
      //  console.log(arr)

   //   join
      //  let arr = [1, 2, 3, 4, 5]
      //  let joinedStr = arr.join(" - ")
      //  console.log(joinedStr)
       
   //   toString
      //  let arr = [1, 2, 3, 4, 5]
      //  let toStringStr = arr.toString()
      //  console.log(toStringStr)


//- Iterating Over Array - [ for loop, forEach].

      // for loop
         //    let arr = [1, 2, 3, 4, 5]
         //    for (let i = 0; i < arr.length; i++) {
         //       console.log(arr[i])
         //    }

      // forEach
         //    let arr = [1, 2, 3, 4, 5]
         //    arr.forEach(function (num) {
         //       console.log(num)
         //    })


//- Undrstanding What are Object in js - [ Key value pair].

    //     let obj = {}


// - Creating Objects, Accessing Properties, Deleting Properties, Nested Objects.

      // Creating Objects
            //   let obj = {
            //       name: "shahnawaj",
            //       age: 21,
            //   }
            

      // Accessing Properties
            // let obj = {
            //       name: "shahnawaj",
            //       age: 21,
            // }
            // console.log(obj.name)
            //       // OR
            // console.log(obj['name'])

      // Deleting Properties
            //  let obj = {
            //       name: "shahnawaj",
            //       age: 21,
            //  }
            //  delete obj.age
            //  console.log(obj)

      // Nested Objects
           //     let obj = {
          //      name: "shahnawaj",
          //      age: 21,
          //      address: {
         //            city: "bhopal",
         //            state: "mp"
         //      }
         //     }


