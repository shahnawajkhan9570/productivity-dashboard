
// Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.
      //    function runTwice(fn){
      //       fn()
      //       fn()
      //    }
      //    runTwice(function(){
      //       console.log("hello")
      //    })

// Create one pure function that always returns the same output for a given input, and one impure function using a global variable.
            //  function pure(a, b){
            //      console.log(a + b)
            //  }
            //  let global = 0
            //  function impure(a, b){
            //       global++
            //       console.log(a + global)
            //  }
            //  impure(2)
            //  impure(2)

// Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.
            //     function abcd({name, age}){
            //          console.log(name, age)
            //     }
            //     abcd({name: "harsh", age: 27})

// Demonstrate the difference between a normal function and an arrow function when used as object methods.
           //  let obj = {
           //       name: "harsh",
           //       fnc: function(){
           //             console.log(this)
           //       },
           //       fnc2: ()=>{
           //             console.log(this)
           //       },
           //  }
           //  obj.fnc()
           //  obj.fnc2()
             
// Given an array of numbers, use `map()` to create a new array where each number is squared.
            //     let arr = [1, 2, 3, 4, 5]
            //     let newArr = arr.map(function(val){
            //       return val * val
            //     })
            //     console.log(newArr)

// Use `filter()` to get only even numbers from an array.
            // let arr = [1, 2, 3, 4, 5, 6, 8]
            // arr.filter(function(val){
            //       return val%2 === 0
            // })

// * Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`.
            // let salary = [1000, 2000, 3000]
            // let ans = salary.reduce(function(acc, val){
            //       return acc + val
            // }, 0)
            // console.log(ans)

// Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 characters).
            //     let names = ["afzal", "rahul", "abdul", "arju", "raju", "sk"]
            //     let ans = names.every(function(val){
            //       return val.length > 3
            //     })
            //     console.log(ans)

// Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.
            // let user = {
            //       name: "harsh",
            //       age: 27,
            //       email: "har.@har",
            // }
            // Object.freeze(user)
            // user.name = "harshita"
                
            
            // let user = {
            //       age: 27,
            //       email: "har.@har",
            // }
            // Object.seal(user)
            // user.name = "harshita"

// Create a nested object (`user → address → city`) and access the city name inside it.
            //     let obj = {
            //       user: {
            //             name: "harsh",
            //             address: {
            //                   city: "bhopal",
            //             },
            //       },
            //     }
            //     let {city} = obj.user.address
