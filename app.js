const $=s=>document.querySelector(s);
const T={
uz:{title:"FINAI – pul bilan oqilona munosabat",nav_plan:"Byudjet",nav_goals:"Maqsadlar",nav_ai:"AI yordamchi",nav_quiz:"Viktorina",h1:"Pulingiz qayerga ketayotganini oʻzingiz boshqaring",lead:"FINAI – oʻsmirlar uchun moliyaviy savodxonlik vositasi: byudjet tuzing, maqsad qoʻying, AI’dan soʻrang va bilimingizni tekshiring.",cta:"Byudjetni boshlash",split_t:"Cho‘ntak pulini taqsimlab koʻring",allow:"Oylik pul",needs:"Ehtiyojlar (50%)",wants:"Istaklar (30%)",sav:"Jamgʻarma (20%)",split_note:"50/30/20 – mashhur boshlangʻich qoidalardan biri, majburiy emas. Oʻz vaziyatingizga moslang.",plan_t:"Byudjet va xarajatlar",plan_s:"Hisob-kitoblar kod bilan bajariladi. Ma’lumotlar faqat shu brauzerda saqlanadi.",inc:"Oylik daromad",add_t:"Xarajat qoʻshish",nm:"Nomi",amt:"Summa",cat:"Kategoriya",add_b:"Xarajatni qoʻshish",tot:"Jami xarajat",left:"Qoldiq",empty_e:"Hali xarajat yoʻq. Birinchisini qoʻshing.",del:"Oʻchirish",err_e:"Nom va 0 dan katta summa kiriting.",cats:["Oziq-ovqat","Transport","Oʻqish","Koʻngilochar","Boshqa"],cur:"soʻm",goals_t:"Jamgʻarma maqsadlari",g_name:"Maqsad nomi",g_ph:"Masalan, noutbuk",g_target:"Kerakli summa",g_add:"Maqsad qoʻshish",g_save:"Jamgʻarmaga qoʻshish",empty_g:"Hali maqsad yoʻq. Birinchisini yarating.",err_g:"Nom va 0 dan katta summa kiriting.",ai_t:"AI yordamchi",ai_s:"Pul haqida savol bering. Javobni sun’iy intellekt yozadi.",q_l:"Savolingiz",q_ph:"Masalan: Inflyatsiya nima?",use_b:"Byudjetimning jami summalarini qoʻshish",ask_b:"Savol berish",ans_ph:"Javob shu yerda chiqadi.",thinking:"Oʻylayapman…",short:"Savolni yozing.",ai_none:"AI serveri ishlamayapti. Serverni ishga tushiring va API kalitni tekshiring.",ai_rate:"Juda koʻp soʻrov. Bir daqiqadan keyin urinib koʻring.",ai_err:"Javob olib boʻlmadi. Keyinroq urinib koʻring.",ai_note:"Bu ta’lim maqsadidagi tushuntirish, moliyaviy maslahat emas. AI xato qilishi mumkin; muhim qarorlar uchun kattalar bilan maslahatlashing.",quiz_t:"Viktorina",quiz_note:"Savollar qoʻlda yozilgan. AI yaratadigan savollar keyingi bosqichda qoʻshiladi.",qn:"Savol",ok:"Toʻgʻri. ",no:"Notoʻgʻri. ",res:"Natija",again:"Qayta boshlash",next:"Keyingi savol",see:"Natijani koʻrish",foot:"FINAI – Teens in AI Global Challenge 2027 prototipi. Bank kartasi yoki parol soʻralmaydi."},
en:{title:"FINAI – smart money habits",nav_plan:"Budget",nav_goals:"Goals",nav_ai:"AI helper",nav_quiz:"Quiz",h1:"Take charge of where your money goes",lead:"FINAI helps teens learn money skills: build a budget, set goals, ask the AI helper and test what you know.",cta:"Start a budget",split_t:"Try splitting your allowance",allow:"Monthly allowance",needs:"Needs (50%)",wants:"Wants (30%)",sav:"Savings (20%)",split_note:"50/30/20 is one popular starting rule, not a requirement. Adapt it to your situation.",plan_t:"Budget and expenses",plan_s:"Calculations are done by code. Your data stays in this browser only.",inc:"Monthly income",add_t:"Add an expense",nm:"Name",amt:"Amount",cat:"Category",add_b:"Add expense",tot:"Total spent",left:"Remaining",empty_e:"No expenses yet. Add your first one.",del:"Delete",err_e:"Enter a name and an amount above 0.",cats:["Food","Transport","Education","Fun","Other"],cur:"UZS",goals_t:"Savings goals",g_name:"Goal name",g_ph:"For example, a laptop",g_target:"Target amount",g_add:"Add goal",g_save:"Add to savings",empty_g:"No goals yet. Create your first one.",err_g:"Enter a name and a target above 0.",ai_t:"AI helper",ai_s:"Ask a question about money. An artificial intelligence writes the answer.",q_l:"Your question",q_ph:"For example: What is inflation?",use_b:"Include my budget totals",ask_b:"Ask",ans_ph:"The answer will appear here.",thinking:"Thinking…",short:"Type your question.",ai_none:"The AI server is not running. Start the server and check the API key.",ai_rate:"Too many requests. Try again in a minute.",ai_err:"Could not get an answer. Try again later.",ai_note:"This is educational information, not financial advice. The AI can make mistakes; talk to an adult before big decisions.",quiz_t:"Quiz",quiz_note:"These questions are hand-written. AI-generated questions come in a later stage.",qn:"Question",ok:"Correct. ",no:"Not quite. ",res:"Score",again:"Start over",next:"Next question",see:"See score",foot:"FINAI – prototype for Teens in AI Global Challenge 2027. It never asks for card numbers or passwords."},
ru:{title:"FINAI – разумное отношение к деньгам",nav_plan:"Бюджет",nav_goals:"Цели",nav_ai:"ИИ-помощник",nav_quiz:"Викторина",h1:"Управляйте тем, куда уходят ваши деньги",lead:"FINAI помогает подросткам освоить финансы: составьте бюджет, поставьте цель, спросите ИИ-помощника и проверьте знания.",cta:"Начать бюджет",split_t:"Разделите карманные деньги",allow:"Деньги на месяц",needs:"Нужды (50%)",wants:"Желания (30%)",sav:"Накопления (20%)",split_note:"50/30/20 – одно из популярных стартовых правил, не обязательное. Подстройте под себя.",plan_t:"Бюджет и расходы",plan_s:"Расчёты выполняет код. Данные хранятся только в этом браузере.",inc:"Доход за месяц",add_t:"Добавить расход",nm:"Название",amt:"Сумма",cat:"Категория",add_b:"Добавить расход",tot:"Всего потрачено",left:"Остаток",empty_e:"Расходов пока нет. Добавьте первый.",del:"Удалить",err_e:"Введите название и сумму больше 0.",cats:["Еда","Транспорт","Учёба","Развлечения","Другое"],cur:"сум",goals_t:"Цели накоплений",g_name:"Название цели",g_ph:"Например, ноутбук",g_target:"Нужная сумма",g_add:"Добавить цель",g_save:"Пополнить",empty_g:"Целей пока нет. Создайте первую.",err_g:"Введите название и сумму больше 0.",ai_t:"ИИ-помощник",ai_s:"Задайте вопрос о деньгах. Ответ пишет искусственный интеллект.",q_l:"Ваш вопрос",q_ph:"Например: Что такое инфляция?",use_b:"Добавить итоги моего бюджета",ask_b:"Спросить",ans_ph:"Здесь появится ответ.",thinking:"Думаю…",short:"Введите вопрос.",ai_none:"ИИ-сервер не запущен. Запустите сервер и проверьте API-ключ.",ai_rate:"Слишком много запросов. Попробуйте через минуту.",ai_err:"Не удалось получить ответ. Попробуйте позже.",ai_note:"Это учебная информация, а не финансовый совет. ИИ может ошибаться; перед важными решениями поговорите со взрослыми.",quiz_t:"Викторина",quiz_note:"Вопросы написаны вручную. Вопросы от ИИ появятся на следующем этапе.",qn:"Вопрос",ok:"Верно. ",no:"Неверно. ",res:"Результат",again:"Начать заново",next:"Следующий вопрос",see:"Показать результат",foot:"FINAI – прототип для Teens in AI Global Challenge 2027. Номера карт и пароли не запрашиваются."}};
const QS={
uz:[{q:"Qaysi biri ehtiyoj?",o:["Maktab daftari","Yangi oʻyin konsoli","Qimmat krossovka"],a:0,e:"Ehtiyoj – oʻqish va hayot uchun zarur narsa. Qolganlari istak."},{q:"Oyiga 100 000 soʻmdan 6 oy jamgʻarsangiz, qancha yigʻiladi?",o:["500 000 soʻm","600 000 soʻm","1 000 000 soʻm"],a:1,e:"100 000 × 6 = 600 000 soʻm."},{q:"Inflyatsiya nima?",o:["Narxlarning umumiy oshishi","Maoshning oshishi","Bank foizining tushishi"],a:0,e:"Narxlar oshsa, bir xil pulga kamroq narsa sotib olinadi."},{q:"Notanish odam karta raqami va SMS-kodni soʻrasa, nima qilasiz?",o:["Beraman, ishonchli koʻrinsa","Hech kimga bermayman","Faqat kodni beraman"],a:1,e:"Karta ma’lumoti va SMS-kodni hech kimga bermang: bu firibgarlik belgisi."},{q:"Daromad 400 000, xarajat 450 000 soʻm. Natija?",o:["50 000 ortiqcha","Teng","50 000 kamomad"],a:2,e:"400 000 − 450 000 = −50 000: xarajat daromaddan oshgan."}],
en:[{q:"Which of these is a need?",o:["School notebook","New game console","Expensive sneakers"],a:0,e:"A need is something required for school and daily life. The others are wants."},{q:"You save 100,000 UZS a month for 6 months. How much do you have?",o:["500,000 UZS","600,000 UZS","1,000,000 UZS"],a:1,e:"100,000 × 6 = 600,000 UZS."},{q:"What is inflation?",o:["A general rise in prices","A rise in salaries","A fall in bank interest"],a:0,e:"When prices rise, the same money buys less."},{q:"A stranger asks for your card number and SMS code. What do you do?",o:["Share it if they seem trustworthy","Share it with no one","Share only the code"],a:1,e:"Never share card details or SMS codes. It is a sign of fraud."},{q:"Income is 400,000 and spending is 450,000 UZS. Result?",o:["50,000 surplus","Break-even","50,000 deficit"],a:2,e:"400,000 − 450,000 = −50,000: spending is above income."}],
ru:[{q:"Что из этого относится к нуждам?",o:["Школьная тетрадь","Новая игровая приставка","Дорогие кроссовки"],a:0,e:"Нужда – то, что необходимо для учёбы и жизни. Остальное – желания."},{q:"Вы откладываете по 100 000 сум в месяц 6 месяцев. Сколько накопится?",o:["500 000 сум","600 000 сум","1 000 000 сум"],a:1,e:"100 000 × 6 = 600 000 сум."},{q:"Что такое инфляция?",o:["Общий рост цен","Рост зарплат","Снижение банковского процента"],a:0,e:"Когда цены растут, на те же деньги покупаешь меньше."},{q:"Незнакомец просит номер карты и SMS-код. Что делать?",o:["Дам, если выглядит надёжно","Никому не дам","Дам только код"],a:1,e:"Никому не сообщайте данные карты и SMS-коды: это признак мошенничества."},{q:"Доход 400 000, расходы 450 000 сум. Итог?",o:["Излишек 50 000","Ноль","Дефицит 50 000"],a:2,e:"400 000 − 450 000 = −50 000: расходы выше дохода."}]};
const COL=["#2F6BFF","#3DDC97","#F5B94A","#B07CFF","#7FA2FF"];
let L;try{L=localStorage.getItem("finai_l")}catch(e){}
if(!T[L])L=(navigator.language||"uz").slice(0,2);if(!T[L])L="uz";
const t=k=>T[L][k]??T.uz[k];
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00A0")+"\u00A0"+t("cur");
const num=v=>{const n=Number(v);return Number.isFinite(n)&&n>=0&&n<=1e9?n:NaN};
const el=(g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
let S={income:0,expenses:[],goals:[]};
try{const r=JSON.parse(localStorage.getItem("finai2"));if(r&&Array.isArray(r.expenses)&&Array.isArray(r.goals))S=r}catch(e){}
const save=()=>{try{localStorage.setItem("finai2",JSON.stringify(S))}catch(e){}};

function split(){const a=num($("#allow").value)||0;
 $("#split").replaceChildren(...[["needs",.5],["wants",.3],["sav",.2]].map(([k,p])=>{const d=el("div");d.append(el("span",t(k)),el("b",fmt(a*p)));return d}))}
function donut(by,tot){
 const ns="http://www.w3.org/2000/svg",s=document.createElementNS(ns,"svg");s.setAttribute("viewBox","0 0 42 42");s.setAttribute("role","img");s.setAttribute("aria-label",t("cats").join(", "));
 const bg=document.createElementNS(ns,"circle");bg.setAttribute("cx",21);bg.setAttribute("cy",21);bg.setAttribute("r",15.9155);bg.setAttribute("fill","none");bg.setAttribute("stroke","#17254B");bg.setAttribute("stroke-width",6);s.append(bg);
 let off=25;
 Object.entries(by).forEach(([i,v])=>{const p=v/tot*100,c=document.createElementNS(ns,"circle");
  [["cx",21],["cy",21],["r",15.9155],["fill","none"],["stroke",COL[i]],["stroke-width",6],["stroke-dasharray",p+" "+(100-p)],["stroke-dashoffset",off]].forEach(([k,x])=>c.setAttribute(k,x));
  s.append(c);off-=p});
 return s}
function renderPlan(){
 const tot=S.expenses.reduce((s,e)=>s+e.amount,0),left=S.income-tot;
 $("#tot").textContent=fmt(tot);const l=$("#left");l.textContent=fmt(left);l.className="big "+(left<0?"neg":"pos");
 const by={};S.expenses.forEach(e=>by[e.cat]=(by[e.cat]||0)+e.amount);
 $("#donut").replaceChildren(...(tot?[donut(by,tot)]:[]));
 $("#cats").replaceChildren(...(tot?Object.entries(by).map(([i,v])=>{const d=el("div"),dot=el("span",null,"dot");dot.style.background=COL[i];d.append(dot,el("span",t("cats")[i]+": "+fmt(v)+" ("+Math.round(v/tot*100)+"%)"));return d}):[el("p",t("empty_e"),"muted")]));
 $("#elist").replaceChildren(...S.expenses.map((e,i)=>{const li=el("li"),b=el("button",t("del"),"ghost");b.type="button";b.onclick=()=>{S.expenses.splice(i,1);save();renderPlan()};li.append(el("span",e.name+" · "+fmt(e.amount)+" · "+t("cats")[e.cat]),b);return li}))}
function renderGoals(){
 $("#glist").replaceChildren(...(S.goals.length?S.goals.map((g,i)=>{
  const w=el("div"),s=el("div",null,"stat"),pc=Math.min(100,g.saved/g.target*100),b=el("div",null,"bar"),f=el("i");w.style.marginTop="1rem";
  s.append(el("b",g.name),el("span",fmt(g.saved)+" / "+fmt(g.target)+" ("+Math.floor(pc)+"%)"));f.style.width=pc+"%";b.append(f);
  const r=el("div",null,"row"),inp=el("input"),add=el("button",t("g_save")),del=el("button",t("del"),"ghost");inp.type="number";inp.min=1;inp.setAttribute("aria-label",g.name);add.type=del.type="button";
  add.onclick=()=>{const n=num(inp.value);if(isNaN(n)||n<=0)return;g.saved=Math.min(g.target,g.saved+n);save();renderGoals()};
  del.onclick=()=>{S.goals.splice(i,1);save();renderGoals()};r.append(inp,add,del);w.append(s,b,r);return w}):[el("p",t("empty_g"),"muted")]))}
$("#allow").addEventListener("input",split);
$("#inc").value=S.income||"";
$("#inc").addEventListener("input",()=>{const n=num($("#inc").value);S.income=isNaN(n)?0:n;save();renderPlan()});
$("#addE").onclick=()=>{const name=$("#en").value.trim(),a=num($("#ea").value);
 if(!name||isNaN(a)||a<=0){$("#eErr").textContent=t("err_e");return}
 $("#eErr").textContent="";S.expenses.push({name,amount:a,cat:Number($("#ec").value)||0});$("#en").value="";$("#ea").value="";save();renderPlan()};
$("#addG").onclick=()=>{const name=$("#gn").value.trim(),n=num($("#gt").value);
 if(!name||isNaN(n)||n<=0){$("#gErr").textContent=t("err_g");return}
 $("#gErr").textContent="";S.goals.push({name,target:n,saved:0});$("#gn").value="";$("#gt").value="";save();renderGoals()};

$("#ask").onclick=async()=>{
 const q=$("#q").value.trim(),out=$("#ans");if(q.length<3){out.textContent=t("short");return}
 const body={question:q,lang:L};
 if($("#useB").checked){body.income=Math.round(S.income);body.spent=Math.round(S.expenses.reduce((s,e)=>s+e.amount,0))}
 $("#ask").disabled=true;out.textContent=t("thinking");
 try{const r=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  if(r.status===429)out.textContent=t("ai_rate");else if(r.status===503)out.textContent=t("ai_none");
  else if(!r.ok)out.textContent=t("ai_err");else out.textContent=(await r.json()).answer}
 catch(e){out.textContent=t("ai_none")}finally{$("#ask").disabled=false}};

let qi=0,score=0;
function showQ(){const b=$("#qbox"),Q=QS[L];
 if(qi>=Q.length){const r=el("button",t("again"));r.type="button";r.onclick=()=>{qi=0;score=0;showQ()};b.replaceChildren(el("h3",t("res")+": "+score+" / "+Q.length),r);return}
 const x=Q[qi],fb=el("p",null,"muted"),nx=el("button",qi==Q.length-1?t("see"):t("next"));fb.setAttribute("aria-live","polite");nx.type="button";nx.hidden=true;nx.onclick=()=>{qi++;showQ()};
 const os=x.o.map((tx,i)=>{const o=el("button",tx,"opt");o.type="button";o.onclick=()=>{os.forEach((y,j)=>{y.disabled=true;if(j===x.a)y.classList.add("good")});if(i===x.a)score++;else o.classList.add("wrong");fb.textContent=(i===x.a?t("ok"):t("no"))+x.e;nx.hidden=false};return o});
 b.replaceChildren(el("p",t("qn")+" "+(qi+1)+" / "+Q.length,"muted"),el("h3",x.q),...os,fb,nx)}

function apply(){document.documentElement.lang=L;document.title=t("title");
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
 document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===L));
 const sel=$("#ec"),v=sel.value||0;sel.replaceChildren(...t("cats").map((c,i)=>{const o=el("option",c);o.value=i;return o}));sel.value=v;
 if(!$("#ans").dataset.used)$("#ans").textContent=t("ans_ph");split();renderPlan();renderGoals();showQ()}
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{L=b.dataset.l;try{localStorage.setItem("finai_l",L)}catch(e){}apply()});
$("#ask").addEventListener("click",()=>{$("#ans").dataset.used="1"});
apply();
