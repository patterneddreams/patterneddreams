const readings=[{"key":"rituals/yule","date":"2026-12-05","label":"5 декабря","title":"Йоль: праздник середины зимы","href":"/rituals/yule/"},{"key":"mythology/gryla","date":"2026-12-12","label":"12 декабря","title":"Гриля и Йольские парни","href":"/mythology/gryla/"},{"key":"rituals/iceland-masquerade","date":"2026-12-19","label":"19 декабря","title":"Исландский обычай переодевания","href":"/rituals/iceland-masquerade/"},{"key":"rituals/iceland-dance-ban","date":"2026-12-26","label":"26 декабря","title":"Запрет танцев на Рождество в Исландии","href":"/rituals/iceland-dance-ban/"}];
const ME_KEY="pd:me";
const READ_PREFIX="winter:";
const badge=document.getElementById("advent-badge");
const badgeTitle=document.getElementById("advent-badge-title");
const badgeDownload=document.getElementById("advent-badge-download");
const progressNote=document.getElementById("advent-progress-note");
function readState(){try{return JSON.parse(localStorage.getItem(ME_KEY)||"{}")||{};}catch{return {};}}
function confirmedReadCount(state=readState()){const map=state.read||{};return readings.filter(item=>Boolean(map[READ_PREFIX+item.key])).length;}
function plural(n,one,few,many){const a=n%10,b=n%100;return a===1&&b!==11?one:a>=2&&a<=4&&(b<12||b>14)?few:many;}
function renderProfile(){if(!progressNote||!badge)return;const done=confirmedReadCount();if(done===readings.length){progressNote.hidden=true;badge.hidden=false;if(badgeTitle)badgeTitle.hidden=false;if(badgeDownload)badgeDownload.hidden=false;}else{progressNote.hidden=false;badge.hidden=true;if(badgeTitle)badgeTitle.hidden=true;if(badgeDownload)badgeDownload.hidden=true;const left=readings.length-done;progressNote.textContent="До ачивки «Эксперт по исландскому Рождеству» осталось "+left+" "+plural(left,"статья","статьи","статей")+". ";}}
async function downloadAchievementCard(){
  if(!badge)return;
  const image=new Image();image.src=badge.src;
  try{await image.decode();}catch{progressNote.textContent="Не получилось подготовить карточку. Попробуй ещё раз.";return;}
  const card=document.createElement("canvas");card.width=1080;card.height=1350;
  const ctx=card.getContext("2d");ctx.fillStyle="#070707";ctx.fillRect(0,0,1080,1350);
  ctx.strokeStyle="#d4a843";ctx.lineWidth=2;ctx.strokeRect(38,38,1004,1274);
  ctx.strokeStyle="rgba(212,168,67,.42)";ctx.lineWidth=1;ctx.strokeRect(54,54,972,1242);
  ctx.fillStyle="#d4a843";ctx.textAlign="center";ctx.font="18px Georgia,serif";ctx.fillText("УЗОРНЫЕ ГРЁЗЫ",540,132);
  ctx.fillStyle="#f0c960";ctx.font="48px Georgia,serif";ctx.fillText("ЭКСПЕРТ ПО",540,220);ctx.fillText("ИСЛАНДСКОМУ РОЖДЕСТВУ",540,280);
  ctx.strokeStyle="rgba(212,168,67,.55)";ctx.beginPath();ctx.moveTo(270,320);ctx.lineTo(810,320);ctx.stroke();
  const art=document.createElement("canvas");art.width=820;art.height=820;const ac=art.getContext("2d",{willReadFrequently:true});ac.drawImage(image,0,0,820,820);colorizeGoatLines(ac,820,820);ctx.drawImage(art,130,350,820,820);ctx.fillStyle="#d4a843";ctx.font="18px Georgia,serif";ctx.fillText("ЗИМНИЙ СПЕШЛ · 2026",540,1240);
  const blob=await new Promise(resolve=>card.toBlob(resolve,"image/png"));if(!blob){if(progressNote)progressNote.textContent="Не получилось сохранить карточку. Попробуй ещё раз.";return;}
  const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="ekspert-po-islandskomu-rozhdestvu.png";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function colorizeGoatLines(ctx,width,height){const pixels=ctx.getImageData(0,0,width,height);const d=pixels.data;for(let i=0;i<d.length;i+=4){const lum=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];const ink=Math.max(0,Math.min(1,(250-lum)/140));d[i]=216;d[i+1]=31;d[i+2]=15;d[i+3]=Math.round(d[i+3]*ink);}ctx.putImageData(pixels,0,0);}
async function prepareGoatImage(img){if(!img||img.dataset.lineArtReady)return;try{await img.decode();const canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(img,0,0);colorizeGoatLines(ctx,canvas.width,canvas.height);img.src=canvas.toDataURL("image/png");img.dataset.lineArtReady="true";}catch(error){console.error("Не удалось подготовить рисунок зимнего спешла",error);}}
function moscowDate(){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Europe/Moscow",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day;}
function renderHome(){const entry=document.querySelector(".advent-special-entry");if(!entry)return;const expires=Date.parse(entry.dataset.expiresAt||"2027-01-01T00:00:00+03:00");if(Date.now()>=expires)entry.hidden=true;}
function make(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node;}
function renderArticle(){const key=location.pathname.split("/").filter(Boolean).join("/");const item=readings.find(x=>x.key===key);const body=document.querySelector(".article-body");if(!item||!body||body.querySelector(".winter-advent-thread"))return;const position=readings.indexOf(item);const section=make("section","winter-advent-thread");section.setAttribute("aria-label","Зимняя нить адвента");section.append(make("p","winter-advent-thread-title","зимний спешл · чтение "+(position+1)+" из "+readings.length));const button=make("button","winter-advent-thread-button","Отметить чтение");button.type="button";const status=make("p","winter-advent-thread-status","Отметь чтение, чтобы оно засчиталось для ачивки в профиле.");function syncButton(){const done=Boolean(readState().read?.[READ_PREFIX+item.key]);button.disabled=done;button.textContent=done?"Чтение отмечено ✓":"Отметить чтение";status.textContent=done?"Эта нить добавлена к зимней ачивке.":"Отметь чтение, чтобы оно засчиталось для ачивки в профиле.";}button.addEventListener("click",()=>{const state=readState();state.v=state.v||1;state.read=state.read||{};state.read[READ_PREFIX+item.key]=Date.now();state.updatedAt=Date.now();try{localStorage.setItem(ME_KEY,JSON.stringify(state));window.dispatchEvent(new CustomEvent("pd:me-change",{detail:state}));syncButton();}catch{status.textContent="Не получилось сохранить отметку в этом браузере.";}});section.append(button,status);const next=readings[position+1];section.append(make("p","winter-advent-next-note",next?"следующий шаг до ачивки":"последний шаг до ачивки"));if(next){const a=make("a","winter-advent-next","Следующая статья · "+next.label+" →");a.href=next.href;section.append(a);}else{section.append(make("p","winter-advent-thread-status","Ты собрала все четыре нити."));}body.append(section);syncButton();window.addEventListener("pd:me-change",syncButton);}
renderHome();renderProfile();renderArticle();prepareGoatImage(document.querySelector('.advent-special-image'));
if(badgeDownload)badgeDownload.addEventListener("click",downloadAchievementCard);
window.addEventListener("pd:me-change",renderProfile);
window.addEventListener("storage",event=>{if(event.key===ME_KEY)renderProfile();});
