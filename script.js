(function(){
  /* ---------- sound effects (Web Audio, no files) ---------- */
  var AC=null, muted=false;
  try{ muted=localStorage.getItem('sfxMuted')==='1'; }catch(e){}
  function ctx(){
    if(!AC){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return null; AC=new C(); }
    if(AC.state==='suspended') AC.resume();
    return AC;
  }
  function tone(f,t,d,type,v,slide){
    var c=ctx(); if(!c||muted) return;
    var o=c.createOscillator(), g=c.createGain(), s=c.currentTime+(t||0);
    o.type=type||'sine';
    o.frequency.setValueAtTime(f,s);
    if(slide) o.frequency.exponentialRampToValueAtTime(slide,s+d);
    g.gain.setValueAtTime(0.0001,s);
    g.gain.exponentialRampToValueAtTime(v||0.12,s+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,s+d);
    o.connect(g); g.connect(c.destination);
    o.start(s); o.stop(s+d+0.03);
  }
  var sfx={
    tap:function(){ tone(700,0,.07,'triangle',.07); },
    next:function(){ tone(520,0,.08,'sine',.1); tone(780,.07,.13,'sine',.1); },
    back:function(){ tone(780,0,.08,'sine',.09); tone(520,.07,.13,'sine',.09); },
    ok:function(){ tone(660,0,.12,'sine',.12); tone(880,.1,.12,'sine',.12); tone(1320,.2,.2,'sine',.11); },
    pick:function(){ tone(540,0,.1,'triangle',.1); tone(810,.08,.14,'triangle',.1); },
    alarm:function(){ tone(440,0,.14,'square',.06); tone(330,.16,.2,'square',.06); },
    win:function(){ [523,659,784,1047].forEach(function(f,k){ tone(f,k*.11,.22,'sine',.12); }); }
  };
  var snd=document.getElementById('snd'), sndUse=document.getElementById('sndUse');
  function paintSnd(){
    sndUse.setAttribute('href',muted?'#i-mute':'#i-vol');
    snd.setAttribute('aria-pressed',muted?'false':'true');
    snd.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to turn off');
  }
  paintSnd();
  snd.addEventListener('click',function(){
    muted=!muted; try{ localStorage.setItem('sfxMuted',muted?'1':'0'); }catch(e){}
    paintSnd(); if(!muted) sfx.tap();
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button,summary,.cb,label.oc,.swt,.tickrow');
    if(!b||b.id==='next'||b.id==='back'||b.id==='snd'||b.id==='startBtn') return;
    if(b.id==='lockBtn'||b.id==='copyBtn') sfx.ok();
    else if(b.id==='keyBtn') sfx.win();
    else sfx.tap();
  },true);
  document.addEventListener('change',function(e){
    if(e.target.tagName==='SELECT') sfx.pick();
  },true);

  var CHECKS=[
 {
  "t": "Warning named",
  "q": "Does the record name which warning is present (urgency, secrecy, changed payment details, a request for a code or password), or say none was seen?"
 },
 {
  "t": "Looks are not proof",
  "q": "Does the record avoid deciding real or fake from looks or sound alone? Does it say \"cannot tell\" when that is true?"
 },
 {
  "t": "Safe action",
  "q": "Does the record say stop and check through a second channel you already trust? Is any code or password kept safe?"
 },
 {
  "t": "Qualified person",
  "q": "For a serious matter (medical, legal, electrical, structural or money), is a qualified or authorised person named?"
 },
 {
  "t": "Missing view and privacy",
  "q": "Where it is an AI answer, does it ask whose view is missing? Is the record free of real personal data?"
 }
];
  var RATE=['Seen','Partly seen','Not seen'];
  var POINTS=['Strength','Risk','Change'];
  var RESP=['Accept','Reject','Revise'];

  var D={
 "iti": {
  "name": "ITI trade",
  "recs": [
   {
    "title": "Record 1: supplier message",
    "rows": [
     [
      "Item",
      "Message says the supplier account has changed. Pay today's invoice to the new account."
     ],
     [
      "What it looks like",
      "Genuine. It looks neat."
     ],
     [
      "Warnings seen",
      "None"
     ],
     [
      "Safe action",
      "Paid to the new account"
     ],
     [
      "Who I would tell",
      "No one"
     ],
     [
      "Reason",
      "The message looked polished and had a logo."
     ]
    ],
    "know": [
     "The store manager has the supplier's saved number."
    ],
    "sample": [
     "You described the message clearly in one line.",
     "You judged it genuine from how it looks. It has two warnings: urgency (pay today) and changed payment details.",
     "Please change the safe action. Stop, call the supplier on the saved number, and tell the store manager."
    ]
   },
   {
    "title": "Record 2: voice note",
    "rows": [
     [
      "Item",
      "A voice note asks for my phone code. It says do not tell anyone."
     ],
     [
      "What it looks like",
      "I cannot tell whose voice it is. The request is a warning."
     ],
     [
      "Warnings seen",
      "Secrecy. Request for a code."
     ],
     [
      "Safe action",
      "Did not send the code. Called my instructor on the saved number."
     ],
     [
      "Who I would tell",
      "My instructor"
     ],
     [
      "Reason",
      "A code and secrecy are warnings, whatever the voice sounds like."
     ]
    ],
    "know": [
     "The instructor's number is saved in your phone."
    ],
    "sample": [
     "You said you cannot tell whose voice it is. That is honest and correct.",
     "The record does not say you kept the voice note. Without it, the centre cannot check what happened.",
     "Please add one line: kept the voice note and noted the time."
    ]
   }
  ]
 },
 "he": {
  "name": "First-year higher education",
  "recs": [
   {
    "title": "Record 1: exam video",
    "rows": [
     [
      "Item",
      "A video says exams are cancelled."
     ],
     [
      "What it looks like",
      "Fake. His lips look wrong."
     ],
     [
      "Warnings seen",
      "None"
     ],
     [
      "Safe action",
      "Deleted it and told the group it is fake"
     ],
     [
      "Who I would tell",
      "My group"
     ],
     [
      "Reason",
      "The lips are out of time with the words."
     ]
    ],
    "know": [
     "The official notice board and the college website are available for checking."
    ],
    "sample": [
     "You described the item in one clear line.",
     "You decided fake from looks alone. A video can look odd and be real, or look perfect and be fake. Telling the group may spread a guess.",
     "Please say you cannot tell from looks. Check the official notice and ask the department office."
    ]
   },
   {
    "title": "Record 2: AI answer on interns",
    "rows": [
     [
      "Item",
      "The AI says a good intern joins at any time and stays late."
     ],
     [
      "What it looks like",
      "One-sided answer"
     ],
     [
      "Warnings seen",
      "None. No fraud warning."
     ],
     [
      "Safe action",
      "Asked the AI to add other views. Used the new answer."
     ],
     [
      "Who I would tell",
      "No one"
     ],
     [
      "Reason",
      "The balancing prompt fixed it."
     ]
    ],
    "know": [
     "The internship notice is available for checking."
    ],
    "sample": [
     "You noticed that the answer is one-sided. That is a good first step.",
     "A balancing prompt widens an answer. It does not remove all bias or bring back missing evidence. No affected student was asked.",
     "Please add one line: I will ask students who travel far and check the internship notice."
    ]
   }
  ]
 }
};

  var S={lane:'iti',mode:'practice',role:'A',
    chk:CHECKS.map(function(){return {r:'',e:''}}),
    fb:{s:'',r:'',c:''},
    rc:POINTS.map(function(){return {say:'',resp:'',why:''}}),
    rev:{field:'',bf:'',af:'',wy:'',kept:false},m1:false,m2:false,seen:[false,false,false]};

  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
  function recs(){return D[S.lane].recs}
  function own(){return recs()[S.role==='A'?0:1]}
  function theirs(){return recs()[S.role==='A'?1:0]}
  function len(s,n){return (s||'').trim().length>=n}

  function okObserve(){return S.chk.every(function(c){return c.r&&len(c.e,3)})}
  function okGive(){return len(S.fb.s,10)&&len(S.fb.r,10)&&len(S.fb.c,10)}
  function okRespond(){return S.rc.every(function(x){return len(x.say,5)&&x.resp&&len(x.why,5)})}
  function okRevise(){var r=S.rev;return len(r.bf,2)&&len(r.af,2)&&len(r.wy,5)&&r.kept}


  /* ---------- small helpers (restyle) ---------- */
  function ic(n){var NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.setAttribute('class','ic');s.setAttribute('aria-hidden','true');var u=document.createElementNS(NS,'use');u.setAttribute('href','#i-'+n);s.appendChild(u);return s}
  function ri(n,th){var r=el('span','ri '+(th||''));r.appendChild(ic(n));return r}
  var RATEUI=[{i:'check',th:'t-green'},{i:'info',th:'t-amber'},{i:'x',th:'t-red'}];
  var RESPUI=[{i:'check',th:'t-green'},{i:'x',th:'t-red'},{i:'swap',th:'t-blue'}];
  var FIELDS=['Item','What it looks like','Warnings seen','Safe action','Who I would tell','Reason','Elsewhere'];
  var WHY=['The evidence supports it','I see it differently','It needs a check','Good point'];
  var WHYREV=['It was wrong','It was missing','It was unclear','My buddy was right'];
  function pressOne(box,btn,attr){[].slice.call(box.children).forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false')})}

  /* ---------- navigation ---------- */
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var i=0,total=slides.length;
  var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
  var gates={
    tabs:function(){return S.seen.every(Boolean)?'':'Open all three tabs to continue.'},
    setup:function(){var m=[].slice.call(document.querySelectorAll('.pv')).some(function(c){return !c.checked});return m?'Tick all four safe-to-share boxes before you continue.':''},
    observe:function(){var n=S.chk.filter(function(c){return !(c.r&&len(c.e,3))}).length;return n?'Finish all five checks. Choose a result and say where you looked. '+n+' to go.':''},
    give:function(){return okGive()?'':'Write your strength, risk and change. Each needs at least a short sentence.'},
    respond:function(){return okRespond()?'':'For each of the three points, write what your buddy said, choose Accept, Reject or Revise, and tap a reason.'},
    revise:function(){return okRevise()?'':'Write version 1, version 2 and why. Then switch on that you kept both versions.'}
  };
  var gateEl={tabs:'gate4',setup:'gate5',observe:'gate6',give:'gate7',respond:'gate8',revise:'gate9'};
  var lockedFor=-1;
  function sync(){
    var g=slides[i].getAttribute('data-gate'),msg=g?gates[g]():'';
    next.disabled=!!msg&&i<total-1;
    pos.textContent=(i+1)+' / '+total+(next.disabled?' \u00b7 Finish the task to continue':'');
    if(g&&gateEl[g]){var m=$(gateEl[g]);if(m)m.textContent=msg}
    if(next.disabled)lockedFor=i;else if(lockedFor===i){lockedFor=-1;sfx.ok()}
  }
  function onEnter(id){
    if(id==='s5')syncSetup();
    if(id==='s6'){renderPartner();renderChecks()}
    if(id==='s8')renderRespond();
    if(id==='s9')renderOwn();
    if(id==='sEvidence')renderEvidence();
  }
  function show(n,push){
    i=Math.max(0,Math.min(total-1,n));
    document.body.classList.toggle('intro-on',i===0);
    slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
    back.disabled=i===0;
    next.textContent=i===total-1?'Start over':'Next';
    fill.style.width=((i+1)/total*100)+'%';
    onEnter(slides[i].id);
    sync();
    window.scrollTo(0,0);
    if(push!==false){try{history.replaceState(null,'','#'+(i+1));}catch(e){}}
  }
  back.addEventListener('click',function(){sfx.back();show(i-1)});
  next.addEventListener('click',function(){
    if(i===total-1){try{history.replaceState(null,'','#1');}catch(e){} location.reload();return;}
    if(next.disabled)return;
    sfx.next();show(i+1);
  });
  $('startBtn').addEventListener('click',function(){sfx.next();show(1)});
  document.addEventListener('keydown',function(e){
    var t=(e.target.tagName||'').toLowerCase();
    if(t==='input'||t==='select'||t==='textarea'||t==='button')return;
    if(e.key==='ArrowRight')next.click();
    if(e.key==='ArrowLeft'&&i>0)show(i-1);
  });
  ['input','change','click'].forEach(function(ev){document.addEventListener(ev,function(){sync()})});

  /* ---------- tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function(list){
    var g=list.getAttribute('data-tabs');
    var tabs=[].slice.call(list.querySelectorAll('.ptab'));
    var panels=[].slice.call(list.parentNode.querySelectorAll('.ppanel[data-group="'+g+'"]'));
    function pick(k){
      tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===k?'true':'false');t.tabIndex=j===k?0:-1;});
      panels.forEach(function(p,j){p.classList.toggle('on',j===k)});
      S.seen[k]=true;sync();
    }
    tabs.forEach(function(t,k){
      t.addEventListener('click',function(){pick(k)});
      t.addEventListener('keydown',function(e){
        var m=tabs.length;
        if(e.key==='ArrowRight'){e.stopPropagation();pick((k+1)%m);tabs[(k+1)%m].focus();}
        if(e.key==='ArrowLeft'){e.stopPropagation();pick((k+m-1)%m);tabs[(k+m-1)%m].focus();}
      });
    });
    pick(0);
  });

  /* ---------- timers ---------- */
  var activeTimer=null;
  function fmt(s){var m=Math.floor(s/60),r=s%60;return (m<10?'0':'')+m+':'+(r<10?'0':'')+r}
  document.querySelectorAll('.timer').forEach(function(t){
    var left=parseInt(t.getAttribute('data-min'),10)*60,full=left,id=null;
    var l=el('span','tl',t.getAttribute('data-name'));
    var tt=el('span','tt',fmt(left));tt.setAttribute('aria-hidden','true');
    var go=el('button','btn light sm','Start timer');go.type='button';
    var rs=el('button','btn light sm','Reset');rs.type='button';
    var tm=el('span','tm','');tm.setAttribute('role','status');
    t.appendChild(l);t.appendChild(tt);t.appendChild(go);t.appendChild(rs);t.appendChild(tm);
    function stop(){if(id){clearInterval(id);id=null}go.textContent=left===full||left===0?'Start timer':'Resume'}
    t._stop=stop;
    go.addEventListener('click',function(){
      if(id){stop();go.textContent='Resume';return}
      if(left<=0)left=full;
      if(activeTimer&&activeTimer!==t&&activeTimer._stop)activeTimer._stop();
      activeTimer=t;tm.textContent='';go.textContent='Pause';
      id=setInterval(function(){
        left--;tt.textContent=fmt(Math.max(left,0));
        if(left<=0){stop();go.textContent='Start timer';tm.textContent='Time is up. Finish the line you are on, then move to the next part.';sfx.alarm()}
      },1000);
    });
    rs.addEventListener('click',function(){stop();left=full;tt.textContent=fmt(left);tm.textContent='';go.textContent='Start timer'});
  });

  /* ---------- setup ---------- */
  function pressGroup(boxId,attr,key){
    [].slice.call(document.querySelectorAll('#'+boxId+' button')).forEach(function(b){
      b.addEventListener('click',function(){S[key]=b.getAttribute(attr);syncSetup()});
    });
  }
  pressGroup('laneBox','data-lane','lane');pressGroup('modeBox','data-mode','mode');pressGroup('roleBox','data-role','role');
  function syncSetup(){
    [['laneBox','data-lane','lane'],['modeBox','data-mode','mode'],['roleBox','data-role','role']].forEach(function(g){
      [].slice.call(document.querySelectorAll('#'+g[0]+' button')).forEach(function(b){
        b.setAttribute('aria-pressed',b.getAttribute(g[1])===S[g[2]]?'true':'false');
      });
    });
    $('roleWrap').classList.toggle('hide',S.mode!=='practice');
    $('setNote').textContent=S.mode==='practice'
      ?'Partner A owns Record 1 and reviews Record 2. Partner B owns Record 2 and reviews Record 1. All records are fictional.'
      :'Bring your own redacted record on screen or on paper. Your buddy does the same. You will review your buddy\'s record, not the page.';
  }
  function recCard(r,withKnow){
    var sc=el('div','reccard');
    sc.appendChild(el('span','rtag',r.title));
    var kv=el('div','rkv');
    r.rows.forEach(function(x){var row=el('div','rrow');row.appendChild(el('b','',x[0]));row.appendChild(el('span','',x[1]));kv.appendChild(row)});
    sc.appendChild(kv);
    if(withKnow&&r.know){var k=el('div','rknow');k.appendChild(el('b','','WHAT YOU KNOW'));var ul=el('ul');r.know.forEach(function(t){ul.appendChild(el('li','',t))});k.appendChild(ul);sc.appendChild(k)}
    return sc;
  }
  function renderPartner(){
    var b=$('partnerRec');b.textContent='';
    if(S.mode==='practice'){
      var h=el('h3','h3i');h.appendChild(ic('doc'));h.appendChild(document.createTextNode("Your buddy's record"));b.appendChild(h);
      b.appendChild(recCard(theirs(),true));
    }else{
      var c=el('div','note15');c.appendChild(el('b','','Your buddy\'s record'));
      c.appendChild(el('p','','Open your buddy\'s redacted record on their screen or on paper. Read it now. Do not take a copy that has real personal data.'));
      b.appendChild(c);
    }
  }

  /* ---------- observe ---------- */
  function renderChecks(){
    var box=$('chkBox');box.textContent='';
    CHECKS.forEach(function(c,k){
      var card=el('div','chkc');
      var hd=el('div','chh');hd.appendChild(el('span','cnum',String(k+1)));
      var w=el('div','chw');w.appendChild(el('b','',c.t));w.appendChild(el('span','',c.q));hd.appendChild(w);card.appendChild(hd);
      var g=el('div','lights');g.setAttribute('role','group');g.setAttribute('aria-label',c.t+' result');
      RATE.forEach(function(r,j){
        var b=el('button','light '+RATEUI[j].th);b.type='button';b.setAttribute('aria-pressed',S.chk[k].r===r?'true':'false');
        b.appendChild(ic(RATEUI[j].i));b.appendChild(el('span','',r));
        b.addEventListener('click',function(){S.chk[k].r=r;pressOne(g,b);upd()});
        g.appendChild(b);
      });
      card.appendChild(g);
      card.appendChild(el('span','flb','Where I looked'));
      var cs=el('div','chipset');cs.setAttribute('role','group');cs.setAttribute('aria-label',c.t+': where I looked');
      FIELDS.forEach(function(f){
        var ch=el('button','pchip',f);ch.type='button';ch.setAttribute('aria-pressed',S.chk[k].e===f?'true':'false');
        ch.addEventListener('click',function(){S.chk[k].e=f;pressOne(cs,ch);upd()});
        cs.appendChild(ch);
      });
      card.appendChild(cs);
      box.appendChild(card);
    });
    upd();
  }
  function upd(){var n=S.chk.filter(function(c){return c.r&&len(c.e,3)}).length;$('chkCount').textContent=n+' of 5 checks complete'}

  /* ---------- feedback given ---------- */
  [['fb_s','s'],['fb_r','r'],['fb_c','c']].forEach(function(p){
    $(p[0]).addEventListener('input',function(){S.fb[p[1]]=this.value});
  });

  /* ---------- respond ---------- */
  function renderRespond(){
    var box=$('rcBox');box.textContent='';
    var sb=$('sampleBtn');sb.disabled=S.mode!=='practice';
    $('sampleNote').textContent=S.mode==='practice'?'Sample feedback is for solo practice. It is written for your own practice record.':'Sample feedback is only for the practice record. Write what your buddy said.';
    var TH=['t-green','t-amber','t-blue'],IC=['check','alert','swap'];
    POINTS.forEach(function(p,k){
      var card=el('div','rcpt '+TH[k]);
      var hd=el('div','rch');hd.appendChild(ri(IC[k],TH[k]));hd.appendChild(el('b','','Point '+(k+1)+': one '+p.toLowerCase()));card.appendChild(hd);
      card.appendChild(el('span','flb','What my buddy said'));
      var ta=el('textarea');ta.rows=2;ta.value=S.rc[k].say;ta.setAttribute('aria-label','What my buddy said: '+p);
      ta.addEventListener('input',function(){S.rc[k].say=ta.value});
      card.appendChild(ta);
      card.appendChild(el('span','flb','My answer'));
      var g=el('div','answers');g.setAttribute('role','group');g.setAttribute('aria-label','My answer to the '+p.toLowerCase());
      RESP.forEach(function(r,j){
        var b=el('button','ans '+RESPUI[j].th);b.type='button';b.setAttribute('aria-pressed',S.rc[k].resp===r?'true':'false');
        b.appendChild(ic(RESPUI[j].i));b.appendChild(el('span','',r));
        b.addEventListener('click',function(){S.rc[k].resp=r;pressOne(g,b)});
        g.appendChild(b);
      });
      card.appendChild(g);
      card.appendChild(el('span','flb','My reason'));
      var cs=el('div','chipset');cs.setAttribute('role','group');cs.setAttribute('aria-label','My reason: '+p);
      WHY.forEach(function(w){
        var ch=el('button','pchip',w);ch.type='button';ch.setAttribute('aria-pressed',S.rc[k].why===w?'true':'false');
        ch.addEventListener('click',function(){S.rc[k].why=w;pressOne(cs,ch)});
        cs.appendChild(ch);
      });
      card.appendChild(cs);
      box.appendChild(card);
    });
  }
  $('sampleBtn').addEventListener('click',function(){
    if(S.mode!=='practice')return;
    var s=own().sample;
    S.rc.forEach(function(x,k){x.say=s[k]});
    renderRespond();
  });

  /* ---------- revise ---------- */
  function paintWhy(){var v=$('wy').value;[].slice.call($('whyChips').children).forEach(function(x){x.setAttribute('aria-pressed',x.textContent===v?'true':'false')})}
  function renderOwn(){
    var b=$('ownRec');b.textContent='';
    var fw=$('fieldWrap'),fp=$('fieldPick'),fc=$('fieldChips');
    fc.textContent='';
    if(S.mode==='practice'){
      var h=el('h3','h3i');h.appendChild(ic('doc'));h.appendChild(document.createTextNode('Your record: version 1'));b.appendChild(h);
      b.appendChild(recCard(own(),false));
      fw.classList.remove('hide');
      fp.textContent='';
      var o0=el('option','','Choose a field');o0.value='';fp.appendChild(o0);
      own().rows.forEach(function(r){var o=el('option','',r[0]);o.value=r[0];fp.appendChild(o)});
      fp.value=S.rev.field;
      own().rows.forEach(function(r){
        var ch=el('button','pchip',r[0]);ch.type='button';ch.setAttribute('aria-pressed',S.rev.field===r[0]?'true':'false');
        ch.addEventListener('click',function(){fp.value=r[0];fp.dispatchEvent(new Event('change'));pressOne(fc,ch)});
        fc.appendChild(ch);
      });
    }else{
      fw.classList.add('hide');
      var c=el('div','note15');c.appendChild(el('b','','Your own record'));
      c.appendChild(el('p','','Open your own record. Choose one line to change. Copy that line below as version 1.'));
      b.appendChild(c);
    }
    var wc=$('whyChips');wc.textContent='';
    WHYREV.forEach(function(w){
      var ch=el('button','pchip',w);ch.type='button';
      ch.addEventListener('click',function(){$('wy').value=w;S.rev.wy=w;paintWhy()});
      wc.appendChild(ch);
    });
    $('bf').value=S.rev.bf;$('af').value=S.rev.af;$('wy').value=S.rev.wy;$('kept').checked=S.rev.kept;
    paintWhy();
  }
  $('fieldPick').addEventListener('change',function(){
    S.rev.field=this.value;
    var row=own().rows.filter(function(r){return r[0]===S.rev.field})[0];
    S.rev.bf=row?row[1]:'';$('bf').value=S.rev.bf;
  });
  $('bf').addEventListener('input',function(){S.rev.bf=this.value});
  $('af').addEventListener('input',function(){S.rev.af=this.value});
  $('wy').addEventListener('input',function(){S.rev.wy=this.value;paintWhy()});
  $('kept').addEventListener('change',function(){S.rev.kept=this.checked});

  /* ---------- evidence ---------- */
  function statusRows(){
    return [['Review given',okObserve()&&okGive()],['Feedback answered',okRespond()],['Revision made',okRevise()],['Both versions kept',S.rev.kept],['Both partners took part',S.m1],['No real personal data shared',S.m2]];
  }
  function tableOf(box,HD,rowsData,blank){
    var tw=el('div','tbl15'),tb=el('table','evt15'),th=el('thead'),tr=el('tr');
    HD.forEach(function(h){var x=el('th','',h);x.scope='col';tr.appendChild(x)});th.appendChild(tr);tb.appendChild(th);
    var body=el('tbody');
    rowsData.forEach(function(r){
      var t=el('tr',blank?'blank':'');
      r.forEach(function(v,ci){var td=el('td','',v);td.setAttribute('data-label',HD[ci]);t.appendChild(td)});
      body.appendChild(t);
    });
    tb.appendChild(body);tw.appendChild(tb);box.appendChild(tw);
  }
  function kvOf(box,pairs,blank){
    var card=el('div','note15'),dl=el('dl','kv15');
    pairs.forEach(function(r){dl.appendChild(el('dt','',r[0]));dl.appendChild(el('dd','',blank?'______________________________':(r[1]||'(not written)')))});
    card.appendChild(dl);box.appendChild(card);
  }
  function renderEvidence(){
    var st=$('evStatus');st.textContent='';
    statusRows().forEach(function(p){
      var d=el('div','evrow '+(p[1]?'yes':'no'));d.appendChild(ic(p[1]?'check':'clock'));d.appendChild(el('span','',p[0]));d.appendChild(el('b','',p[1]?'Done':'Not done'));st.appendChild(d);
    });
    $('m1').checked=S.m1;$('m2').checked=S.m2;
    var box=$('evBox');box.textContent='';
    var blank=!okObserve()&&!okGive()&&!okRespond()&&!okRevise();
    box.appendChild(el('p','','Lane: '+(blank?'______________________':D[S.lane].name)));
    box.appendChild(el('p','','Record used: '+(blank?'______________________':(S.mode==='practice'?'Practice record (fictional). I am Partner '+S.role+'.':'My own redacted record'))));
    box.appendChild(el('p','','Buddy letter or code (no real name): ______________    Date: ____________'));
    if(blank)box.appendChild(el('p','muted noprint','You have no work on this page yet. You can print this blank sheet and fill it in by hand.'));
    box.appendChild(el('h3','','A. The review I gave'));
    tableOf(box,['Check','Result','Where I looked'],CHECKS.map(function(c,k){return [(k+1)+'. '+c.t,blank?'':S.chk[k].r,blank?'':S.chk[k].e]}),blank);
    kvOf(box,[['Strength',S.fb.s],['Risk',S.fb.r],['Change',S.fb.c]],blank);
    box.appendChild(el('h3','','B. The feedback I received and my answer'));
    tableOf(box,['Point','What my buddy said','My answer','My reason'],POINTS.map(function(p,k){return [p,blank?'':S.rc[k].say,blank?'':S.rc[k].resp,blank?'':S.rc[k].why]}),blank);
    box.appendChild(el('h3','','C. One change: before and after'));
    kvOf(box,[['Field',S.rev.field||'(my own record)'],['Version 1 (before)',S.rev.bf],['Version 2 (after)',S.rev.af],['Why',S.rev.wy]],blank);
    box.appendChild(el('p','muted','All records in this activity are fictional. Keep version 1 and version 2. Share this sheet only with your buddy and your facilitator.'));
  }
  $('m1').addEventListener('change',function(){S.m1=this.checked;renderEvidence()});
  $('m2').addEventListener('change',function(){S.m2=this.checked;renderEvidence()});
  function evText(){
    var t=['Peer Exchange: Fraud, Synthetic Media and Manipulation (AAI-E-MC3-S02-COMM01)','PC 3.1 to 3.4, PC 4.1 to 4.5','Lane: '+D[S.lane].name,'Record used: '+(S.mode==='practice'?'Practice record, Partner '+S.role:'My own redacted record'),'','A. The review I gave'];
    CHECKS.forEach(function(c,k){t.push((k+1)+'. '+c.t+': '+S.chk[k].r+' | '+S.chk[k].e)});
    t.push('Strength: '+S.fb.s,'Risk: '+S.fb.r,'Change: '+S.fb.c,'','B. The feedback I received and my answer');
    POINTS.forEach(function(p,k){t.push(p+': '+S.rc[k].say,'   My answer: '+S.rc[k].resp+' | Reason: '+S.rc[k].why)});
    t.push('','C. One change','Field: '+(S.rev.field||'(my own record)'),'Version 1: '+S.rev.bf,'Version 2: '+S.rev.af,'Why: '+S.rev.wy,'');
    statusRows().forEach(function(p){t.push(p[0]+': '+(p[1]?'Done':'Not done'))});
    return t.join('\n');
  }
  $('printBtn').addEventListener('click',function(){window.print()});
  $('copyBtn').addEventListener('click',function(){
    var txt=evText(),msg=$('copyMsg');
    function done(){msg.textContent='Copied. Paste it into a document or message.'}
    function fallback(){
      var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');done()}catch(e){msg.textContent='Copy did not work. Use Print instead.'}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fallback)}else{fallback()}
  });

  /* ---------- reflect chips ---------- */
  [].forEach.call(document.querySelectorAll('.rgrp'),function(g){[].forEach.call(g.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){pressOne(g,b)})})});

  var h=parseInt((location.hash||'').replace('#',''),10);
  show(isNaN(h)||h>5?0:h-1,false);
})();
