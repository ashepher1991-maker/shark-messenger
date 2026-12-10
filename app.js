const chats=[
 {id:1,name:"Алексей",letter:"А",color:"#34475a",status:"в сети",preview:"Давай сегодня поиграем?",time:"21:42",messages:[{text:"Привет! Как дела?",mine:false,time:"21:38"},{text:"Всё отлично, а у тебя?",mine:true,time:"21:40"},{text:"Давай сегодня поиграем?",mine:false,time:"21:42"}]},
 {id:2,name:"Друзья 🦈",letter:"🦈",color:"#31534e",status:"группа · 8 участников",preview:"Илья: ахах, отлично 😂",time:"20:16",messages:[{text:"Кто сегодня свободен?",mine:false,time:"20:10"},{text:"Я буду чуть позже",mine:true,time:"20:13"},{text:"ахах, отлично 😂",mine:false,time:"20:16"}]},
 {id:3,name:"Аня",letter:"А",color:"#63475d",status:"была недавно",preview:"Отправила стикер ❤️",time:"Вчера",messages:[{text:"Отправила стикер ❤️",mine:false,time:"18:05"}]},
 {id:4,name:"Проект",letter:"P",color:"#5b553d",status:"группа · 4 участника",preview:"Ты: готово!",time:"Пн",messages:[{text:"Макет уже готов?",mine:false,time:"16:20"},{text:"готово!",mine:true,time:"16:24"}]}
];
let current=1;let media=0;
const $=s=>document.querySelector(s);
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function renderList(){const q=$("#search").value.toLowerCase();$("#chatList").innerHTML=chats.filter(c=>c.name.toLowerCase().includes(q)).map(c=>`<div class="chat-item ${c.id===current?'active':''}" data-id="${c.id}"><div class="avatar" style="background:${c.color}">${c.letter}</div><div class="chat-meta"><div class="chat-meta-top"><b>${c.name}</b><time>${c.time}</time></div><p>${c.preview}</p></div></div>`).join("");document.querySelectorAll(".chat-item").forEach(el=>el.onclick=()=>selectChat(+el.dataset.id))}
function selectChat(id){current=id;const c=chats.find(x=>x.id===id);$("#headName").textContent=c.name;$("#headStatus").textContent=c.status;$("#headAvatar").textContent=c.letter;$("#headAvatar").style.background=c.color;$("#detailAvatar").textContent=c.letter;$("#detailAvatar").style.background=c.color;$("#detailName").textContent=c.name;$("#detailStatus").textContent=c.status;renderMessages();renderList();$(".app").classList.add("chat-open")}
function renderMessages(){const c=chats.find(x=>x.id===current);$("#messages").innerHTML='<div class="day-label">СЕГОДНЯ</div>'+c.messages.map(m=>`<div class="bubble-row ${m.mine?'mine':''}">${m.mine?'':`<div class="mini-avatar">${c.letter}</div>`}<div class="bubble">${m.image?`<img src="${m.image}">`:escapeHtml(m.text)}<time>${m.time}</time></div></div>`).join("");$("#messages").scrollTop=$("#messages").scrollHeight;$("#mediaCount").textContent=media?`${media} фото`:"Пока нет фотографий"}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function send(text,image){if(!text.trim()&&!image)return;const c=chats.find(x=>x.id===current);const time=new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});c.messages.push({text:text.trim(),image,mine:true,time});c.preview=image?"Фото":text;c.time=time;renderMessages();renderList();$("#messageInput").value=""}
$("#composer").addEventListener("submit",e=>{e.preventDefault();send($("#messageInput").value)});
$("#search").addEventListener("input",renderList);
$("#attachBtn").onclick=()=>$("#photoInput").click();
$("#photoInput").onchange=e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{media++;send("",reader.result)};reader.readAsDataURL(f);e.target.value=""};
$("#stickerBtn").onclick=()=>$("#stickerPop").classList.toggle("show");
document.querySelectorAll("#stickerPop button").forEach(b=>b.onclick=()=>{send(b.textContent);$("#stickerPop").classList.remove("show")});
$("#callBtn").onclick=$("#detailCall").onclick=()=>toast("Демо: голосовой звонок — подключим серверную часть");
$("#videoBtn").onclick=$("#detailVideo").onclick=()=>toast("Демо: видеозвонок — подключим серверную часть");
$("#newChat").onclick=()=>{const name=prompt("Имя нового контакта или группы:");if(!name?.trim())return;const id=Math.max(...chats.map(c=>c.id))+1;chats.unshift({id,name:name.trim(),letter:name.trim()[0].toUpperCase(),color:"#365c56",status:"новый чат",preview:"Начните общение",time:"сейчас",messages:[]});selectChat(id)};
$("#groupsBtn").onclick=()=>toast("Групповые чаты уже доступны в списке");
$("#profileBtn").onclick=()=>toast("Профиль: Михаил · настройки профиля добавим следующим шагом");
$("#settingsBtn").onclick=()=>toast("Настройки появятся в следующей версии");
$("#backBtn").onclick=()=>$(".app").classList.remove("chat-open");
renderList();selectChat(1);
