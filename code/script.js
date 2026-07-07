let cartnum = document.getElementById("cart-num");
let num = 0;
let addToCarts = document.querySelectorAll(".cart");
addToCarts.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    cartnum.style.visibility = "visible";
    num++;
    cartnum.innerHTML = num;
  });
});

const imgs = [
  "https://picsum.photos/400/300?random=1",
  "https://picsum.photos/400/300?random=2",
  "https://picsum.photos/400/300?random=3",
  "https://picsum.photos/400/300?random=4",
  "https://picsum.photos/400/300?random=5",
  "https://picsum.photos/400/300?random=6",
  "https://picsum.photos/400/300?random=7",
  "https://picsum.photos/400/300?random=8",
  "https://picsum.photos/400/300?random=9",
  "https://picsum.photos/400/300?random=10",
];

let PrimaryImg = document.getElementById("Primary-Img")
let SecondaryImg1 = document.getElementById("SecondaryImg1")
let SecondaryImg2 = document.getElementById("SecondaryImg2")
let ImgNavigateNum = -1

function forward(){
  ImgNavigateNum++;
  console.log("p :",PrimaryImg)
  console.log("img nav ;",ImgNavigateNum,"imgs :",imgs.length)

  if (ImgNavigateNum < imgs.length){
    PrimaryImg.src = imgs[ImgNavigateNum]
    SecondaryImg1.src = imgs[ImgNavigateNum + 1]
    SecondaryImg2.src = imgs[ImgNavigateNum + 2]
  }
}

function backward(){
  ImgNavigateNum--;
  console.log("p :",PrimaryImg)
  console.log("img nav ;",ImgNavigateNum,"imgs :",imgs.length)

  if (ImgNavigateNum < imgs.length){
    PrimaryImg.src = imgs[ImgNavigateNum]
    SecondaryImg1.src = imgs[ImgNavigateNum + 1]
    SecondaryImg2.src = imgs[ImgNavigateNum + 2]
  }
}
