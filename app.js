const lessons = [
 {id:'parts',cat:'basic',icon:'🧩',title:'Parts of Speech',desc:'Noun, Pronoun, Verb ও Adjective',body:[
  ['সহজভাবে বুঝি','Parts of Speech হলো শব্দের কাজ অনুযায়ী ভাগ।'],
  ['Noun','কোনো ব্যক্তি, স্থান, প্রাণী বা বস্তুর নাম। যেমন: Arafat, school, cat, book.'],
  ['Pronoun','Noun-এর পরিবর্তে বসে। যেমন: I, you, he, she, they.'],
  ['Verb','কাজ বা অবস্থা বোঝায়। যেমন: eat, play, learn, go, am.'],
  ['Adjective','Noun বা Pronoun-এর গুণ বোঝায়। যেমন: good, beautiful, happy.'],
  ['মনে রাখবে','I = আমি, You = তুমি/তোমরা, He = সে (ছেলে), She = সে (মেয়ে), They = তারা.']
 ]},
 {id:'svo',cat:'basic',icon:'🏗️',title:'Subject + Verb + Object',desc:'বাক্য তৈরির মূল নিয়ম',body:[
  ['সহজভাবে বুঝি','ইংরেজি বাক্যে সাধারণত Subject + Verb + Object থাকে।'],
  ['Subject','কে কাজটি করছে? যেমন: I, He, They.'],
  ['Verb','কী কাজ করছে? যেমন: eat, read, play.'],
  ['Object','কাকে বা কীকে নিয়ে কাজটি হচ্ছে? যেমন: rice, a book, football.'],
  ['উদাহরণ','I read a book. = আমি একটি বই পড়ি। এখানে I = Subject, read = Verb, a book = Object.'],
  ['আরও উদাহরণ','He eats rice. = সে ভাত খায়। They play football. = তারা ফুটবল খেলে।']
 ]},
 {id:'be',cat:'basic',icon:'🔤',title:'Am / Is / Are',desc:'Positive, Negative ও Question',body:[
  ['কখন ব্যবহার হয়','বর্তমানের পরিচয়, অবস্থা বা অবস্থান বোঝাতে am/is/are ব্যবহার হয়।'],
  ['নিয়ম','I-এর সঙ্গে am; He/She/It-এর সঙ্গে is; You/We/They-এর সঙ্গে are.'],
  ['Positive','I am a student. = আমি একজন ছাত্র/ছাত্রী। He is happy. = সে খুশি। They are ready. = তারা প্রস্তুত।'],
  ['Negative','Subject + am/is/are + not. উদাহরণ: He is not happy. = সে খুশি নয়।'],
  ['Question','Am/Is/Are + Subject...? উদাহরণ: Are you a student? = তুমি কি ছাত্র/ছাত্রী?']
 ]},
 {id:'present-simple',cat:'present',icon:'🌱',title:'Present Simple Tense',desc:'Do / Does এবং verb-এর নিয়ম',body:[
  ['কাজ','অভ্যাস, নিয়মিত কাজ বা সাধারণ সত্য বোঝায়।'],
  ['Positive Formula','Subject + V1 (+ s/es for he/she/it) + Object.'],
  ['উদাহরণ','I learn English. = আমি ইংরেজি শিখি। He learns English. = সে ইংরেজি শেখে।'],
  ['Negative Formula','Subject + do/does + not + V1. I do not play. He does not play.'],
  ['Question Formula','Do/Does + Subject + V1...? Do you read? Does he read?'],
  ['মনে রাখবে','Does বা does not-এর পরে verb-এর সঙ্গে s/es বসবে না।']
 ]},
 {id:'present-cont',cat:'present',icon:'⏳',title:'Present Continuous',desc:'Am / Is / Are + Verb-ing',body:[
  ['কাজ','এখন কোনো কাজ চলছে বোঝায়।'],
  ['Positive Formula','Subject + am/is/are + Verb-ing.'],
  ['উদাহরণ','I am learning English. = আমি ইংরেজি শিখছি। He is reading. = সে পড়ছে।'],
  ['Negative Formula','Subject + am/is/are + not + Verb-ing.'],
  ['Question Formula','Am/Is/Are + Subject + Verb-ing...?'],
  ['মনে রাখবে','I am; He/She/It is; You/We/They are.']
 ]},
 {id:'past-simple',cat:'past',icon:'🕰️',title:'Past Simple Tense',desc:'V2, did not + V1, Did...?',body:[
  ['কাজ','অতীতে শেষ হয়ে গেছে এমন কাজ বোঝায়।'],
  ['Positive Formula','Subject + V2 + Object. I played football yesterday.'],
  ['Negative Formula','Subject + did not + V1 + Object. I did not play football.'],
  ['Question Formula','Did + Subject + V1 + Object? Did he go to school?'],
  ['গুরুত্বপূর্ণ নিয়ম','Did/did not-এর পরে সবসময় V1 বসবে, V2 নয়।'],
  ['কিছু Verb','go → went, eat → ate, play → played, learn → learned, write → wrote.']
 ]},
 {id:'past-cont',cat:'past',icon:'📖',title:'Past Continuous',desc:'Was / Were + Verb-ing',body:[
  ['কাজ','অতীতের কোনো নির্দিষ্ট সময়ে কাজ চলছিল বোঝায়।'],
  ['Positive Formula','Subject + was/were + Verb-ing. I was reading.'],
  ['Negative Formula','Subject + was/were + not + Verb-ing.'],
  ['Question Formula','Was/Were + Subject + Verb-ing...?'],
  ['মনে রাখবে','I/He/She/It = was; You/We/They = were.'],
  ['উদাহরণ','They were playing football at 5 pm yesterday. = তারা গতকাল বিকেল ৫টায় ফুটবল খেলছিল।']
 ]},
 {id:'future-simple',cat:'future',icon:'🚀',title:'Future Simple Tense',desc:'Will, will not এবং প্রশ্ন',body:[
  ['কাজ','ভবিষ্যতে কোনো কাজ হবে বোঝায়।'],
  ['Positive Formula','Subject + will + V1 + Object.'],
  ['উদাহরণ','I will learn English. = আমি ইংরেজি শিখব। He will eat rice tomorrow. = সে আগামীকাল ভাত খাবে।'],
  ['Negative Formula','Subject + will not + V1 + Object.'],
  ['উদাহরণ','I will not go to school tomorrow. = আমি আগামীকাল স্কুলে যাব না।'],
  ['Question Formula','Will + Subject + V1 + Object?'],
  ['উদাহরণ','Will he go to school tomorrow? = সে কি আগামীকাল স্কুলে যাবে?'],
  ['Negative Question','Will + Subject + not + V1 + Object?'],
  ['উদাহরণ','Will he not play football tomorrow? = সে কি আগামীকাল ফুটবল খেলবে না?'],
  ['মনে রাখবে','Will-এর পরে সবসময় Verb-এর V1 বসবে। He/She/It-এর সঙ্গেও will-ই হবে।']
 ]},
 {id:'future-next',cat:'future',icon:'✨',title:'পরের Future Lesson',desc:'পরে এখানে নতুন Lesson যোগ হবে',body:[['এখনো যোগ হয়নি','এই Lesson পরে যোগ করা হবে।']]}
];
const questions=[
 {bn:'সে কি আগামীকাল ফুটবল খেলবে না?',hint:'Will + he + not + play + football + tomorrow?',answers:['will he not play football tomorrow',"won't he play football tomorrow"]},
 {bn:'তারা কি আগামীকাল ইংরেজি শিখবে?',hint:'Will + they + learn + English + tomorrow?',answers:['will they learn english tomorrow']},
 {bn:'সে কি আগামীকাল স্কুলে যাবে?',hint:'Will + he + go + to school + tomorrow?',answers:['will he go to school tomorrow']},
 {bn:'আমি আগামীকাল ইংরেজি শিখব।',hint:'I + will + learn + English + tomorrow.',answers:['i will learn english tomorrow']},
 {bn:'সে আগামীকাল ভাত খাবে।',hint:'He + will + eat + rice + tomorrow.',answers:['he will eat rice tomorrow']}
];
let qIndex=0,score=Number(localStorage.getItem('mea-score')||0);
const completed=JSON.parse(localStorage.getItem('mea-done')||'[]');
const $=id=>document.getElementById(id);
function renderLessons(){
 const term=$('search').value.toLowerCase(),cat=$('filter').value;
 const shown=lessons.filter(x=>(cat==='all'||x.cat===cat)&&(x.title.toLowerCase().includes(term)||x.desc.toLowerCase().includes(term)));
 $('lessonGrid').innerHTML=shown.length?shown.map(x=>`<article class="lesson ${completed.includes(x.id)?'done':''}"><div class="lesson-top"><span class="lesson-icon">${x.icon}</span><small>${completed.includes(x.id)?'✓ সম্পন্ন':x.id==='future-simple'?'এখন শিখছ':'Lesson'}</small></div><h3>${x.title}</h3><p>${x.desc}</p><button data-id="${x.id}">${completed.includes(x.id)?'আবার পড়ো':'Lesson খুলে দেখো'}</button></article>`).join(''):'<div class="empty">এই নামে কোনো Lesson পাওয়া যায়নি।</div>';
 document.querySelectorAll('.lesson button').forEach(b=>b.addEventListener('click',()=>openLesson(b.dataset.id)));
 $('doneCount').textContent=completed.length;
}
function openLesson(id){ window.location.href = 'lesson.html?id=' + encodeURIComponent(id); }
function showQuestion(){const q=questions[qIndex%questions.length];$('qNumber').textContent=`প্রশ্ন ${qIndex+1}`;$('question').textContent=q.bn;$('answer').value='';$('feedback').textContent='';$('feedback').className='feedback';$('nextBtn').hidden=true;}
$('checkBtn').addEventListener('click',()=>{
 const q=questions[qIndex%questions.length],val=$('answer').value.trim().toLowerCase();
 if(!val){$('feedback').textContent='আগে উত্তরটি লেখো।';$('feedback').className='feedback bad';return;}
 const norm=s=>s.toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();
 if(q.answers.map(norm).includes(norm(val))){$('feedback').textContent='সঠিক হয়েছে! এবার পরের প্রশ্নে যাও। ✓';$('feedback').className='feedback good';score++;localStorage.setItem('mea-score',score);$('quizScore').textContent=score;$('nextBtn').hidden=false;}
 else{$('feedback').textContent='এখনো ঠিক হয়নি। Formula মিলিয়ে আবার চেষ্টা করো।';$('feedback').className='feedback bad';}
});
$('showHintBtn').addEventListener('click',()=>{$('feedback').textContent='ইঙ্গিত: '+questions[qIndex%questions.length].hint;$('feedback').className='feedback';});
$('nextBtn').addEventListener('click',()=>{qIndex++;showQuestion();});
$('search').addEventListener('input',renderLessons);$('filter').addEventListener('change',renderLessons);
$('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');$('themeBtn').textContent=document.body.classList.contains('dark')?'☀️':'🌙';localStorage.setItem('mea-dark',document.body.classList.contains('dark')?'1':'0');});
$('modalClose').addEventListener('click',closeModal);
$('lessonModal').addEventListener('click',e=>{if(e.target.id==='lessonModal')closeModal();});
if(localStorage.getItem('mea-dark')==='1'){document.body.classList.add('dark');$('themeBtn').textContent='☀️';}
$('quizScore').textContent=score;renderLessons();showQuestion();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
