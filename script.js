const data={
teach:["Mathematics and science, middle and secondary","Lesson planning and classroom management","Assessment and progress monitoring","Student-centered teaching","Online and digital teaching","UCMATH courses","English language teaching (ELT training)"],
sales:["Marketing and sales support","Product promotion","Lead follow-up and customer inquiries","Market research support","Sales reporting and data entry","Customer service","Interest in digital marketing and CRM"],
fly:["Amadeus reservation system","Flight bookings and ticket issuance","Itinerary planning","Cancellations and rebookings","Passenger and travel-document help","Airline operations fundamentals"]};
const list=document.getElementById("skills"),tabs=document.querySelectorAll(".tabs button");
const arSkills={
teach:["تدريس الرياضيات والعلوم للمرحلتين المتوسطة والثانوية","تحضير الدروس وإدارة الصف","التقييم ومتابعة تقدم الطلاب","التعليم المتمحور حول الطالب","التدريس الرقمي وعبر الإنترنت","دورات UCMATH","تدريس اللغة الإنجليزية (تدريب ELT)"],
sales:["دعم التسويق والمبيعات","الترويج للمنتجات","متابعة العملاء المحتملين والرد على الاستفسارات","دعم أبحاث السوق","تقارير المبيعات وإدخال البيانات","خدمة العملاء","اهتمام بالتسويق الرقمي وإدارة علاقات العملاء"],
fly:["نظام الحجز أماديوس (Amadeus)","حجز الرحلات وإصدار التذاكر","تخطيط مسارات الرحلات","الإلغاء وإعادة الحجز","مساعدة المسافرين في وثائق السفر","أساسيات عمليات الطيران"]};
const ar={
"nav a":["المهارات","الخبرات","التعليم","التواصل"],
"h1":["إسلام مقدم<br>علي رحمة"],
"header p":["معلمة رياضيات وعلوم، مع خبرة في حجز تذاكر الطيران والإدارة وخدمة العملاء، وتدريب في التسويق. مقيمة في القاهرة، مصر."],
"header .btn":["تواصل معي","اطّلع على خبراتي"],
"h2":["ما أقدمه","الخبرات","التعليم والتدريب","تواصل معي"],
".tabs button":["التدريس","التسويق والمبيعات","الطيران والسفر"],
".job h3":["معلمة رياضيات وعلوم","معلمة رياضيات وفيزياء","مساعدة حجز وإصدار تذاكر","معلمة UCMATH"],
".job small":["مدرسة القادسية للبنات، 2015–2021","مدرسة نور الهدى للبنات، 2012–2014","مطار الخرطوم الدولي، سنة واحدة","دورات UCMATH"],
".job p":["تحضير الدروس وإعداد الاختبارات ودعم تقدم الطالبات.","تدريس المرحلتين المتوسطة والثانوية، مع التجارب العملية وتنمية مهارة حل المشكلات.","حجز الرحلات وإصدار التذاكر على أماديوس، وإدارة التعديلات والإلغاءات، ومساعدة المسافرين في المسارات والوثائق.","تدريس دورات UCMATH."],
"#edu>p":["<strong>بكالوريوس العلوم والتربية (فيزياء ورياضيات)</strong><br>جامعة الخرطوم، 2012"],
".chips li":["أساسيات التذاكر والسفر (Amadeus)","أساسيات عمليات الطيران","إدارة الأعمال والتسويق","دورات المجلس الثقافي البريطاني (ELT)","مايكروسوفت أوفيس وإكسل","HTML وCSS وأساسيات JavaScript","الدعم الفني","العربية: اللغة الأم","الإنجليزية: متقدمة"],
"#contact .btn":["راسلني على واتساب"],
"footer":["© <span id=\"y\"></span> إسلام مقدم علي رحمة"]};
const en={};for(const s in ar)en[s]=[...document.querySelectorAll(s)].map(e=>e.innerHTML);
let lang="en",tab="teach";
function show(k){tab=k;list.innerHTML=(lang==="ar"?arSkills:data)[k].map(s=>"<li>"+s+"</li>").join("");tabs.forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k))}
function setLang(l){lang=l;const t=l==="ar"?ar:en;for(const s in t)document.querySelectorAll(s).forEach((e,i)=>e.innerHTML=t[s][i]);
document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
document.title=l==="ar"?"إسلام مقدم علي رحمة | الملف الشخصي":"Islam Mogadam Ali Rahma | Portfolio";
document.getElementById("lang").textContent=l==="ar"?"English":"العربية";
document.getElementById("y").textContent=new Date().getFullYear();show(tab);
try{localStorage.setItem("lang",l)}catch(e){}}
tabs.forEach(b=>b.onclick=()=>show(b.dataset.k));
document.getElementById("lang").onclick=()=>setLang(lang==="ar"?"en":"ar");
let saved;try{saved=localStorage.getItem("lang")}catch(e){}
setLang(saved==="ar"?"ar":"en");
document.getElementById("y").textContent=new Date().getFullYear();
