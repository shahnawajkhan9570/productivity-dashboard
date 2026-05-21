// const reels = [
//   {
//     isMuted : true,
//     username: "travel_with_adi",
//     likeCount: 12400,
//     isLiked: false,
//     commentCount: 320,
//     caption: "Exploring hidden waterfalls today 🌊✨",
//     video: "./reels/video1.mp4",
//     userProfile: "https://placehold.co/100x100?text=A",
//     shareCount: 210,
//     isFollowed: true
//   },
//   {
//     isMuted : true,
//     username: "foodie_riya",
//     likeCount: 9800,
//     isLiked: true,
//     commentCount: 185,
//     caption: "Street food hits different 😋🔥",
//     video: "./reels/video2.mp4",
//     userProfile: "https://placehold.co/100x100?text=R",
//     shareCount: 142,
//     isFollowed: false
//   },
//   {
//     isMuted : true,
//     username: "fit_mania",
//     likeCount: 15200,
//     isLiked: false,
//     commentCount: 450,
//     caption: "No excuses! Monday motivation 💪",
//     video: "./reels/video3.mp4",
//     userProfile: "https://placehold.co/100x100?text=F",
//     shareCount: 294,
//     isFollowed: true
//   },
//   {
//     isMuted : true,
//     username: "tech_guru",
//     likeCount: 21000,
//     isLiked: false,
//     commentCount: 510,
//     caption: "This gadget is insane 😳⚡",
//     video: "./reels/video4.mp4",
//     userProfile: "https://placehold.co/100x100?text=T",
//     shareCount: 330,
//     isFollowed: false
//   },
//   {
//     isMuted : true,
//     username: "dance_vibes",
//     likeCount: 33400,
//     isLiked: true,
//     commentCount: 702,
//     caption: "Quick choreo! Try this step 👉🕺",
//     video: "./reels/video5.mp4",
//     userProfile: "https://placehold.co/100x100?text=D",
//     shareCount: 421,
//     isFollowed: true
//   },
//   {
//     isMuted : true,
//     username: "nature_clicks",
//     likeCount: 8700,
//     isLiked: false,
//     commentCount: 120,
//     caption: "Golden hour never disappoints 🌅",
//     video: "./reels/video6.mp4",
//     userProfile: "https://placehold.co/100x100?text=N",
//     shareCount: 81,
//     isFollowed: true
//   },
//   {
//     isMuted : true,
//     username: "funny_boy",
//     likeCount: 28900,
//     isLiked: true,
//     commentCount: 640,
//     caption: "POV: When your friend says 'trust me' 😂",
//     video: "./reels/video7.mp4",
//     userProfile: "https://placehold.co/100x100?text=FB",
//     shareCount: 392,
//     isFollowed: false
//   },
//   {
//     isMuted : true,
//     username: "code_with_sam",
//     likeCount: 4300,
//     isLiked: false,
//     commentCount: 92,
//     caption: "One line JS trick that helps a LOT! 💡",
//     video: "./reels/video8.mp4",
//     userProfile: "https://placehold.co/100x100?text=S",
//     shareCount: 54,
//     isFollowed: true
//   },
//   {
//     isMuted : true,
//     username: "car_addict",
//     likeCount: 17800,
//     isLiked: true,
//     commentCount: 310,
//     caption: "Cold start of this beast 🔥🔥",
//     video: "./reels/video9.mp4",
//     userProfile: "https://placehold.co/100x100?text=C",
//     shareCount: 266,
//     isFollowed: false
//   },
//   {
//     isMuted : true,
//     username: "makeup_queen",
//     likeCount: 26500,
//     isLiked: false,
//     commentCount: 540,
//     caption: "Soft glam look for today ✨💄",
//     video: "./reels/video10.mp4",
//     userProfile: "https://placehold.co/100x100?text=M",
//     shareCount: 310,
//     isFollowed: true
//   }
// ];


// var allReels  = document.querySelector('.all-reels')



// function addData(){
//   var sum = ''
// reels.forEach(function(elem,idx){
//     sum = sum + ` <div class="reels">
//             <video autoplay loop ${elem.isMuted?'muted':''} src="${elem.video}"></video>
//             <div class="mute" id=${idx}>
//             ${elem.isMuted?'<i class="ri-volume-mute-line"></i>':'<i class="ri-volume-up-line"></i>'}
            
