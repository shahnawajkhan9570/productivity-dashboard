

// function getWeather(city){
//     let apikey = `90f4396826c51b2dfc3b766929f601b2`
//     fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
// )

//     .then(raw => raw.json())
//     .then(result =>{
//         console.log(result)
//     })
// }
// getWeather("bhopal")

or

// async function getWeather(city){

//     try{
//         let apikey = `90f4396826c51b2dfc3b766929f601b2`;

//         let raw = await fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric` );

//          if(!raw.ok){
//              throw new Error("City not found.")
//          }
//          let real =  await raw.json()
//          if(real.main.temp < 0){
//             console.warn(`too cold out there... ${real.main.temp}°C`)
//          }
//          else if(real.main.temp > 32){
//             console.warn(`oo hot out there...${real.main.temp}°C`)
//          }
//          else{
//             console.log(real)
//          }
//     }
//     catch(err){
//         console.log(err.message);
//     }
    
// }
// getWeather("darbhanga");



//Q-2

// const users = [
//     "aksh@hu.com",
//     "hdhs@js.com",
//     "jsns@jfhj.com",
// ]
// function sendEmail(email){
//     return new Promise((resolve,reject)=>{

//         let time = Math.floor(Math.random()*5)
//         setTimeout(function(){
//            let probability = Math.floor(Math.random()*10)
//            if(probability <=5 ) resolve("email successfully send..");
//            else reject("email not send..")
//         },time*1000)
//     })
// }
// async function sendEmails(userlist){
//     let allresponses = userlist.map(function(email){
//        return sendEmail(email)
//         .then(function(data){
//             return data
//         })
//         .catch(function(err){
//             return err
//         })
//     })
//     let ans = await Promise.all(allresponses)
//     ans.forEach(function(status){
//         console.log(status)
//     })
// }
// sendEmails(users)

