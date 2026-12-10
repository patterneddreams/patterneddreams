const readings=[
  {key:"rituals/yule",date:"5 декабря",title:"Йоль: праздник середины зимы",href:"/rituals/yule/"},
  {key:"mythology/gryla",date:"12 декабря",title:"Гриля и Йольские парни",href:"/mythology/gryla/"},
  {key:"rituals/iceland-masquerade",date:"19 декабря",title:"Исландский обычай переодевания",href:"/rituals/iceland-masquerade/"},
  {key:"rituals/iceland-dance-ban",date:"26 декабря",title:"Запрет танцев на Рождество в Исландии",href:"/rituals/iceland-dance-ban/"}
];
const root=document.querySelector(".winter-route");
if(root){
  const list=root.querySelector(".winter-route-list");
  const count=root.querySelector(".winter-route-count");
  const bar=root.querySelector(".winter-route-progress span");
  const status=root.querySelector(".winter-route-status");
  const complete=root.querySelector(".winter-route-complete");
  list.replaceChildren(...readings.map(article=>{
    const li=document.createElement("li");
    li.dataset.key=article.key;
    const link=document.createElement("a");
    link.href=article.href;
    const mark=document.createElement("span");
    mark.className="winter-mark";
    mark.setAttribute("aria-hidden","true");
    const title=document.createElement("span");
    title.textContent=article.date+" · "+article.title;
    link.append(mark,title);
    li.append(link);
    return li;
  }));
  function render(){
    let read={};
    try{read=JSON.parse(localStorage.getItem("pd:me")||"{}").read||{};}catch{}
    const total=readings.filter(article=>Boolean(read[article.key])).length;
    root.querySelectorAll("li[data-key]").forEach(li=>{
      const done=Boolean(read[li.dataset.key]);
      li.classList.toggle("done",done);
      li.querySelector(".winter-mark").textContent=done?"✦":"◇";
    });
    count.textContent=total+" из "+readings.length+" текстов открыто";
    bar.style.width=Math.round(total/readings.length*100)+"%";
    root.querySelector(".winter-route-progress").setAttribute("aria-valuenow",String(total));
    status.textContent=total===readings.length
      ?"Все тексты зимнего календаря открыты."
      :"Открой все четыре статьи, чтобы пройти зимний маршрут.";
    complete.hidden=total!==readings.length;
  }
  render();
  window.addEventListener("pd:me-change",render);
  window.addEventListener("storage",event=>{if(event.key==="pd:me")render();});
}
const special=document.querySelector(".advent-special");
if(special){
  const expires=Date.parse(special.dataset.expiresAt||"2027-01-01T00:00:00+03:00");
  if(Date.now()>=expires)special.hidden=true;
}
