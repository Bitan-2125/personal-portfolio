const $ = q => document.querySelector(q);
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const projects = [
  {title:"Auralis AI", id:"auralis", repo:"Auralis_AI", tags:["React","FastAPI","PostgreSQL","Groq"],
    short:"A multi-user chat app with streaming replies, document search and citations from the active conversation.",
    detail:["I connected FastAPI to React with Server-Sent Events to stream model replies and stored chat history in PostgreSQL. Users can switch models, manage saved memories and turn web search on or off.",
      "The retrieval pipeline ranks overlapping passages from PDF, DOCX, Markdown, CSV and text files with BM25. Each search stays within the active conversation.",
      "I used expiring database leases to prevent overlapping replies in one chat and wrote 19 tests covering ownership, citations, tool calls and stream failures."],
    art:'<div class="window chat"><div class="rail"><strong><i>✳</i> Auralis AI</strong><span>＋ &nbsp; New chat</span><small>Conversations</small><span>Document search</span><span>Research notes</span></div><div class="chatbody"><div>Chat &nbsp;⌄ <b>•••</b></div><div class="spark">✳</div><strong>What can I help with?</strong><div class="prompt">Ask a question… <i>↑</i></div></div></div>'},
  {title:"SmartFin", id:"smartfin", repo:"Smartfin-Agent-Based-Financial-Advisor", tags:["Python","LangGraph","Flask","Tavily"],
    short:"An editable financial planner that compares savings goals across three return scenarios.",
    detail:["The planner uses decimal arithmetic to estimate debt payoff, monthly savings targets and gaps against inflation-adjusted goals.",
      "I built a four-step LangGraph workflow that analyzes cash flow, calculates projections, searches for market context and generates explanations. Users can keep AI features off and still use the planner.",
      "I added 14 tests and 12 evaluation checks to GitHub Actions. They cover financial calculations, session isolation, consent, data deletion and how the app handles provider outages."],
    art:'<div class="window fin"><div class="finbar"><strong><i>↗</i> SmartFin</strong><span>Overview &nbsp; &nbsp; Goals &nbsp; &nbsp; Scenarios</span><b>•••</b></div><div class="chart"><strong>Goal projection</strong><small>Monthly savings</small><svg viewBox="0 0 340 95"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#35ce9b" stop-opacity=".42"/><stop offset="1" stop-color="#35ce9b" stop-opacity=".03"/></linearGradient></defs><path stroke="#e6ecec" d="M0 20H340M0 45H340M0 70H340M0 94H340"/><path stroke="#b99049" stroke-dasharray="4 4" d="M0 30H340"/><path fill="url(#area)" d="M0 89Q170 76 339 4V95H0Z"/><path d="M0 89Q170 76 339 4" fill="none" stroke="#03986c" stroke-width="3"/><circle cx="275" cy="29" r="5" fill="#03986c" stroke="white" stroke-width="2"/></svg></div></div>'},
  {title:"Coding Assessment Validator",id:"validator",repo:"Coding-Assessment-Question-Bank-Validator",tags:["Python","C++17","SQLite","Hypothesis"],
    short:"A web and command-line tool for checking solutions to 20 algorithm problems and 10 SQL questions.",
    detail:["I built per-case diagnostics, stored test history in SQLite and added charts that show pass rates by difficulty and topic.",
      "I checked SQL queries against independent expected results for empty tables, duplicate values and nulls. I also restricted queries to read-only operations and added timeouts for C++ compilation and execution.",
      "The verification run passed 182 reference cases across Python, C++ and SQL. I configured GitHub Actions to run 27 regression tests and property-based tests with Hypothesis."],
    art:'<div class="window term"><b>● ● ● &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Validation report</b><div>$ python runner.py</div><span>✓ &nbsp; Python &nbsp; 104 passed</span><span>✓ &nbsp; SQL &nbsp; &nbsp; &nbsp; 30 passed</span><span>✓ &nbsp; C++ &nbsp; &nbsp; &nbsp; 48 passed</span></div>'},
  {title:"RadioML",id:"radio",repo:"Deep-Learning-Based-Modulation-Detection",tags:["TensorFlow","Keras","NumPy"],
    short:"Automatic modulation classification with a CNN-LSTM model that distinguishes 11 types of radio signals.",
    detail:["I co-developed a CNN-LSTM classifier using 220,000 radio signal samples. We reserved 44,000 samples for evaluation and used the training data to standardize both signal channels.",
      "The notebook records 57.56% overall accuracy across 20 signal-to-noise levels and 83.53% at 6 dB. We examined errors with normalized confusion matrices and trained a second model with temporal attention."],
    art:'<div class="wave">'+Array.from({length:80},(_,i)=>'<i style="height:'+ (10+Math.abs(67*Math.sin(i*.095)*Math.cos(i*.63)))+'%"></i>').join('')+'</div>'},
  {title:"Multi-PDF RAG", id:"research",repo:"Multi_PDF_RAG_System",tags:["Gemini","LangChain","FAISS","Gradio"],
    short:"Ask questions across multiple PDFs and see page references for answers drawn from text, charts and diagrams.",
    detail:["I built a retrieval-augmented generation (RAG) app in Gradio for asking questions across research papers. PyMuPDF extracts text and embedded images. Gemini describes figures, including chart axes, trends and diagrams.",
      "The app stores embeddings of text and image descriptions in a FAISS index. By default, it retrieves the five closest matches for a question and passes them to Gemini. Each answer includes a list of source pages."],
    art:'<div class="papers"><div class="paper"><b>Research</b><i></i><i></i><i></i><i></i></div><div class="paper"><b>Analysis</b><div class="bars"><s></s><s></s><s></s><s></s><s></s></div><i></i><i></i><i></i></div><div class="ask">Search papers… <b>✦</b></div></div>'},
  {title:"CropCare", id:"cropcare", repo:"Crop-Care", tags:["Flask","scikit-learn","PyTorch","OpenCV"],
    short:"A farming app that recommends crops from soil and weather data and tracks plant health through leaf photos.",
    detail:["CropCare uses a random forest to recommend one of 22 crops. It combines soil nitrogen, phosphorus, potassium and pH with rainfall, temperature and humidity. The training dataset contains 2,200 observations.",
      "For leaf photos, I integrated a PyTorch ResNet9 model that distinguishes 38 healthy and diseased plant categories. OpenCV color masks estimate how much of the leaf appears affected.",
      "The app saves each plant’s results so users can compare photos and follow changes in estimated disease severity over time."],
    art:`<div class="window crop-panel">
      <strong><svg viewBox="0 0 24 24"><path d="M12 22V12Q12 3 23 3Q23 15 12 13M12 16Q1 17 1 7Q11 7 12 16" fill="#479544" stroke="#479544" stroke-width="2"/></svg>CropCare</strong>
      <div class="leaf-row">
        <svg viewBox="0 0 160 160" fill="none">
          <rect width="160" height="160" rx="14" fill="#edf6e6"/>
          <path d="M18 43V20H41M119 20H142V43M142 117V140H119M41 140H18V117" stroke="#82a576" stroke-width="3" stroke-linecap="round"/>
          <path d="M45 115C10 52 79 46 123 29C121 85 116 143 45 115" fill="#72b848"/>
          <path d="M45 115Q93 76 123 29C121 85 116 143 45 115" fill="#348453"/>
          <path d="M31 130Q89 79 116 40M62 100L57 77M62 100L91 102M80 81L77 62M80 81L105 82M96 64L95 51M96 64L109 64" stroke="#d8f4a7" stroke-width="3" stroke-linecap="round"/>
          <g fill="#db9c40" stroke="#ffdb78" stroke-width="2"><circle cx="58" cy="64" r="6"/><circle cx="48" cy="81" r="4"/><circle cx="101" cy="92" r="4"/></g>
        </svg>
        <div><b>Leaf analysis</b><span>Plant health</span><span>Affected area</span><span>Severity history</span></div>
      </div></div>`}
];
const tags = p => '<div class="tags">'+p.tags.map(x=>'<span>'+x+'</span>').join('')+'</div>';
const art = p => '<div class="picture '+p.id+'" aria-hidden="true">'+p.art+'</div>';
function card(p,i){
  return '<article class="project">'+art(p)+'<div class="project-content"><h3><button data-id="'+i+'" aria-haspopup="dialog">'+p.title+icon("arrow")+'</button></h3><p>'+p.short+'</p>'+tags(p)+'</div></article>';
}
$('#cards').innerHTML=projects.map(card).join('');
const dialog=$('dialog');
$('#cards').onclick=e=>{
 const btn=e.target.closest('[data-id]');
 if(!btn)return;
 const p=projects[Number(btn.dataset.id)];
 $('#details').innerHTML='<p class="eyebrow"><i></i>Project overview</p><h2 id="project-title">'+p.title+'</h2>'+tags(p)+p.detail.map(t=>'<p>'+t+'</p>').join('')+'<a class="btn blue" href="https://github.com/Bitan-2125/'+p.repo+'" target="_blank" rel="noopener">'+icon('github')+' View source '+icon('arrow')+'</a>';
 dialog.showModal();dialog.scrollTop=0;
};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
const root=document.documentElement;
function theme(){
 const dark=root.dataset.theme==='dark';
 $('.theme').innerHTML=icon(dark?'sun':'moon');
 $('.theme').setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' mode');
}
theme();
$('.theme').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
 try{localStorage.setItem('bitan-theme',root.dataset.theme)}catch{}
 theme();window.dispatchEvent(new Event('palette'));
};
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('.menu').innerHTML=icon(open?'close':'menu');
 $('.menu').setAttribute('aria-expanded',String(open));
}
$('.menu').onclick=e=>{e.stopPropagation();menu(!$('#nav').classList.contains('open'))};
document.addEventListener('click',e=>{if(!e.target.closest('.menu') && $('#nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('.menu').focus()}});
let timer;
$('#copy').onclick=async()=>{
 const status=$('#status');
 try{await navigator.clipboard.writeText('23uec529@lnmiit.ac.in');status.textContent='Copied';$('#copy').innerHTML=icon('check')}
 catch{const range=document.createRange();range.selectNodeContents($('.email a').firstChild);getSelection().removeAllRanges();getSelection().addRange(range);status.textContent='Email selected'}
 clearTimeout(timer);timer=setTimeout(()=>{status.textContent='';$('#copy').innerHTML=icon('copy')},2200);
};

