const readings=[
  {key:"rituals/yule",title:"Йоль: праздник середины зимы",href:"/rituals/yule/"},
  {key:"mythology/gryla",title:"Гриля и Йольские парни",href:"/mythology/gryla/"},
  {key:"rituals/iceland-dance-ban",title:"Запрет танцев на Рождество в Исландии",href:"/rituals/iceland-dance-ban/"},
  {key:"rituals/iceland-masquerade",title:"Исландский обычай переодевания",href:"/rituals/iceland-masquerade/"}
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
    title.textContent=article.title;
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
