const users = [
  {
    fullName: "Emma Thompson",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    profession: "UI/UX Designer",
    description: "Creative designer with a passion for building visually appealing and user-friendly interfaces.",
    tags: ["design", "uiux", "creative", "figma"]
  },
  {
    fullName: "Rahul Sharma",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "Full Stack Developer",
    description: "Developer specializing in modern JavaScript frameworks and scalable backend systems.",
    tags: ["javascript", "react", "node", "fullstack"]
  },
  {
    fullName: "David Wilson",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    profession: "Photographer",
    description: "Capturing moments with a blend of creativity, lighting expertise, and storytelling.",
    tags: ["photography", "art", "editing"]
  },
  {
    fullName: "Aisha Khan",
    image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    profession: "Content Writer",
    description: "Writer with a strong focus on storytelling, blogs, and brand voice development.",
    tags: ["writing", "content", "storytelling"]
  }
];


var sum = ''
users.forEach(function (elem) {
    sum = sum + `<div class="card">
        <img src="${elem.image}" alt="">
        <h1>${elem.fullName}</h1>
        <h2>${elem.profession}</h2>
        <p>${elem.description}</p>
       </div>`
})
var main = document.querySelector('main')

main.innerHTML = sum