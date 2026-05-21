//promises

// let pr = new Promise(function(resolve, reject) {
//   let num = Math.floor(Math.random()*10)

//   if (num>5) {
//     resolve("greater then five");
//   } else {
//     reject("less then five");
//   }
// });

//   pr.then(function(res) {
//     console.log(res);
//   })
//   .catch(function(err) {
//     console.log(err);
//   });


//API CAALS

// fetch(`https://randomuser.me/api/`)

// .then(function(notreadleData){
//     return notreadleData.json()
// })
// .then(function(asliData){
//     console.log(asliData.results[0].name.first)
// })
// .catch(function(err){
//     console.log(err)
// })


//async/await

// let pr = new Promise(function(resolve, reject) {
//   let success = true;

//   if (success) {
//     resolve("✔ Data mil gaya");
//   } else {
//     reject("❌ Error aa gaya");
//   }
// });

// async function abcd(){
//     try{
//         let val = await pr;
//         console.log(val);
//     } catch (err) {
//         console.log(err)
//     }
// }
// abcd()



