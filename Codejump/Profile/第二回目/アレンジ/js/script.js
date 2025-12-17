const mainVisual = document.querySelector(".main-visual img");

mainVisual.animate(
  {
    opacity: [0,1],
    scale: [1.1,1],
  },
  {
    duration: 1600,
    easing: "ease",
  }
);

//タイトルをふわっと浮かび上がらせる
const showTitle = (entries,obs)=>{
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate({
        opacity: [0,1],
        translate: ["0 2rem",0],
      },
      {
        duration: 1200,
        easing: "ease",
        fill: "forwards",
      });
      //一度ふわっと表示されたら監視をやめる
      obs.unobserve(entry.target);
    }
  });
};

//監視設定
const titleObserver = new IntersectionObserver(showTitle);

//.content-titleを監視するように指示
const contentTitles = document.querySelectorAll(".content-title");
contentTitles.forEach((contentTitle)=>{
  titleObserver.observe(contentTitle);
});

//Bicycleの画像をふわっと浮かび上がらせる

//監視対象が範囲内に現れたら実行する動作
const showItem = (entries,obs)=>{
 entries.forEach((entry) => {
    if (entry.isIntersecting) {
     entry.target.animate({
      opacity: [0,1],
      translate: ["0 2rem",0],
     },
     {
      duration: 1200,
      easing: "ease",
      fill: "forwards",
     });
    //一度ふわっと表示されたら監視をやめる
     obs.unobserve(entry.target);
  }
  });
};

//監視設定
const itemObserver = new IntersectionObserver(showItem);

//.itemを監視するように指示
const items = document.querySelectorAll(".item");
items.forEach((item)=>{
  itemObserver.observe(item);
});