//         </div>
//             <div class="bottom">
//                 <div class="user">
//                     <img src="${elem.userProfile}" alt="">
//                     <h4>${elem.username}</h4>
//                     <button id=${idx} class='follow'>${elem.isFollowed?'unfollow':'follow'}</button>
//                 </div>
//                 <h3>${elem.caption}</h3>
//             </div>
//             <div class="right">
//                 <div id=${idx} class="like">
//                     <h4 class="like-icon icon">${elem.isLiked?'<i class=" love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
//                     <h6>${elem.likeCount}</h6>
//                 </div>
//                 <div class="comment">
//                     <h4 class="comment-icon icon" ><i class="ri-chat-1-line"></i></h4>
//                     <h6>${elem.commentCount}</h6>
//                 </div>
//                 <div class="share">
//                     <h4 class="share-icon icon" ><i class="ri-share-forward-line"></i></h4>
//                     <h6>${elem.shareCount}</h6>
//                 </div>
//                 <div class="menu">
//                     <h4 class="menu-icon icon" ><i class="ri-more-2-fill"></i></h4>
//                 </div>
//             </div>
//         </div>`
// })

// allReels.innerHTML = sum

// }

// addData()

// allReels.addEventListener('click',function(dets){

// if(dets.target.className == 'like'){
//   if(!reels[dets.target.id].isLiked){
//       reels[dets.target.id].likeCount++ 
//       reels[dets.target.id].isLiked = true
//   }else{
//     reels[dets.target.id].likeCount--
//     reels[dets.target.id].isLiked = false
//   }

//   addData()
  
// }
// if(dets.target.className == 'follow'){
//   if(!reels[dets.target.id].isFollowed){
//       reels[dets.target.id].isFollowed = true
//   }else{
//     reels[dets.target.id].isFollowed = false
//   }

//   addData()
  
// }

//   if(dets.target.className == 'mute'){
//   if(!reels[dets.target.id].isMuted){
//       reels[dets.target.id].isMuted = true
//   }else{
//     reels[dets.target.id].isMuted = false
//   }

//   addData()
  
// }
  
// })




const reels = [
  {
    isMuted : true,
    username: "travel_with_adi",
    likeCount: 12400,
    isLiked: false,
    commentCount: 320,
    caption: "Exploring hidden waterfalls today 🌊✨",
    video: "./reels/video1.mp4",
    userProfile: "https://placehold.co/100x100?text=A",
    shareCount: 210,
    isFollowed: true
  },
  {
    isMuted : true,
    username: "foodie_riya",
    likeCount: 9800,
    isLiked: true,
    commentCount: 185,
    caption: "Street food hits different 😋🔥",
    video: "./reels/video2.mp4",
    userProfile: "https://placehold.co/100x100?text=R",
    shareCount: 142,
    isFollowed: false
  },
  {
    isMuted : true,
    username: "fit_mania",
    likeCount: 15200,
    isLiked: false,
    commentCount: 450,
    caption: "No excuses! Monday motivation 💪",
    video: "./reels/video3.mp4",
    userProfile: "https://placehold.co/100x100?text=F",
    shareCount: 294,
    isFollowed: true
  },
  {
    isMuted : true,
    username: "tech_guru",
    likeCount: 21000,
    isLiked: false,
    commentCount: 510,
    caption: "This gadget is insane 😳⚡",
    video: "./reels/video4.mp4",
    userProfile: "https://placehold.co/100x100?text=T",
    shareCount: 330,
    isFollowed: false
  },
  {
    isMuted : true,
    username: "dance_vibes",
    likeCount: 33400,
    isLiked: true,
    commentCount: 702,
    caption: "Quick choreo! Try this step 👉🕺",
    video: "./reels/video5.mp4",
    userProfile: "https://placehold.co/100x100?text=D",
    shareCount: 421,
    isFollowed: true
  },
  {
    isMuted : true,
    username: "nature_clicks",
    likeCount: 8700,
    isLiked: false,
    commentCount: 120,
    caption: "Golden hour never disappoints 🌅",
    video: "./reels/video6.mp4",
    userProfile: "https://placehold.co/100x100?text=N",
    shareCount: 81,
    isFollowed: true
  },
  {
    isMuted : true,
    username: "funny_boy",
    likeCount: 28900,
    isLiked: true,
    commentCount: 640,
    caption: "POV: When your friend says 'trust me' 😂",
    video: "./reels/video7.mp4",
    userProfile: "https://placehold.co/100x100?text=FB",
    shareCount: 392,
    isFollowed: false
  },
  {
    isMuted : true,
    username: "code_with_sam",
    likeCount: 4300,
    isLiked: false,
    commentCount: 92,
    caption: "One line JS trick that helps a LOT! 💡",
    video: "./reels/video8.mp4",
    userProfile: "https://placehold.co/100x100?text=S",
    shareCount: 54,
    isFollowed: true
  },
  {
    isMuted : true,
    username: "car_addict",
    likeCount: 17800,
    isLiked: true,
    commentCount: 310,
    caption: "Cold start of this beast 🔥🔥",
    video: "./reels/video9.mp4",
    userProfile: "https://placehold.co/100x100?text=C",
    shareCount: 266,
    isFollowed: false
  },
  {
    isMuted : true,
    username: "makeup_queen",
    likeCount: 26500,
    isLiked: false,
    commentCount: 540,
    caption: "Soft glam look for today ✨💄",
    video: "./reels/video10.mp4",
    userProfile: "https://placehold.co/100x100?text=M",
    shareCount: 310,
    isFollowed: true
  }
];


