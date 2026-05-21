//all callback hell question pratices

// QUESTION 1 — Very Easy (Warming up)

// **Task (Hindi):** Ek function banao `afterDelay`

// **Requirements:**
// - Ye function do cheezein lega:
//   1. `time` (milliseconds)
//   2. `callback` function
// - Given `time` ke baad `callback` call kare
// - Callback ke andar `"Callback executed"` print hona chahiye

// **Use case:**
// > “2 second baad ek kaam karna hai”

// **Goal:**
// - Samajhna ki callback delay ke baad kaise execute hota hai
// - Ye `setTimeout` + callback connection hai

//SOLVE
// function afterDelay(time, cb){
//     setTimeout(function(){
//         cb("callback executed")
//     }, time)
// }

// afterDelay(2000, function(data){
//     console.log(data)
// })


// QUESTION 2 — Intermediate (Data flow)

// **Task (Hindi):** Ek function banao `getUser`

// **Requirements:**
// - `getUser` `username` lega
// - 1 second ke baad `callback` ko ek object de:
//   - `id`
//   - `username`

// **Then:**
// - Callback ke andar ek aur function call karo `getUserPosts`

// **`getUserPosts` requirements:**
// - `userId` lega
// - 1 second ke baad `callback` ko `posts` ka array de

// **Final output:**
// - User ka `username` print ho
// - Fir uske `posts` print ho

// **Goal:**
// - Samajhna ki ek async ka result next async ko kaise milta hai
// - Callback chaining practice


//SOLVE
// function getUser(username, cb){
//   console.log("getting user details...")
//   setTimeout(function(){
//     cb({id: 41, username: "harsh"})
//   },1000)
// }
// function getUserPost(id, cb){
//     console.log("getting user post...")
//     setTimeout(function(){
//          cb(["hello", "hyyy", "byyy"])
//     }, 2000)
// }
// getUser("harsh", function(data){
//     getUserPost(data.id, function(allpost){
//         console.log(data.username, allpost)
//     })
// })


// QUESTION- 3 — Intermediate (Callback dependency — thoda painful)

// **Task (Hindi):** Teen functions banao:

// 1. `loginUser`
//    - 1 second baad callback ko `user` object de
// 2. `fetchPermissions`
//    - `userId` lega
//    - 1 second baad callback ko `permissions` array de
// 3. `loadDashboard`
//    - `permissions` lega
//    - 1 second baad callback ko `"Dashboard loaded"` bole

// **Flow:**
// - Pehle `loginUser`
// - Uske andar `fetchPermissions`
// - Uske andar `loadDashboard`
// - Final output console mein print ho

// **Goal:**
// - Callback nesting ko feel karna
// - Yehi structure baad mein callback hell banta hai

//SOLVE
// function loginUser(username, cb){
//     console.log("loggin in user...")
//     setTimeout(function(){
//         cb({id: 1234, username: "harsh"})
//     }, 1000)
// }
// function fetchPermissions(id, cb){
//     console.log("fetching permissions...")
//     setTimeout(function(){
//         cb(["read", "write", "delete"])
//     },2000)
// }
// function loadDashboard(permissions, cb){
//     console.log("loading dashboard...")
//     setTimeout(function(){
//         cb()
//     },3000)
// }

// loginUser("user", function(userdata){
//     fetchPermissions(userdata, function(permissions){
//         loadDashboard(permissions, function(){
//             console.log("👍dashboard loaded")
//         })
//     })
// })