var allReels  = document.querySelector('.all-reels')



function addData(){
  var sum = ''
reels.forEach(function(elem,idx){
    sum = sum + ` <div class="reels">
            <video autoplay loop ${elem.isMuted?'muted':''} src="${elem.video}"></video>
            <div class="mute" id=${idx}>
            ${elem.isMuted?'<i class="ri-volume-mute-line"></i>':'<i class="ri-volume-up-line"></i>'}
            
        </div>
            <div class="bottom">
                <div class="user">
                    <img src="${elem.userProfile}" alt="">
                    <h4>${elem.username}</h4>
                    <button id=${idx} class='follow'>${elem.isFollowed?'unfollow':'follow'}</button>
                </div>
                <h3>${elem.caption}</h3>
            </div>
            <div class="right">
                <div id=${idx} class="like">
                    <h4 class="like-icon icon">${elem.isLiked?'<i class=" love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
                    <h6>${elem.likeCount}</h6>
                </div>
                <div class="comment">
                    <h4 class="comment-icon icon" ><i class="ri-chat-1-line"></i></h4>
                    <h6>${elem.commentCount}</h6>
                </div>
                <div id=${idx} class="save">
                     <h4 class="save-icon icon">${elem.isSave?'<i class="ri-bookmark-fill"></i>':'<i class="ri-bookmark-line"></i>'}</h4>
                </div>
                <div class="share">
                    <h4 class="share-icon icon" ><i class="ri-share-forward-line"></i></h4>
                    <h6>${elem.shareCount}</h6>
                </div>
                <div class="menu">
                    <h4 class="menu-icon icon" ><i class="ri-more-2-fill"></i></h4>
                </div>
            </div>
        </div>`
})

allReels.innerHTML = sum

}

addData()

allReels.addEventListener('click',function(dets){

if(dets.target.className == 'like'){
  if(!reels[dets.target.id].isLiked){
      reels[dets.target.id].likeCount++ 
      reels[dets.target.id].isLiked = true
  }else{
    reels[dets.target.id].likeCount--
    reels[dets.target.id].isLiked = false
  }

  addData()
  
}
if(dets.target.className == 'follow'){
  if(!reels[dets.target.id].isFollowed){
      reels[dets.target.id].isFollowed = true
  }else{
    reels[dets.target.id].isFollowed = false
  }

  addData()
  
}

  if(dets.target.className == 'mute'){
  if(!reels[dets.target.id].isMuted){
      reels[dets.target.id].isMuted = true
  }else{
    reels[dets.target.id].isMuted = false
  }

  addData()
  
}
if(dets.target.className == 'save'){
  if(!reels[dets.target.id].isSave){
      reels[dets.target.id].isSave = true
  }else{
    reels[dets.target.id].isSave = false
  }

  addData()
  
}

  
})
