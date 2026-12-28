
const $=id=>document.getElementById(id),A=$('app'),D=$('pop'),key='owner_v19',rand=n=>Math.floor(Math.random()*n),shuffle=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},range=n=>Array.from({length:n},(_,i)=>i),cap=x=>Math.max(0,Math.min(100,x)),pick=a=>a[rand(a.length)],money=x=>'€'+x.toLocaleString()+'k'
const countries=['잉글랜드','독일','이탈리아'],titles=[['Premier League','Championship','League One','League Two'],['Bundesliga','2. Bundesliga','3. Liga','Regionalliga West'],['Serie A','Serie B','Serie C · A','Serie D · B']]
const data=[["Liverpool|Arsenal|Man City|Chelsea|Newcastle|Aston Villa|Nottm Forest|Brighton|Bournemouth|Brentford|Fulham|Crystal Palace|Everton|West Ham|Man United|Wolves|Tottenham|Leeds|Burnley|Sunderland","Leicester|Ipswich|Southampton|Sheffield Utd|Coventry|Bristol City|Blackburn|Millwall|West Brom|Middlesbrough|Swansea|Sheffield Wed|Norwich|Watford|QPR|Portsmouth|Oxford Utd|Stoke|Derby|Preston|Hull|Birmingham|Wrexham|Charlton","Lincoln|Cardiff|Stockport|Bradford|Bolton|Stevenage|Luton|Plymouth|Huddersfield|Mansfield|Wycombe|Reading|Blackpool|Doncaster|Barnsley|Wigan|Burton|Peterborough|AFC Wimbledon|Leyton Orient|Exeter|Port Vale|Rotherham|Northampton","Bromley|Milton Keynes|Cambridge|Salford|Notts County|Chesterfield|Grimsby|Barnet|Swindon|Oldham|Crewe|Colchester|Walsall|Bristol Rovers|Fleetwood|Accrington|Gillingham|Cheltenham|Shrewsbury|Newport|Tranmere|Crawley|Harrogate|Barrow"],["Bayern München|Leverkusen|Frankfurt|Dortmund|Freiburg|Mainz|Leipzig|Bremen|Stuttgart|Gladbach|Wolfsburg|Augsburg|Union Berlin|St. Pauli|Hoffenheim|Heidenheim|Köln|Hamburg","Kiel|Bochum|Elversberg|Paderborn|Magdeburg|Düsseldorf|Kaiserslautern|Karlsruhe|Hannover|Nürnberg|Hertha BSC|Darmstadt|Fürth|Schalke|Münster|Braunschweig|Bielefeld|Dresden","Osnabrück|Cottbus|Essen|Duisburg|Rostock|Verl|Aachen|1860 München|Wehen|Mannheim|Viktoria Köln|Ingolstadt|Regensburg|Stuttgart II|Saarbrücken|Hoffenheim II|Havelse|Aue|Ulm|Schweinfurt","Fortuna Köln|Oberhausen|Schalke II|Gütersloh|Dortmund II|Mönchengladbach II|Siegen|Paderborn II|Bonner SC|Köln II|Lotte|Bocholt|Bochum II|Rödinghausen|Wiedenbrück|Wuppertal|Velbert|Düsseldorf II"],["Napoli|Inter|Atalanta|Juventus|Roma|Fiorentina|Lazio|Milan|Bologna|Como|Torino|Udinese|Genoa|Verona|Cagliari|Parma|Lecce|Sassuolo|Pisa|Cremonese","Empoli|Venezia|Monza|Spezia|Juve Stabia|Catanzaro|Cesena|Palermo|Bari|Südtirol|Modena|Carrarese|Reggiana|Mantova|Frosinone|Sampdoria|Padova|Avellino|Virtus Entella|Pescara","Vicenza|Union Brescia|Renate|Lecco|Trento|Cittadella|Lumezzane|Alcione|Arzignano|Giana Erminio|AlbinoLeffe|Inter U23|Novara|Pro Vercelli|Ospitaletto|Pergolettese|Dolomiti Bellunesi|Virtus Verona|Pro Patria|Triestina","Folgore Caratese|Casatese|Chievo|Milan Futuro|Leon|Brusaporto|Oltrepò|Villa Valle|Scanzorosciate|Virtus CiseranoBergamo|Caldiero|Real Calepina|Castellanzese|Pavia|Varesina|Breno|Nuova Sondrio|Vogherese"]];
let s,tab=0,view=3,ci=0,filter=0,anim
const btn=(t,f,c='')=>'<button class="'+c+'" onclick="'+f+'">'+t+'</button>',head='<header><strong>◢ THE OWNER</strong><small>FOOTBALL MANAGEMENT　/　2.6　/　OWNER</small></header>',modal=h=>{D.innerHTML=h;D.scrollTop=0;if(!D.open)D.showModal()},closePop=()=>{clearInterval(anim);D.close()},safe=x=>x.trim().replace(/[<>&"'\x00-\x1f]/g,'')
D.oncancel=e=>{e.preventDefault();if(D.querySelector('.dismiss'))closePop()}
const honors=[['Premier League','FA Cup','EFL Cup','EFL Trophy','Community Shield'],['Bundesliga','DFB-Pokal','DFL-Supercup','Niederrheinpokal'],['Serie A','Coppa Italia','Supercoppa Italiana','Coppa Italia Serie C','Coppa Italia Serie D','Supercoppa Serie C','Scudetto Serie D']]
let artNo=0
function silverware(c,j){
 let id='award'+artNo++,m='url(#'+id+'s)',g='url(#'+id+'g)',round=c===1&&!j||c===0&&j===4,metal=c===2||c===1&&j===1?g:m,accent=['#a394ff','#58deb2','#72adff','#fc8','#cfff4a','#fd8888','#cff','#ffb'][c],type=[[0,1,2,3,4],[4,2,3,1],[3,2,1,2,1,0,4]][c]?.[j]??(c+j)%4
 let gradient=(key,colors)=>'<linearGradient id="'+id+key+'">'+colors.split(' ').map((x,k)=>'<stop offset="'+k/6+'" stop-color="#'+x+'"/>').join('')+'</linearGradient>'
 let ear='<path d="M39 39 C2 21 9 67 36 77 Q47 82 46 91" stroke="'+metal+'" stroke-width="7" fill="none"/>'
 let cup='<path d="M53 88H67L70 120H50Z" fill="'+metal+'"/><ellipse cx="60" cy="104" rx="12" ry="5" fill="'+metal+'"/><path d="M37 118H83L89 137H31Z" fill="#172334" stroke="'+metal+'" stroke-width="3"/><rect x="42" y="123" width="36" height="8" fill="'+g+'"/>'
 if(type!==3&&!(c===1&&j===1))cup+=ear+'<g transform="translate(120 0) scale(-1 1)">'+ear+'</g>'
 if(type===0)cup+='<path d="M31 30L24 9 43 21 49 5 60 20 71 5 77 21 96 9 89 30Z" fill="'+g+'"/>'
 if(type===1)cup+='<path d="M31 32Q42 15 60 17Q78 15 89 32Z" fill="'+metal+'"/><circle cx="60" cy="12" r="6" fill="'+g+'"/>'
 cup+='<path d="'+(type===3?'M23 19Q65 38 52 96L68 96Q72 47 97 19Z':type===2?'M29 27L40 79Q43 91 60 97Q77 91 80 79L91 27Z':'M31 32C49 49 13 77 60 98C107 77 71 49 89 32Z')+'" fill="'+metal+'"/><rect x="28" y="'+[29,30,25,17][type]+'" width="64" height="5" rx="2" fill="'+(metal===g?m:g)+'"/><circle cx="60" cy="62" r="10" fill="#16232c" stroke="'+g+'" stroke-width="2"/><text x="60" y="66" font-size="12" text-anchor="middle" fill="'+accent+'">★</text>'
  let name=honors[c][j]
 if(name===ucl)cup='<g stroke="'+m+'" stroke-width="6" fill="none"><path d="M36 35C-8 -28 8 79 43 74M84 35C128 -28 112 79 77 74"/></g><path fill="'+m+'" d="M28 26H92C82 59 103 82 69 96L68 109L85 130H35L52 109L51 96C17 82 38 59 28 26Z"/><ellipse cx="60" cy="26" rx="32" ry="6" fill="#344258" stroke="'+m+'" stroke-width="4"/><path d="M36 34Q60 39 84 34" stroke="white" fill="none"/><text x="60" y="66" text-anchor="middle" fill="#394365" font-size="12">✦ ★ ✦</text>'
 if(name===uel)cup='<path d="M29 10L91 10L75 106L85 134H35L45 106Z" fill="'+m+'"/>'+range(7).map(i=>'<path fill="'+(i%2?m:'#344258')+'" opacity=".6" d="M'+(29+i*9)+' 10l9 0L'+(45+i*5)+' 106Z"/>').join('')+'<path d="M43 107H77L84 134H36Z" fill="#732f24" stroke="'+g+'" stroke-width="3"/>'
 cup+='<ellipse cx="60" cy="138" rx="37" ry="4" fill="#0006"/><path d="M42 41Q36 64 46 79" fill="none" stroke="#fff" opacity=".5" stroke-linecap="round" stroke-width="3"/><path fill="white" d="M85 18l2 8 8 2-8 2-2 8-2-8-8-2 8-2Z"/>'

 let plate='<circle cx="60" cy="73" r="57" fill="'+m+'"/><circle cx="60" cy="73" r="43" stroke="'+g+'" fill="none" stroke-width="4"/>'+range(16).map(k=>'<circle cx="60" cy="24" r="3" fill="#243d41" transform="rotate('+k*22.5+' 60 73)"/>').join('')+'<circle cx="60" cy="73" r="28" fill="'+m+'" stroke="#576572" stroke-width="3"/><path d="M60 53L66 66H80L69 76L73 91L60 82L47 91L51 76L40 66H54Z" fill="'+g+'"/>'
 return '<svg viewBox="0 0 120 145" aria-hidden="true"><defs>'+gradient('s','566879 c2d4ed ffffff 94a8c0 647389 eef8ff 6a7c8c')+gradient('g','96632b f7be54 fff7ae eab657 a0651a ffe492 af6d20')+'</defs>'+(round?plate:cup)+'</svg>'
}
function gallery(c,j=0){
 let list=honors[c],indices=[(j+list.length-1)%list.length,j,(j+1)%list.length]
 $('gallery').innerHTML='<div class=podium>'+indices.map((k,i)=>'<button type=button aria-label="'+list[k]+'" onclick="gallery('+c+','+k+')" class="award '+(i===1?'featured':'')+'">'+silverware(c,k)+'</button>').join('')+'</div><div class=row>'+btn('‹','gallery('+c+','+indices[0]+')')+'<div><b>'+list[j]+'</b><small>'+countries[c]+' · '+(j?'컵 대회':'1부 리그')+'　'+(j+1)+' / '+list.length+'</small></div>'+btn('›','gallery('+c+','+indices[2]+')')+'</div>'
}
function hall(){
 let wins=s.trophies||[]
 return '<h3>트로피 진열장 · '+wins.length+'</h3><div class=shelf>'+ (wins.map(([y,n])=>'<div>'+silverware(s.c,Math.max(0,honors[s.c].indexOf(n)))+'<small>'+yearName(y)+'</small>'+n+'</div>').join('')||'<small>우승한 대회의 트로피가 여기에 전시됩니다.</small>')+'</div>'
}
function skipper(team){
 return team.find(p=>p.captain)||team.slice().sort((a,b)=>(b.m+b.r+b.a*2)-(a.m+a.r+a.a*2))[0]
}
function ensureCaptain(){
 if(s.p.some(p=>p.captain&&!p.y))return
 let p=skipper(s.p.filter(q=>!q.y))
 if(p)p.captain=true
}
function appoint(i){
 if(!s.p[i]||s.p[i].y)return
 s.p.forEach((p,j)=>p.captain=i===j)
 if(D.open)closePop()
 render()
}
function captainPanel(l){
 let p=s.p.find(x=>x.captain),on=skipper(l)
 return '<section class=armband><label for=leader><b>Ⓒ　구단 주장</b></label><select id=leader onchange="appoint(+this.value)">'+s.p.map((q,i)=>q.y?'':'<option value="'+i+'" '+(q===p?'selected':'')+'>'+q.n+' · '+q.p+' · '+q.a+'세</option>').join('')+'</select><small>'+(p===on?'이번 경기 선발 주장 · '+p.n:'선발 대행 · '+on.n)+'　/　주장이 빠지면 경험과 사기, 능력치로 대행을 정합니다.</small></section>'
}

function intro(){setup26();intro0();document.querySelector('button[onclick="start()"]').insertAdjacentHTML('beforebegin','<div id=regions></div><label>시작 리그</label><select id=sdiv onchange="teamList()"></select><label>시작 방식</label><select id=mode onchange="teamList()"><option value=create>내 구단 창단</option><option value=take>기존 구단 인수</option></select><p id=pickbox hidden>맡을 팀<select id=pick></select></p><label>희망 유소년 이름 · 선택</label><input id=newWish maxlength=18 placeholder="입단 후보마다 4% · 무료 체험"><br>');$('country').onchange=setupChoices;setupChoices()}
const startDiv=()=>+($('sdiv')?.value??3)
function intro0(){A.innerHTML=head+`<div class=grid><section class=hero><small>NEW CAREER</small><h1>작은 구단에서<br><b>정상까지.</b></h1><p class=muted>8개 리그 체계에서 시작하는 구단주 인생</p><div id=gallery aria-live=polite></div><small>2026/27 · MLS 2026 · 12월 명단 기준 · 하부리그 일부 가상</small><div class=atlas><small>WORLD INDEX　 /　선수 명단 · 2026.12</small><h3>구단과 선수 찾기</h3><p>선수의 이적 경로와 능력치를 확인하고 원하는 구단으로 시작하세요.</p><button onclick="browseAtlas()">전체 ${atlas.length}개 구단 검색　↗</button></div></section><section><h2>커리어 설정</h2><label>구단주 이름</label><input id=owner maxlength=16 placeholder="예) Morgan Vale" autocomplete=off><label>구단 이름</label><input id=club maxlength=25 placeholder="예) Harbor United"><label for=country>국가 및 시작 리그</label><select id=country onchange="preview()">${countries.map((x,i)=>'<option value='+i+'>'+x+' · '+titles[i][0]+'</option>').join('')}</select><div id=preview></div><label>유니폼 색상</label><input type=color id=color value="#396bea" style="height:48px;padding:5px">${btn('첫 시즌 시작 →','start()','go')}${s?btn('기존 커리어 계속','render()','go'):''}</section></div>`;preview()}
function player(q,i){let youth=i>=23,a=youth?16+rand(3):19+rand(15),r=q+rand(11)-5-(youth?8:0);let person={n:pick('Leo Alex Noah Paul Felix Carlo Ivan Nico Theo Luca Ben Max Kai Adam Oscar Luis Marco Hugo Tom Jonas Aaron Bruno Dario Emil Fabio Georg Henry Ismael Jan Karim Lars Mateo Nils Pablo Rafael Simon Tiago Viktor Yann Andrea David Elias Filip Gian Iker Julian Kevin Milan Omar Pietro Ruben Sergio'.split(' '))+' '+pick('Smith King Young Gray Berg Koch Costa Meyer Wolf Braun Rossi Ferrari Sala Rose Park Lee Silva Hall Shaw White Hart Keller Reed Adler Baker Bianchi Carter Dias Evans Fischer Fontana Greco Hansen Jensen Lange Lopez Marino Moreau Novak Orsini Pereira Ricci Richter Romano Santos Schmidt Torres Vidal Vogel Walsh Weber Wright Zimmer Becker Conti Duarte Ellis Ferreira Haas Kovac'.split(' ')),p:youth?pick(['DF','MF','FW']):i<3?'GK':i<11?'DF':i<18?'MF':'FW',a,r,pot:Math.min(97,r+(youth?17+rand(24):Math.max(0,28-a)*2)),y:youth,f:100,m:80,g:0,x:0,k:2+rand(2)};person.pot=Math.min(99,Math.max(person.pot,r+Math.max(0,peak(person)-a)*2));if(youth&&s.wish&&rand(100)<4&&!s.p.some(x=>x.n===s.wish)){person.n=s.wish;delete person.kind}growthRoom(person);person.growth23=true;return person}
function start(){let c=+$('country').value,own=$('mode').value==='take'?$('pick').value:'',n=own||safe($('club').value);if(!n||!own&&data[c].some(x=>x.toLowerCase().split('|').includes(n.toLowerCase())))return alert('중복되지 않는 구단 이름을 입력해 줘.');if(s&&!s.fired&&!start.ok){start.ok=true;return alert('진행 중인 커리어가 교체됩니다. 시작 버튼을 한 번 더 눌러 주세요.')}start.ok=false;auto=false
officeTab=0;s={wish:safe($('newWish').value),rep:20,c,n,o:safe($('owner').value)||'Morgan Vale',color:$('color').value,db:[],l:[],year:2026,baseYear:2026,schema:26,b:[3000,1500,800,500][startDiv()],t:70,h:[],train:1,academy:1,coach:0,archive:[]};s.l=chosenGroups(c).map((x,d)=>x?x.split('|').map((n,i)=>team(n,83-10*d-Math.floor(i/4))):[]);s.id=own?s.l[startDiv()].find(i=>T(i).n===own):s.l[startDiv()].at(-1);s.own=own;const q0=[80,70,60,51][startDiv()];Object.assign(me(),{n,q:q0});s.p=[];for(let j=0;j<26;j++){let p;do{p=player(q0,j)}while(s.p.some(a=>a.n===p.n));s.p.push(p)};if(own&&REAL[own])s.p=makeSquad(own);s.sponsor=own?Math.max(0,payroll(s.p)-[0,700,300,100][div()]):0;season();render();modal('<h2>'+s.o+' 구단주님, 환영합니다.</h2><p>첫 목표는 '+goal()+'위 이내입니다. 홈에서 결재하고 전술을 고른 뒤 경기를 진행하세요.</p><p>선수단에서 유망주를 선발로 지정할 수 있어요. 경영 탭에서 후원사를 정하고 감독을 선임하세요. 신뢰도 0 또는 적자 시 해임됩니다.</p>'+btn('취임 수락','closePop()','go'))}
function team(n,q){return s.db.push({n,q})-1}
const T=i=>s.db[i],me=()=>T(s.id),div=()=>s.l.findIndex(a=>a.includes(s.id)),goal=()=>Math.max(1,s.l[div()].length-4-(s.inv?6:0)),rank=d=>s.l[d].slice().sort((a,b)=>T(b).pt-T(a).pt||T(b).gd-T(a).gd||T(b).gf-T(a).gf),pos=()=>rank(div()).indexOf(s.id)+1
const LOAN_MAX=3
function season(){s.r=0;lifeInit();depthCover();s.li=s.lo=0;s.rep??=20
for(let t of [s.p,...s.l.flat().map(i=>T(i).players||[])])for(let p of t){delete p.leagueStat;delete p.eStat}
s.inv=0;ensureCaptain();s.tac=0;s.games=[];s.reports=[];s.plan=0;s.swaps={};s.p.forEach(p=>p.count=p.total=p.assists=p.saves=p.cs=0);
s.l.flat().forEach(i=>{if(i!==s.id&&T(i).players)T(i).players=T(i).players.map((p,j)=>{birthday(p);p.g=p.x=p.total=p.count=p.assists=0;p.f=100;return p.a>Math.max(37,p.ref?historical(p)[2]:0)?player(T(i).q,[0,3,11,18][positions.indexOf(p.p)]):p})});s.w=0;s.r=0;s.msg=[];s.events=[];s.tac=0;s.end=false;tab=0;view=div();ci=0;s.db.length=s.l.flat().length;s.db.forEach(t=>Object.assign(t,{pt:0,gd:0,gf:0,gp:0}));s.p.forEach(p=>p.x=p.g=0);s.sched=s.l.map(fixtures);
s.cal=range(Math.max(...s.sched.map(a=>a.length))).map((_,i)=>({r:i}));s.cups=[]
let [a,b,c,d]=s.l,all=a.concat(b,c,d),extras=(n,z,q)=>range(n).map(i=>team(z+' '+(i+1),q+rand(7))),prev=s.prev||{},cup=(name,ids,weeks,seeds=[],rule='단판 토너먼트')=>{let i=s.cups.length;s.cups.push({name,ids:shuffle(ids),seeds,rule,h:[],champ:null});weeks.forEach((w,j)=>s.cal.push({i,j,r:w-.5}))},supercup=(name,y)=>cup(name,[a[0],a[0]===y?a[1]:y], [0])
if(!s.c){cup('FA Cup',c.concat(d,extras(32,'Non-League',39)),[12,17,22,26,30,35,41,46],[[],[],a.concat(b)],'1·2부는 64강부터 합류');cup('EFL Cup',b.slice(2).concat(c,d),[1,4,8,13,20,27,33],[[],a.slice(6).concat(b.slice(0,2)),a.slice(0,6)],'상위 6팀은 3라운드 합류');cup('EFL Trophy',c.concat(d,a.slice(0,16).map(x=>team(T(x).n+' U21',52))),[3,9,15,19,23,29,34,39],[],'4팀씩 16개 조 · 조별 상위 2팀 진출');supercup('Community Shield',prev.main??a[3])}
if(s.c===1){let qual=prev.qual||c.slice(0,4),regional=prev.reg??d[2],ids=[...new Set(a.concat(b,qual,regional))].filter(i=>!T(i).n.endsWith(' II'));cup('DFB-Pokal',ids.concat(extras(64-ids.length,'Landespokal',47)),[2,10,17,24,31,38],[],'64강 · 지역컵 우승 또는 3부 상위권으로 다음 시즌 참가');cup('Niederrheinpokal',c.concat(d).filter(i=>!T(i).n.endsWith(' II')).concat(extras(24,'Oberliga',40)),[1,6,12,19,26,35],[],'지역컵 통합 모형 · 우승 시 다음 시즌 포칼 출전');supercup('DFL-Supercup',prev.main??a[0])}
if(s.c===2){let q=[...new Set((prev.qual||[]).concat(c))].filter(i=>!b.includes(i)&&!a.includes(i)).slice(0,4);cup('Coppa Italia',b.slice(16).concat(q),[1,3,9,16,24,31,37],[[],a.slice(8).concat(b.slice(0,16)),[],a.slice(0,8)],'44팀 · 1부 상위 8팀 16강 합류');cup('Coppa Italia Serie C',c.concat(extras(40,'Serie C B/C',55)),[2,7,13,21,27,34]);cup('Coppa Italia Serie D',d.concat(extras(144,'Serie D',44)),[0,4,8,14,20,26,32,36]);cup('Supercoppa Italiana',[...new Set([a[0],a[1],prev.main??a[3],prev.runner??a[4],...a])].slice(0,4),[17,18]);cup('Supercoppa Serie C',[prev.c??b.at(-1),...extras(2,'Girone',63)],[5,6,10],[],'3팀 단일 리그');cup('Scudetto Serie D',[prev.d??c.at(-1),...extras(8,'Girone D',51)],[5,6,10,15,19],[],'지난 시즌 9개 조 우승팀 · 조별리그 뒤 4강')}
if(s.c>=3){
 let h=honors[s.c]
 if(s.c===6){cup('MLS Cup',a.slice(0,16),[59,60,61,62],[],'통합 순위 상위 16팀 단판');s.cups[0].mls=true}
 else{cup(h[1],all,range(Math.ceil(Math.log2(all.length))).map(i=>3+i*5),[],'선택 리그 전체 참가 · 단판');supercup(h[2],prev.main??a[1])}
}
if(s.c<6)euroSetup(cup)
s.cal.sort((a,b)=>a.r-b.r);agenda();advance()}
function score(p){return p.r+p.f*.15+p.m*.06+(p.pin?100:0)}
function agenda0(){let p=s.p.find(p=>p.a<37&&p.k<=1&&!p.leave&&!p.y&&p.loan==null),i=s.r%5;s.events=[p?{type:0,n:s.p.indexOf(p)}:{type:i?i:5,n:s.p.indexOf(pick(s.p.filter(p=>!p.y&&!p.pin&&s.p.filter(x=>!x.y&&x.p===p.p).length>({GK:2,DF:6,MF:6,FW:4})[p.p]))) }];s.market=scout()}
function prepare(e){if(e.i==null)return s.sched.flatMap(u=>u[e.r]||[])
let k=s.cups[e.i];if(k.eu)return euroGames(k,e);if(k.mls&&!e.j)k.ids=rank(0).slice(0,16);let a=k.ids.concat(k.seeds[e.j]||[]),g=k.name==='EFL Trophy'?4:k.rule.startsWith('3팀')||k.name==='Scudetto Serie D'?3:0
if(g&&e.j<3){if(!e.j)k.pts=Object.fromEntries(a.map(x=>[x,0]));let b=[];for(let i=0;i<a.length;i+=g){let x=a.slice(i,i+g);if(g===3)x.push(-1);for(let [u,v] of [[0,e.j+1],[1+(e.j+1)%3,1+(e.j+2)%3]])if(x[u]>=0&&x[v]>=0)b.push([x[u],x[v]])}e.group=g;return b}
a=shuffle(a);let n=k.name==='FA Cup'&&e.j<2?a.length/2:k.name==='EFL Cup'&&e.j<2?a.length/2:a.length-2**Math.floor(Math.log2(a.length-1));k.bye=a.slice(n*2);return range(n).map(i=>a.slice(i*2,i*2+2))}
function advance(){while(s.w<s.cal.length){let e=s.cal[s.w];e.games=prepare(e);s.match=e.games.find(a=>a.includes(s.id));if(s.match)return;resolveRound(e)}if(!s.end&&pos()===1)(s.trophies??=[]).unshift([s.year,s.c===6?honors[6][0]:titles[s.c][div()]]);s.end=true;s.match=null;onSeasonEnd()}
const label=e=>e.i==null?titles[s.c][div()]+' · '+(e.r+1)+'R':s.cups[e.i].name+' · '+(e.group===36?'리그 페이즈 '+(e.j+1)+'차전':e.leg?['플레이오프','16강','8강','준결승'][Math.floor((e.j-8)/2)]+' '+e.leg+'차전':e.group?'조별 '+(e.j+1)+'차전':e.games.length===1?'결승':e.games.length===2?'준결승':(e.j+1)+'라운드')

function resolveRound(e){let k=s.cups[e.i],out=[],lines=[],before=lineup(),result,bank=s.b,trust=s.t,prior=pos(),gp=k?.pts?.[s.id]||0
for(let [a,b] of e.games){let own=a===s.id||b===s.id,{x,y,rates,logs,teams,notes,actions}=game(a,b,own),diff2=x-y+(e.leg===2?k.first[a]:0),win=!diff2?pick([a,b]):diff2>0?a:b,pk=!diff2&&k&&e.leg!==1&&(!e.group||e.group===4),line=T(a).n+'　'+x+' : '+y+'　'+T(b).n+(e.leg===2?' · 합산 승자 '+T(win).n:'')+(pk?' · PK '+T(win).n+' 승':'')

s.games.push([T(a).n,T(b).n,x,y,k?k.name:'리그 '+(e.r+1)+'R',pk?T(win).n:''])
lines.push({a,b,line});if(!k){for(let [i,g,h] of [[a,x,y],[b,y,x]]){let t=T(i);t.gp++;t.gf+=g;t.gd+=g-h;t.pt+=g>h?3:g===h?1:0}}
else if(e.leg===1){k.first[b]=y-x}
else if(e.group){if(k.eu){k.gd[a]+=x-y;k.gd[b]+=y-x;k.gf[a]+=x;k.gf[b]+=y}if(x===y){k.pts[a]++;k.pts[b]++;if(pk)k.pts[win]++}else k.pts[win]+=3}
else out.push(win)
if(own){let diff=a===s.id?x-y:y-x,res=e.leg===2?Math.sign(diff):diff===0&&!pk?0:win===s.id?1:-1,bonus=(a===s.id?23:7)+[6,2,0][1-res]+(k&&res===1?35:0)+[345,118,36,0][div()]-(k?0:Math.round(payroll(s.p)/s.sched[div()].length))+(!k?Math.round((s.sponsor||0)/s.sched[div()].length):0)
let streak=res<0&&s.reports[0]?.res<0
 let brand=res>0?1:res<0?(streak?-2:-1):0,gate=brand*3+Math.floor(((s.rep??20)-20)/12)
 s.rep=cap((s.rep??20)+brand);s.fame=cap((s.fame??10)+brand);bonus+=gate
 s.t=cap(s.t+(res===1?3:res===0?0:-4));s.b+=bonus;let operations=runClub(a===s.id,res);depthCover();result={actions,operations,notes,brand,gate,analysis:true,go:[x,y],delegated:auto,teams,shape:form(),xg:(a===s.id?rates:rates.slice().reverse()).map(v=>v.toFixed(2)).join(' : '),title:(auto?'위임 · ':'')+label(e)+' · '+plans[s.plan]+' / '+styles[s.tac],line,logs:logs.sort((a,b)=>a[0]-b[0]),bonus,res};s.reports.unshift(result);s.reports.length=Math.min(60,s.reports.length);s.plan=0;s.swaps={};s.msg.unshift(line);s.msg=s.msg.slice(0,8);s.r++;s.tac=0}}
if(k){k.h.unshift({title:label(e),lines});if(e.leg===1){}else if(k.eu&&e.group){if(e.j===7){let a=euroOrder(k);k.direct=a.slice(0,8);k.ids=a.slice(8,24);k.seeds[10]=k.direct}}
else if(e.group){if(e.j===2){let order=(a,b)=>k.pts[b]-k.pts[a],best=[],second=[];for(let i=0;i<k.ids.length;i+=e.group){let a=k.ids.slice(i,i+e.group).sort(order);best.push(a[0]);second.push(a[1])}k.ids=e.group===4?best.concat(second):best.length===1?best:best.concat(second.sort(order)[0])}}
else{k.ids=out.concat(k.bye);if(k.ids.length===1)k.runner=e.games[0].find(x=>x!==k.ids[0])}
if(k.ids.length===1){k.champ=k.ids[0];if(k.champ===s.id){(s.trophies??=[]).unshift([s.year,k.name]);s.b+=300;s.t=cap(s.t+18);s.h.unshift(s.year+' 🏆 '+k.name)}}}
if(result){
 let effect=''
 if(!k)effect='리그 승점 +'+(result.res===1?3:result.res===0?1:0)+' · '+prior+'위 → '+pos()+'위'
 else if(k.champ===s.id)effect='🏆 대회 우승 · 상금 €300k 포함'
 else if(e.leg===1)effect='1차전 종료 · 2차전 합산으로 결정'
 else if(e.group===36)effect='승점 '+k.pts[s.id]+' · '+(euroOrder(k).indexOf(s.id)+1)+'위'+(e.j===7?(k.direct.includes(s.id)?' · 16강 직행':k.ids.includes(s.id)?' · 플레이오프':' · 탈락'):'')
 else if(e.group)effect='조별 승점 +'+(k.pts[s.id]-gp)+' · 누적 '+k.pts[s.id]+'점'+(e.j===2?(k.ids.includes(s.id)?' · 본선 진출':' · 탈락'):'')
 else effect=k.ids.includes(s.id)?'다음 라운드 진출':k.champ!=null?'준우승':'컵 탈락'
 Object.assign(result,{effect,cash:s.b-bank,trust:s.t-trust})
 }
 s.w++;return result}
function ratingInfo(i,j){
 const ps=lastSheet.teams[i].stats,p=ps[j],swap=p.link!=null?ps[p.link]:lastSheet.actions?null:p.sub?ps.find(v=>!v.sub&&v.min===p.sub):ps.find(v=>v.sub&&v.sub===p.min)
 $('rateInfo').innerHTML='<b>'+p.n+' · '+p.r.toFixed(1)+'</b><br>'+p.p+' · '+p.min+'분 · '+p.g+'골 · '+p.a+'도움'+(swap?'<small>'+(p.sub||p.min)+'′ '+(p.sub?swap.n+' → '+p.n:p.n+' → '+swap.n)+'</small>':'')+(p.shots!=null?'<small>슈팅 '+p.shots+' · 유효 '+p.on+' · 선방 '+p.saves+' · 출전 중 '+p.ga+'실점</small>':'')+(p.why?'<small>'+p.why+'</small>':'')
}
function events26(r){
 let out=r.logs.slice()
 for(let [m,j,k,f,a,d,g,x] of r.actions||[]){
  if(k===3)continue
  let us=r.teams[j],opp=r.teams[1-j],p=us.stats[f]
  let txt=k===2?opp.stats[g].n+' 선방':k===1?opp.stats[d].n+' 차단':'골문 밖'
  out.push([m,us.n+' · '+p.n+' 슈팅 → '+txt+' · xG '+x.toFixed(2),us.n===s.n,true,null,1])
 }
 return out.sort((a,b)=>a[0]-b[0]||Number(!!b[5])-Number(!!a[5]))
}
function feed(logs){return logs.map(([m,l,ours,sub,,shot])=>shot?'<div class="line shot26">'+m+'′　'+l+'</div>':sub?'<div class="line switch">'+m+'′ ⇄ '+l+'</div>':'<div class="'+(ours?'blue':'red')+' line">'+m+'′ '+(ours?'득점':'실점')+' · '+l+'</div>').join('')}
function review26(r){
 if(!r.actions)return ''
 let ours=r.teams.findIndex(t=>t.n===s.n),order=[ours,1-ours],a=order.map(j=>r.actions.filter(e=>e[1]===j))
 const sum=l=>l.reduce((n,x)=>n+x[7],0)
 function metric(t,fn){
  let [x,y]=a.map(fn)
  return '<div class="met26"><b>'+x+'</b><small>'+t+'</small><b>'+y+'</b></div>'
 }
 const bars=Array.from({length:18},(_,i)=>a.map((v,j)=>{
  const l=v.filter(x=>Math.floor((x[0]-1)/5)===i),h=sum(l)
  return '<span title="'+(5*i+1)+'–'+(i*5+5)+'분 · '+h.toFixed(2)+' xG" style="height:'+Math.min(98,h*176)+'%">'+(l.some(e=>e[2]===3)?'●':'')+'</span>'
 }))
 let ht=a.map(l=>l.filter(e=>e[0]<=45&&e[2]===3).length)
 let top=r.actions.filter(e=>e[2]!==3).sort((a,b)=>b[7]-a[7])[0]
 let desc=''
 if(top){
  let [m,j,k,f,,d,g,x]=top,them=r.teams[1-j].stats
  desc='<p><b>'+m+'′</b>　'+r.teams[j].stats[f].n+'의 슈팅(xG '+x.toFixed(2)+')'+(k===2?'을 '+them[g].n+' 선수가 막아냈습니다.':k===1?'을 '+them[d].n+' 선수가 몸으로 막았습니다.':'이 골문을 벗어났습니다.')+'</p>'
 }
 return '<section class="review26"><small>FULL TIME　 /　전반 '+ht.join(' – ')+'　·　● 득점</small><div class="met26"><b>'+s.n+'</b><strong>'+r.go[ours]+' – '+r.go[1-ours]+'</strong><b>'+r.teams[1-ours].n+'</b></div>'+metric('슈팅',l=>l.length)+metric('유효 슈팅',l=>l.filter(x=>x[2]>=2).length)+metric('기대 득점',l=>sum(l).toFixed(2))+metric('큰 기회',l=>l.filter(x=>x[7]>=.18).length)+'<div class="waves26">'+[0,1].map(j=>'<div>'+bars.map(b=>b[j]).join('')+'</div>').join('')+'</div><div class=row><small>0′</small><small>5분별 슈팅 xG</small><small>90′</small></div>'+desc+'</section>'
}
function play(){
 if(s.events.length)return eventPop()
 let r=progressMatch(),i=0,ev=events26(r);render()
 modal('<small>MATCH LIVE</small><h3 id=liveScore>0 : 0</h3><h2 id=time>킥오프</h2><div id=feed></div>'+btn('결과 보기','finish()'))
 window.finish=()=>{clearInterval(anim);modal(recap(r))}
 anim=setInterval(()=>{
  i+=3;$('time').textContent=i===45?'45′ · 전반 종료':i+'′'
  let shots=ev.filter(g=>g[0]<=i&&!g[3])
  $('liveScore').textContent=s.n+' '+shots.filter(g=>g[2]).length+' : '+shots.filter(g=>!g[2]).length+' '+r.teams.find(q=>q.n!==s.n).n
  $('feed').innerHTML=feed(ev.filter(g=>g[0]<=i));$('feed').scrollTop=$('feed').scrollHeight
  if(i>=90)finish()
 },220)
}

function next0(){let [a,b,c,d]=[0,1,2,3].map(rank),k=s.cups;s.prev={main:k[0].champ,runner:k[0].runner,reg:k[1]?.champ,qual:c.filter(i=>!T(i).n.endsWith(' II')).slice(0,4),c:c[0],d:d[0]};s.archive.unshift({year:s.year,l:[a,b,c,d],games:s.games});let old=div();me().q=Math.round(power(s.id));s.h.unshift(s.year+' · '+titles[s.c][old]+' '+pos()+'위');s.t=cap(s.t+(pos()<=goal()?14:-24));if(!s.t){s.fired=true;return render()}
s.l=[a,b,c,d];promotion[s.c].forEach((n,i)=>{let x=s.l[i],y=s.l[i+1],up=[b,c,d][i].slice(0,n),down=[a,b,c][i].slice(-n);s.l[i]=x.filter(z=>!down.includes(z)).concat(up);s.l[i+1]=y.filter(z=>!up.includes(z)).concat(down)})
s.b+=250+Math.max(0,old-div())*500;s.year++;s.p=s.p.filter(p=>{birthday(p);p.k--;p.f=100;p.m=80;if(p.a>=20&&p.y){p.y=false;delete p.pay};return !p.life?.retiring&&p.k>0});let extra=s.p.filter(p=>p.a<=21&&!p.pin&&!p.ref&&!p.captain&&!p.returned).sort((a,b)=>b.r-a.r).slice(4);s.p=s.p.filter(p=>!extra.includes(p));s.p.forEach(p=>delete p.returned);for(let i=0;i<23;i++){let p=player(me().q,i);p.a=23+rand(9);if(s.p.filter(x=>x.p===p.p&&!x.y).length<({GK:3,DF:8,MF:7,FW:5})[p.p])s.p.push(p)}s.p.push(player(81-div()*10+s.academy,23));season();render()}
function eventPop0(){let {type,n}=s.events[0],p=s.p[n];if(!p&&type===1)type=3;let [title,a,b]=[
['계약 만료 예정','3년 연장 −'+money(renewalFee(p)),'시즌 종료 후 방출'],['이적 제안 · '+p?.p+' '+p?.r,'매각 +€'+(p?value(p):0)+'k','잔류'],['감독이 체력 회복 훈련을 요청했습니다.','회복 훈련 +20 · −€20k','기존 훈련 유지'],['지역 후원사가 팬 미팅을 제안했습니다.','참가 +€40k · 체력 −8','휴식 · 체력 +6'],['유소년 공개 테스트','유망주 영입 −€35k','보류'],['이사회가 이번 경기 승리 약속을 원합니다.','보수적 목표 · 신뢰 −1','팬 행사 개최 · −€20k / 신뢰 +4']][type];modal('<small>INBOX / 구단 결재</small><h2>'+title+'</h2>'+proposal()+'<p>잔액 '+money(s.b)+'</p>'+btn(a,'decide('+type+',1)','go')+btn(b,'decide('+type+',0)')+btn('돌아가기','closePop()','dismiss'))}
function decide0(t,y){let p=s.p[s.events[0].n],cost=[renewalFee(p),0,20,0,35,0][t]*y+(t===5&&!y?20:0);if(s.b<cost)return alert('자금 부족');s.b-=cost;if(!t){if(y){p.k=3;delete p.pay;wage(p)}else p.leave=true}if(t===1&&!p)t=3;if(t===1&&y){let to=s.events[0].club;s.b+=value(p);transferLog(p,s.id,to,value(p));s.swaps={};p.pin=false;p.captain=false;p.k=3;p.leave=false;roster(to).push(...s.p.splice(s.p.indexOf(p),1))}if(t===2||t===3){if(t===3&&y)s.b+=40;s.p.forEach(p=>p.f=cap(p.f+(t===2?20*y:y?-8:6)))}if(t===4&&y)s.p.push(s.events[0].prospect);if(t===5)s.t=cap(s.t+(y?-1:4));s.events=[];if(!auto){closePop();render()}}
function table(cols,rows){return '<table><tr>'+cols.split(' ').map(x=>'<th>'+x+'</th>').join('')+'</tr>'+rows.join('')+'</table>'}
function tr(a,c='',f=''){return '<tr class="'+c+'" '+(f?'onclick="'+f+'"':'')+'>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>'}
function standings(d,short=false){return table('구단 경기 득실 승점',rank(d).map((i,j)=>{let t=T(i);return short&&j>2&&Math.abs(j+1-pos())>1?'':tr([(j+1)+' '+logo(i,23)+' '+t.n,t.gp,t.gd,t.pt],i===s.id?'me':'','info('+i+')')}))}
function home0(){if(s.fired)return '<section><h1>대표이사 해임</h1>재정 또는 신뢰도 악화로 임기가 끝났습니다.'+btn('새 커리어','intro()','go')+'</section>'
let e=s.cal[s.w],p=s.match?.find(i=>i!==s.id),weak=p!=null&&power(p)>power(s.id)+3
return '<div class=grid><div><section class=hero>'+(s.end?'<h2>시즌 종료 · '+pos()+'위</h2>'+btn('개인상 · 시즌 정산','go(3)')+'<p>목표 '+goal()+'위 이내 · 신뢰 '+(pos()<=goal()?'+14':'−24')+'</p>'+btn('계약 정리 후 다음 시즌 →','contracts()','go'):'<div class=row><b>'+label(e)+'</b><small>HOME　 /　 AWAY</small></div><div class=teams>'+badge(s.match[0])+'<small>VS</small>'+badge(s.match[1])+'</div><div class=row>'+btn('감독 회의 · '+plans[s.plan],'coach()')+btn('상대 선수단','info('+p+')')+'</div><p><small>감독 보고 · '+(weak?'상대 전력이 강합니다. 수비로 실점을 줄여 봅시다.':'대등하거나 유리합니다. 균형 전술을 추천합니다.')+'</small></p>'+tactics()+forecast()+btn(s.events.length?'결재 1건 검토 →':'경기 시작 ▶','play()','go')+delegationUI())+'</section><section><h3>최근 경기</h3>'+recent()+'</section></div><div><section><small>'+titles[s.c][div()]+'　 /　 목표 '+goal()+'위</small><h2>현재 '+pos()+'위</h2>'+standings(div(),true)+'</section><section><h3>대회 현황</h3>'+s.cups.map((k,i)=>'<div class="line row">'+btn(k.name,'ci='+i+';go(4)')+'<small>'+statusCup(k)+'</small></div>').join('')+'</section></div></div>'}
function statusCup(k){return k.champ!=null?'🏆 '+T(k.champ).n:k.mls&&!k.h.length?'정규 시즌 후 결정':k.ids.includes(s.id)||k.direct?.includes(s.id)&&k.h.length<=10?'참가 중':k.h.some(h=>h.lines.some(l=>l.a===s.id||l.b===s.id))?'탈락':k.seeds.flat().includes(s.id)?'시드':'미참가'}
function pin(i){let p=s.p[i];if(p.life?.hurt&&!p.pin)return alert('부상 회복 후 기용할 수 있습니다.');s.swaps={};if(p.y)delete p.pay;p.y=false;p.pin=!p.pin;closePop();render()}
function price(p){return value(p)}
function clubPage0(){return '<section>'+btn('우리 팀 시즌 기록','info(s.id,2)')+'<h2>'+s.o+' 구단주</h2><p>유소년 시설 Lv.'+s.academy+' · 선수 성장 확률에 반영</p>'+(s.academy<3?btn('시설 증축 −€350k','if(s.b>=350){s.b-=350;s.academy++;render()}else alert(\'잔액 부족\')'):'')+hall()+'<h3>구단 연혁</h3>'+s.h.join('<br>')+'<p class=muted>가상 시즌 · 금액 단위 천 유로. 신뢰도 0 또는 적자 시 해임. 최하위 리그 아래로는 강등되지 않습니다. 은퇴 및 계약 만료 시 부족한 인원을 자동 보충합니다.</p>'+btn('새 게임 설정','intro()')+'</section>'}
function league(){let k=s.cups[ci];return '<div class=grid><section><h2>리그 순위</h2><small>팀 이름이나 문장을 눌러 선수단과 역사를 확인하세요.</small><select onchange="view=+this.value;render()">'+titles[s.c].map((x,i)=>'<option value='+i+(view===i?' selected':'')+'>'+x+'</option>').join('')+'</select><p>'+(s.c===6?'승강 없음 · 단일 리그':('승격 (2·3·4부) '+promotion[s.c].join(' / ')+(s.c<6?' · 차기 UCL 상위 '+(s.c===5?2:s.c===4?3:4)+'팀 / 다음 2팀 UEL':'')))+'</p>'+standings(view)+'</section><section><h2>컵 · 국제 대회</h2><select onchange="ci=+this.value;render()">'+s.cups.map((x,i)=>'<option value='+i+(ci===i?' selected':'')+'>'+x.name+'</option>').join('')+'</select><b>'+statusCup(k)+'</b><p>'+k.rule+'</p>'+euroTable(k)+k.h.map((h,i)=>'<details '+(!i?'open':'')+'><summary>'+h.title+'</summary>'+h.lines.map(l=>'<div class="line '+([l.a,l.b].includes(s.id)?'me':'')+'">'+l.line+'</div>').join('')+'</details>').join('')+'</section></div>'}
function go(i){deskCache=null;if(s.fired)i=0;tab=i;render();scrollTo(0,0)}
function render(){lifeInit();depthCover();ensureCaptain();s.archive??=[];s.reports??=[];s.games??=[];s.plan??=0;s.swaps??={};let saved=Owner.save(s,key);A.innerHTML=head+'<button id="build26" onclick="versionPanel()">업데이트 · v2.6 / '+s.baseYear+' 명단</button><div class=row><h2>'+btn(logo(s.id,32)+' '+s.n,'info(s.id,s.own?1:2)','plain')+'</h2><small>'+s.year+'/'+String(s.year+1).slice(-2)+' · '+countries[s.c]+'　'+saved+'</small><div>잔액 <b>'+money(s.b)+'</b> <button style="padding:5px 10px;font-size:12px" onclick="askInvest()">구단주 투자</button>　신뢰 <b>'+s.t+'%</b></div></div><nav>'+['홈','선수단','이적시장','구단','대회','경영'].map((x,i)=>btn(x,'go('+i+')',tab===i?'active':'')).join('')+'</nav>'+[home,squad,market,clubPage,league,officeView][tab]()}
const positions=['GK','DF','MF','FW'],plans=['주전 중심','유망주 기용','부분 로테이션'],styles=['균형','공격','수비','역습']

function windowName(){let n=s.sched[div()].length,m=n>>1;return s.end?'':s.r<4?'여름':s.r>=m&&s.r<m+4?'겨울':''}
const spare=p=>p&&!p.life?.hurt&&p.a<37&&!p.y&&p.loan==null&&!p.pin&&!p.captain&&s.p.filter(x=>!x.y&&x.loan==null&&x.p===p.p).length>({GK:2,DF:6,MF:6,FW:4})[p.p]
const fans=[[0,'지역 학교 방문 행사',5,0,-3,3],[20,'팬 사인회',10,30,-6,1],[40,'스폰서 화보 촬영',0,150,-8,2],[60,'해외 홍보 투어',80,400,-12,2],[80,'구단 다큐멘터리 제작',50,700,-6,3]]
function agenda(){lifeInit();depthCover();deskCache=null;deskTick();s.fame??=10;agenda0();let e=s.events[0];if(e.type===0&&!windowName())return
 let c=s.p.filter(spare),n=c.length?s.p.indexOf(pick(c)):-1,k=s.r%3
 if(windowName()){
  if(k===1||n<0||k===2&&s.lo>=LOAN_MAX)s.events=[{type:6}]
  else if(n>=0)s.events=[{type:k===2&&s.lo<LOAN_MAX?7:1,n,club:pick(s.l[div()].filter(i=>i!==s.id))}]
 }else if(e.type===1||e.type===3||rand(100)<s.fame*.45){
  let ok=fans.map((f,i)=>i).filter(i=>s.fame>=fans[i][0]);s.events=[{type:8,f:pick(ok.slice(-2))}]}}
function eventPop(){let e=s.events[0];if(e.type<6)return eventPop0()
 let p=s.p[e.n],h,a,x='',f=fans[e.f]
 if(e.type===6){h='스카우트 영입 보고';a='이적시장에서 검토'}
 if(e.type===7){h='임대 요청 · '+p.n;a='임대 보내기 +'+money(Math.round(value(p)*.1));x=origin(e.club)+' 에서 시즌 종료까지 원합니다.'+coachNote(p,false)}
 if(e.type===8){h=f[1];a='진행';x='비용 '+money(f[2])+' · 수익 '+money(f[3])+' · 체력 '+f[4]+' · 유명세 +'+f[5]+' · '+['지역 신뢰','팬 지지','파트너 신뢰','팬 지지','팬 지지'][e.f]+' +4'}
 modal('<small>INBOX / 구단 결재</small><h2>'+h+'</h2><p>'+x+'</p>'+btn(a,'answer(1)','go')+btn('보류','answer(0)')+btn('돌아가기','closePop()','dismiss'))}
function answer(y){let e=s.events[0],f=fans[e.f]
 if(y&&e.type===8){if(s.b<f[2])return alert('자금 부족');s.b+=f[3]-f[2];s.p.forEach(p=>p.f=cap(p.f+f[4]));s.fame=cap(s.fame+f[5]);relation(['local','fan','partner','fan','fan'][e.f],4);officeNote(f[1]+' 진행')}
 if(y&&e.type===7)loanOut(e.n,e.club)
 s.events.shift();closePop();if(y&&e.type===6)tab=go0();render()}
function go0(){return 2}
function decide(t,y){if(t>=6){s.events.shift();return}if(t===1&&y&&!spare(s.p[s.events[0].n]))return alert('주장·우선 선발·임대 선수이거나 인원이 부족합니다.');if(t===1&&y&&!windowName())return alert('이적시장이 닫혀 있습니다.');decide0(t,y)}
function loanOut(n,to){if((s.lo||0)>=LOAN_MAX)return alert('이번 시즌 임대 보내기 한도('+LOAN_MAX+'명)를 모두 사용했습니다.');if(!windowName())return alert('이적시장이 닫혀 있습니다.');let p=s.p[n];if(!p||p.life?.hurt||p.life?.retiring||p.loan!=null||(!p.y&&!spare(p)))return alert('현재 임대할 수 없습니다.');let id=s.year+'-'+s.lo;logMove(p,s.n,T(to).n,Math.round(value(p)*.1),'임대');p.outID=id;p.wasYouth=p.y;p.y=false;roster(to).push(p);s.b+=Math.round(value(p)*.1);(s.out??=[]).push({p,to});s.lo=(s.lo||0)+1;s.p.splice(n,1);s.swaps={};p.pin=p.captain=false;let e=s.events[0];if(e?.n===n)s.events=[];else if(e?.n>n)e.n--}
function sendLoan(n){if(s.p[n].a>=37)return alert('시즌 종료 후 은퇴 예정인 선수입니다.');if((s.lo||0)>=LOAN_MAX)return alert('이번 시즌 임대 보내기 한도('+LOAN_MAX+'명)를 모두 사용했습니다.');let p=s.p[n];if(!p.y&&!spare(p))return alert('해당 포지션 인원이 부족합니다.');loanOut(n,pick(s.l[div()].filter(i=>i!==s.id)));closePop();render()}
function profile(i){profile0(i);let p=s.p[i];if(p.life.hurt||p.life.retiring)return;if(p.loan!=null)D.insertAdjacentHTML('beforeend','<p>임대 영입 선수 (시즌 종료 후 복귀)</p>');else D.insertAdjacentHTML('beforeend',windowName()?btn('임대 보내기','sendLoan('+i+')'):'<p>임대는 여름·겨울 이적시장에만 가능합니다.</p>')}
function market(){if(windowName()&&s.period!==s.year+windowName()){deskTick();s.market=recommend();Owner.save(s,key)}if(s.mb!==s.b){s.market=recommend()}let w=windowName();return marketBoard()+'<section><h3>'+(w?w+' 이적시장 열림':'이적시장 닫힘 (여름·겨울에만 거래)')+'</h3>'+'<p>이번 시즌 임대 영입 '+(s.li||0)+'/'+LOAN_MAX+' · 임대 보내기 '+(s.lo||0)+'/'+LOAN_MAX+'</p>'+(s.out||[]).map(o=>'<div class=line>임대 보냄 · '+o.p.n+' → '+T(o.to).n+'</div>').join('')+s.p.filter(p=>p.loan!=null).map(p=>'<div class=line>임대 영입 · '+p.n+' ← '+(p.parent||T(p.loan)?.n||'원소속팀')+'</div>').join('')+'</section>'+veteranPanel()+market0()+(s.exports||[]).slice().reverse().map(([n,c,t,y,f,r])=>'<div class=line>'+y+' · '+n+' ('+r+') → '+t+' · '+money(f)+'</div>').join('')}
const refKey=p=>p.ref?.join('#')
const flagClub=n=>atlas.find(x=>x.n===n)?.c??8
const marketCountries=[...countries,'기타 유럽']
const leftInWindow=()=>windowName()?4-(s.r-(windowName()==='겨울'?s.sched[div()].length>>1:0)):0
const canLeave=(r,p)=>!p.outID&&!p.y&&p.loan==null&&!p.captain&&r.filter(x=>!x.y&&!x.outID&&x.p===p.p).length>[1,5,5,3][positions.indexOf(p.p)]
function logMove(p,from,to,fee,mode){
 let time=s.year+' '+(windowName()||'시즌 종료')
 ;(p.moves??=[]).unshift([time,from,to,mode])
 ;(s.news??=[]).unshift([time,p.n,from,to,fee,mode])
 s.news.length=Math.min(60,s.news.length)
}
function deskTick(){
 let w=windowName()
 if(!w)return
 let id=s.year+w
 if(s.period!==id){
  s.period=id;s.locks={};s.counter={};s.scan=null
  s.free=(s.free||[]).filter(p=>p.expYear===s.year)
  let clubs=shuffle(s.l.flat().filter(i=>i!==s.id))
  for(let i of clubs.slice(0,8)){
   let r=roster(i),p=r.filter(x=>canLeave(r,x)&&!x.pin&&x.a<34).sort((a,b)=>a.r-b.r)[0]
   if(!p)continue
   r.splice(r.indexOf(p),1);p.expYear=s.year;p.lastClub=T(i).n
   logMove(p,p.lastClub,'자유계약',0,'계약 만료');s.free.push(p)
  }
 }
 if(s.deskTurn===id+s.r)return
 s.deskTurn=id+s.r
 let clubs=shuffle(s.l[div()].filter(i=>i!==s.id))
 for(let j=0;j<(leftInWindow()===1?3:1);j++){
  let a=clubs[2*j],b=clubs[2*j+1]
  if(b==null)continue
  let r=roster(a),dest=roster(b),p=pick(r.filter(q=>canLeave(r,q)&&q.a<34&&dest.filter(t=>t.p===q.p).length<10))
  if(!p)continue
  r.splice(r.indexOf(p),1);dest.push(p);p.k=3
  logMove(p,T(a).n,T(b).n,value(p),'AI 이적')
 }
}
function deadline(){
 return leftInWindow()===1?'<div class="deadline"><b>마감일 · 다음 경기 전까지</b><br>이번 경기 후 시장이 닫힙니다. 이적료 요구액이 낮아진 선수를 확인하세요. '+btn('협상실 열기','go(2)')+'</div>':''
}
function marketBoard(){
 let opts=marketCountries.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')
 return '<section class="desk"><small>GLOBAL TRANSFERS　/　'+(windowName()?windowName()+' · '+leftInWindow()+'경기 후 마감':'검색만 가능')+'</small><h2>세계 이적시장</h2><p>잔액 '+money(s.b)+' · 연봉 총액 '+money(payroll(s.p))+'</p>'+(leftInWindow()===1?'<div class=deadline><b>마감일 특가</b> · 다음 경기 전까지 요구 이적료율 12%p 인하</div>':'')+
 '<div class="finder"><input id="term24" placeholder="선수 또는 구단 · Messi" oninput="listOffers()"><select id="area24" onchange="listOffers()"><option value="">전 세계</option>'+opts+'</select><select id="role24" onchange="listOffers()"><option value="">전 포지션</option>'+positions.map(n=>'<option>'+n+'</option>').join('')+'</select><select id="filter24" onchange="listOffers()"><option value="">전체</option><option value="cheap">예산 이내</option><option value="kid">21세 이하</option><option value="fa">자유계약</option><option value="short">관심 선수</option></select></div>'+
 '<div class=row>'+btn('선수 검색','listOffers()')+btn('유망주 스카우트','dispatchScout()')+'</div><div id="hits24"><small>영문 이름이나 구단을 검색하세요. 손흥민·메시 등은 한글 검색도 가능합니다. 자유계약과 구단 간 거래는 게임 내 시뮬레이션입니다.</small></div>'+scanView()+
 s.p.map((p,i)=>p.option?'<div class="row line">'+p.n+' · 시즌 종료 전 '+btn('완전 영입 '+money(p.option),'convertLoan('+i+')')+'</div>':'').join('')+
 '<details><summary>이적 소식 · 최근 60건</summary>'+((s.news||[]).map(([time,n,a,b,f,m])=>'<div class=line><small>'+time+' · '+m+'</small><b>'+n+'</b>　'+money(f)+'<br>'+a+' → '+b+'</div>').join('')||'아직 거래가 없습니다.')+'</details></section>'
}
let offers=[],deskCache=null,focusOffer=null
function makePool(){
 let pool=[],seen=new Set(),country=new Map(atlas.map(x=>[x.n,x.c]))
 let add=(p,club,from,src,fa=false)=>{
  let key=refKey(p)||club+'#'+p.n+p.p
  if(seen.has(key))return
  seen.add(key)
  if(p.y||p.outID||p.loan!=null)return
  let c=country.get(club)??8
  pool.push({key,p,club,from,src,fa,c,search:norm(p.n+' '+club),fee:fa?0:value(p)})
 }
 for(let p of s.p)if(p.ref)seen.add(refKey(p))
 for(let p of s.free||[])add(p,p.lastClub,-2,s.free,true)
 let local=new Set()
 for(let id of s.l.flat()){
  let n=T(id).n;local.add(n)
  if(id===s.id)continue
  let r=roster(id);for(let p of r)add(p,n,id,r)
 }
 for(let n of teamsIndex){
  if(local.has(n))continue
  let id=s.db.findIndex(t=>t.n===n)
  if(id>=0&&T(id).players){for(let p of T(id).players)add(p,n,id,T(id).players);continue}
  REAL[n].forEach((row,j)=>{
   if(seen.has(n+'#'+j)||s.claim?.[n+'#'+j])return
   let p=createPro(n,row,j);p.k=3
   if(p.a+s.year-s.baseYear>Math.max(37,p.a))return
   for(let i=s.baseYear;i<s.year;i++)birthday(p)
   add(p,n,id,null)
  })
 }
 return pool
}
function getPool(){
 if(deskCache?.s!==s||deskCache.r!==s.r||deskCache.year!==s.year)deskCache={s,r:s.r,year:s.year,pool:makePool()}
 return deskCache.pool
}
function listOffers(page=0){
 let term=norm($('term24').value.trim()),area=$('area24').value,role=$('role24').value,filter=$('filter24').value
 offers=getPool().filter(o=>o.search.includes(term)&&(!area||+area===o.c)&&(!role||o.p.p===role)&&(!filter||({cheap:o.fee<=s.b,kid:o.p.a<=21,fa:o.fa,short:s.short?.includes(o.key)})[filter])).sort((a,b)=>b.p.r-a.p.r||a.fee-b.fee)
 let start=page*12
 $('hits24').innerHTML='<small>'+offers.length+'명 · 금액 단위 €1,000</small>'+offers.slice(start,start+12).map((o,i)=>offerLine(o,'openOffer(offers['+(i+start)+'])')).join('')+'<div class=row>'+(page?btn('‹ 이전','listOffers('+(page-1)+')'):'')+(offers.length>start+12?btn('다음 ›','listOffers('+(page+1)+')'):'')+'</div>'
}
function offerLine(o,act){return btn('<b>'+o.p.r+'</b><span>'+o.p.n+'<small>'+o.p.p+' · '+o.p.a+'세 · '+o.club+'</small></span><span>'+(o.fa?'FA':money(o.fee))+' ›</span>',act,'offerline')}
function dispatchScout(){
 let area=$('area24').value
 if(!windowName()||leftInWindow()===1)return alert('이적시장 마감일 전까지 파견할 수 있습니다.')
 if(s.scan?.turn>s.r)return alert('스카우트가 이동 중입니다.')
 if(s.b<15)return alert('파견 비용 €15k가 필요합니다.')
 let a=getPool().filter(o=>o.p.a<=21&&(!area||o.c===+area)).sort((a,b)=>(b.p.pot+b.p.r)-(a.p.pot+a.p.r))
 if(!a.length)return alert('이 지역에 후보가 없습니다.')
 let ids=[...new Set([...a.filter(o=>o.fee<=s.b-15).slice(0,2),...a.slice(0,4)])].slice(0,4).map(o=>o.key)
 if(!confirm((area?marketCountries[area]:'전 세계')+'에 €15k로 스카우트를 파견할까요? 다음 경기 후 보고서가 도착합니다.'))return
 s.scan={turn:s.r+1,ids};s.b-=15;render()
}
let targets=[]
function scanView(){
 if(!s.scan)return ''
 if(s.r<s.scan.turn)return '<p>스카우트 파견 중 · 다음 경기 후 도착</p>'
 targets=s.scan.ids.map(k=>getPool().find(o=>o.key===k)).filter(Boolean)
 return '<h3>유망주 보고서</h3>'+targets.map((o,i)=>offerLine(o,'openOffer(targets['+i+'])')+'<small>잠재 '+o.p.pot+' · '+kinds[kind(o.p)][0]+'</small>').join('')
}
function bid(i){
 let x=s.market[i],o=getPool().find(o=>o.from===x.from&&o.p===roster(x.from)[x.index]&&o.p.n===x.n)
 if(o)openOffer(o);else{deskCache=null;s.market=recommend();render();alert('선수단 변경으로 추천을 갱신했습니다.')}
}
function quote(o){
 let p=o.p,level=power(s.id),gap=p.r-level,seed=Array.from(o.key).reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)
 let prefer=gap-(s.rep??20)/12-(s.fame??10)/25+(seed%7-3)
 let interest=prefer>15?'거절':prefer>6?'높은 연봉 요구':prefer<0?'적극적':'협상 가능'
 let salary=Math.max(1,Math.round(wage(p)*(interest==='높은 연봉 요구'?1.38:interest==='적극적'?.94:1.06)))
 if(policyFit(p))salary=Math.max(1,Math.round(salary*.92));let locked=o.src&&!o.fa&&!canLeave(o.src,p)
 let ask=Math.ceil(o.fee*(1+(seed%15)/100+(p.a<22?.1:0)-(leftInWindow()===1?.12:0)))
 return {salary,ask,interest,locked,clause:Math.ceil(o.fee*1.4),option:Math.ceil(o.fee*.85),rent:Math.ceil(o.fee*.18)}
}
function pinTarget(){
 let l=s.short??=[],k=focusOffer.key
 if(l.includes(k))l.splice(l.indexOf(k),1);else l.push(k)
 Owner.save(s,key);openOffer(focusOffer)
}
function openOffer(o){
 if(!o)return
 focusOffer=o
 let {p,club,fa}=o,{salary,ask,interest,locked,clause,rent,option}=quote(o),counter=s.counter?.[o.key]
 let controls=!windowName()?'시장이 닫혀 있습니다.':s.locks?.[o.key]?'이번 시장 협상 종료':interest==='거절'?'선수 측이 구단 명성과 전력 차이로 이적을 거절했습니다.':locked?'소속팀이 포지션 인원 부족으로 선수를 보내지 않습니다.':
 '<div class="terms"><label>이적료 (€k)<input type=number id=tf min=0 step=1 value="'+(counter?ask:o.fee)+'" '+(fa?'disabled':'')+'></label><label>연봉 (€k)<input id=tw type=number min=1 step=1 value="'+(counter?salary:wage(p))+'"></label></div><label>계약 기간<select id=years24>'+[1,2,3,4,5].map(y=>'<option '+(y===3?'selected':'')+' value="'+y+'">'+y+'년</option>').join('')+'</select></label><small>연봉은 리그 경기마다 나눠 지급합니다.</small><p role=status id=rep24>'+(counter?'역제안 · 이적료 '+money(ask)+' / 연봉 '+money(salary)+' 이상':'')+'</p>'+btn('조건 제안','negotiate(0)','go')+(fa?'':btn('바이아웃 '+money(clause)+' · 연봉 '+money(salary),'negotiate(1)')+btn('시즌 임대 '+money(rent)+' · 완전 영입 옵션 '+money(option),'negotiate(2)'))
 modal(resultClose+'<small>TRANSFER ROOM · '+(fa?'자유계약':club)+'</small><h2>'+p.n+' · '+p.r+'</h2><p>'+p.p+'　'+p.a+'세　희망 연봉 '+money(salary)+(policyFit(p)?' · 영입 방침 8% 할인':'')+'<br>관심도　<b>'+interest+'</b> · 잔액 '+money(s.b)+'</p>'+controls+btn(s.short?.includes(o.key)?'★ 관심 해제':'☆ 관심 등록','pinTarget()')+coachNote(p,true)+card(p)+btn('닫기','closePop()','dismiss'))
}
function negotiate(mode){
 const o=focusOffer,{salary,ask,interest,locked,clause,rent,option}=quote(o)
 if(!windowName()||locked||interest==='거절'||s.locks?.[o.key]||!getPool().includes(o))return
 let amt=mode===2?rent:mode===1?clause:+$('tf').value,pay=mode?salary:+$('tw').value,years=+$('years24').value
 let say=m=>$('rep24').textContent=m
 if(!Number.isSafeInteger(amt)||!Number.isSafeInteger(pay)||amt<0||pay<1||pay>1e7)return say('금액을 정수로 확인하세요.')
 if(amt>s.b)return say('이적료가 잔액보다 큽니다.')
 if(mode===2&&s.li>=LOAN_MAX)return say('이번 시즌 임대 영입 한도를 모두 사용했습니다.')
 if(!mode&&(amt<ask||pay<salary)){
  let count=(s.counter??={})[o.key]=(s.counter[o.key]||0)+1
  if(count>=3){(s.locks??={})[o.key]=true;Owner.save(s,key);return openOffer(o)}
  $('tf').value=ask;$('tw').value=salary;Owner.save(s,key)
  return say('역제안 · '+money(ask)+' / 연봉 '+money(salary)+' 이상 · '+(3-count)+'회 남음')
 }
 if(!confirm(o.p.n+' · '+(mode===2?'시즌 임대':years+'년 계약')+'\n즉시 지급 '+money(amt)+' · 연봉 '+money(pay)+'\n계약을 확정할까요?'))return
 let p=o.p,src=o.src
 if(!src&&o.from>=0){src=roster(o.from);p=src.find(x=>refKey(x)===o.key)}
 if(src){if(!p||!src.includes(p)||(!o.fa&&!canLeave(src,p)))return say('원소속팀의 인원이 부족합니다.');src.splice(src.indexOf(p),1)}
 if(p.ref&&!s.l.flat().includes(o.from)&&!o.fa)(s.claim??={})[o.key]=true
 p.pay=pay;p.k=years;p.pin=p.captain=p.leave=false
 if(mode===2){p.loan=s.l.flat().includes(o.from)?o.from:-1;p.option=option;p.parent=o.club;s.li++}
 s.b-=amt;s.p.push(p);s.swaps={}
 logMove(p,o.fa?'자유계약':o.club,s.n,amt,mode===2?'임대':mode===1?'바이아웃':o.fa?'FA 영입':'완전 이적')
 deskCache=null;s.market=recommend();closePop();render();alert(p.n+' 계약 완료')
}
function convertLoan(i){
 let p=s.p[i];if(!p?.option||p.loan==null)return
 if(s.b<p.option)return alert('잔액 부족')
 if(!confirm(p.n+' 완전 영입 · '+money(p.option)+' / 3년 계약'))return
 s.b-=p.option;logMove(p,p.parent,s.n,p.option,'임대 후 영입');delete p.loan;delete p.option;delete p.parent;p.k=3;deskCache=null;render()
}

function next(){deskCache=null;s.p=s.p.filter(p=>{if(p.loan==null)return true;let f=p.loan;logMove(p,s.n,p.parent||T(f)?.n||'원소속팀',0,'임대 복귀');delete p.loan;delete p.option;delete p.parent;if(f===-1){delete s.claim[refKey(p)];return false}p.pin=p.captain=false;p.k=3;roster(f).push(p);return false})
 ;(s.out||[]).forEach(({p,to})=>{let r=roster(to),k=r.findIndex(x=>x.outID===p.outID);if(k>=0)p=r.splice(k,1)[0];logMove(p,T(to).n,s.n,0,'복귀');p.y=p.wasYouth;delete p.wasYouth;delete p.outID;p.returned=true;if(p.a<=23)p.r=Math.min(p.pot,p.r+3);p.k=Math.max(2,p.k);s.p.push(p)});s.out=[]
 let d=div(),first=pos()===1,retired=farewell();next0();if(!s.fired){s.fame=cap((s.fame??10)+(div()<d?15:0)+(first?10:0));render();if(retired.length)ceremony(retired)}}
const avg=p=>p.count?(p.total/p.count).toFixed(1):'–'
function progressMatch(){deskCache=null;return progressMatch1()}
function progressMatch1(){return progressMatch0()}
function home(){return (s.fired?'':lifeSummary())+(s.fired?'':deadline()+(s.scan?.turn===s.r?'<div class=advice>스카우트가 돌아왔습니다. '+btn('유망주 보고서','go(2)')+'</div>':''))+(s.fired?'':'<p>명성 '+(s.rep??20)+' · 인지도 '+(s.fame??10)+' / 100 · '+(windowName()?windowName()+' 이적시장 진행 중':'이적시장 마감')+'</p>')+home0()}
function createPro(team,row,index){
 let [n,j,a,apps,g,ass,m,rating,pass,inter,drib,xg,xa,save,sv,starts]=row
 let r=seasonRating(team,index);
 let p={n,p:positions[j],a,r,y:false,pot:Math.min(98,r+Math.max(0,26-a)*2),f:100,m:80,x:0,g:0,k:2+rand(3),ref:[team,index]};growthRoom(p);p.growth23=true
 return p
}
function historical(p){return p.ref&&REAL[p.ref[0]][p.ref[1]]}
function ability(p){
 let [,j,,apps,g,ass,m,rt,pass,intc,dr,xg,xa,save,sv,starts]=historical(p),r=p.r,mins=Math.max(650,m||starts*70+apps*10),rate=90/mins
 let shots=historical(p)[17],sharp=shots&&shots[0]>=15?(shots[1]/shots[0]-.35)*9:0
 let finish=r+sharp+[-40,-17,-8,-5][j]+Math.min(17,(g+(xg<0?g:xg/10))*rate*12)
 let distribute=r+[-8,-4,0,-6][j]+(pass<0?0:(pass/10-32)*.16)+Math.min(11,(ass+(xa<0?ass:xa/10))*rate*10)
 let defend=r+[-14,0,-7,-20][j]+(intc<0?0:(intc/10-1)*6)
 let carry=r+[-14,-5,-1,1][j]+(dr<0?0:(dr/10-1)*5)
 let stop=j===0?r+Math.min(9,(save?(save-68)*.4:0)+Math.min(3,sv/35)):r-38
 return [finish,distribute,defend,carry,stop,r+(j<2?3:-2)].map(x=>Math.max(1,Math.min(99,Math.round(x))))
}
function evidence(p){
 let d=historical(p);if(!d)return '<small>가상 선수 · 게임 생성 능력치</small>'
 let [,j,,apps,g,a,m,r,pass,it,dr,xg,xa,save,sv]=d
 let vals=[['슈팅 / 유효',d[17]?.[0]?d[17][0]+' / '+d[17][1]:null],['평점',r?(r/100).toFixed(2):null],['패스 성공/90',pass>=0?pass/10:null],['가로채기/90',it>=0?it/10:null],['돌파 성공/90',dr>=0?dr/10:null],['xG',xg>=0?xg/10:null],['xA',xa>=0?xa/10:null],['선방률 추정',save?save+'%':null]]
 return '<div class=advice><b>'+(active26?'2026.12 명단':data[6][0].split('|').includes(p.ref[0])?'MLS 2025':'2025/26')+' · '+p.ref[0]+'</b><br>'+apps+'경기 · '+(d[16]?'나이 추정 · 골/도움 자료 미수록':g+'골 · '+a+'도움')+(j===0?' · '+sv+'선방':'')+'<small>'+vals.filter(v=>v[1]!=null).map(v=>v.join(' ')).join(' · ')+'</small><small>ESPN 명단 · 미수록 기록은 0으로 표시 · 아래 능력치와 연봉은 게임 추정값</small></div>'
}

function makeSquad(n){let a=REAL[n].map((row,j)=>createPro(n,row,j)).filter(p=>!s.claim?.[refKey(p)]);positions.forEach((t,i)=>{while(a.filter(p=>p.p===t).length<[2,7,6,4][i]){let p=player(69-9*tierFor(n),[0,3,11,18][i]);p.synthetic=true;a.push(p)}});return a}
function roster(i){let t=i===s.id?null:T(i);if(t&&!t.players&&Object.hasOwn(REAL,t.n))t.players=makeSquad(t.n);return roster0(i)}
function useLogos(){Object.assign(logos,s?.logos)}
function addLogos(files){for(let f of files){let name=f.name.replace(/\.[^.]+$/,''),im=new Image();im.onload=()=>{let c=document.createElement('canvas'),k=Math.min(1,128/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);(s.logos??={})[name]=c.toDataURL('image/png');useLogos();render()};im.src=URL.createObjectURL(f)}}
function clubPage(){return '<section>'+btn('세계 선수 검색','browseAtlas()')+'<h2>구단 역사</h2><div class=row>'+(s.own?btn('실제 구단 역사','info(s.id,1)','active'):'')+btn('내 커리어','info(s.id,2)')+'</div><label for=historic>리그별 구단 기록</label><select id=historic onchange="if(this.value)info(+this.value,1);this.value=\'\'"><option value="">구단 선택</option>'+s.l.map((teams,d)=>'<optgroup label="'+titles[s.c][d]+'">'+teams.filter(i=>i!==s.id||s.own).map(i=>'<option value="'+i+'">'+T(i).n+'</option>').join('')+'</optgroup>').join('')+'</select><small>1993/94~2025/26 수록 시즌 · 시즌을 눌러 승리 경기 확인</small><details><summary>선수 데이터 안내</summary><p>'+(active26?'2026년 12월 ESPN 명단과 출전 기록을 반영했습니다. 이전 시즌과 연결한 선수는 과거 추정치도 반영합니다. 명단에 없는 하부리그에는 가상 선수가 포함됩니다.':'이 커리어는 2025/26 기존 명단과 게임 이적을 유지합니다. 새 명단은 업데이트 메뉴에서 새 커리어를 시작하면 적용됩니다.')+' 능력치와 연봉은 게임용 추정치입니다. Opta 공식 평점이 아니며 자료가 부족한 팀은 가상 선수로 보충합니다. 일부 하부리그는 전원 가상입니다.</p><a href="https://www.espn.com/soccer/" target="_blank">ESPN</a> · <a href="https://www.fotmob.com/" target="_blank">FotMob</a></details></section>'+youthPanel()+awardPanel()+'<section><h3>구단 이미지 바꾸기</h3><small>파일 이름을 팀 이름과 같게 해 주세요 (예: Arsenal.png)</small><br><input type=file accept="image/*" multiple onchange="addLogos(this.files)"></section>'+clubPage0()}
function logo(i,size=48){useLogos();return logo0(i,size)}
function logo0(i,size=48){
 let n=T(i).n,k=n.replace(/ U21$/,'');if(!Object.hasOwn(logos,k))k=k.replace(/ (II|U23|Futuro)$/,'');let src=i===s.id&&!s.own?'':Object.hasOwn(logos,k)?logos[k]:''
 if(src)return '<img class=crest alt="" width="'+size+'" height="'+size+'" src="'+src+'">'
 let color=i===s.id?s.color:'hsl('+i*71+' 55% 43%)'
 return `<svg class=crest width="${size}" height="${size}" viewBox="0 0 72 80"><path fill="${color}" stroke="#fff" stroke-width="3" d="M36 3L69 12V41Q67 64 36 77Q5 64 3 41V12Z"/><path fill="#fff3" d="M5 42L51 9L66 14L11 55Z"/><text x="36" y="22" fill="white" font-size="13" text-anchor="middle">★</text><text x="36" y="49" font-size="19" font-weight="900" text-anchor="middle" fill="white">${Array.from(n).slice(0,3).join('').toUpperCase()}</text></svg>`
}
function badge(i){return '<button class=badge onclick="info('+i+')">'+logo(i,62)+'<span>'+T(i).n+'</span></button>'}
function roster0(i){
 if(i===s.id)return s.p
 let t=T(i)
 if(!t.players){t.players=[];for(let j=0;j<23;j++){let p;do{p=player(t.q-2,j)}while(t.players.some(a=>a.n===p.n));t.players.push(p)}}
 return t.players
}
function xi(i,plan=0,custom=false,chosen=s.tac){
 let t=i===s.id?chosen:matchStyle(i),a=roster(i),fit=p=>i!==s.id||!p.life?.hurt,base=positions.flatMap((pos,j)=>a.filter(p=>fit(p)&&p.p===pos&&!p.y).sort((x,y)=>merit(y,t)-merit(x,t)).slice(0,shapes[t][j]))
 if(plan){
 let pool=a.filter(p=>fit(p)&&!base.includes(p)&&(plan===1?p.y||p.a<=21:!p.y)).sort((x,y)=>plan===1?(y.y*100+y.pot)-(x.y*100+x.pot):score(y)-score(x)),used=[]
 for(let p of pool){if(used.length>= (plan===1?2:3))break
 let last=base.findLastIndex(x=>x.p===p.p&&!x.pin&&!used.includes(x.p))
 if(last>=0){base[last]=p;used.push(p.p)}}
 }
 if(custom)for(let [j,k] of Object.entries(s.swaps||{})){let p=a[k];if(p&&fit(p)&&base[j]?.p===p.p&&!base.includes(p))base[j]=p}
 return base
}
function lineup(){return xi(s.id,s.plan||0,true)}
function power(i){return (i===s.id?lineup():xi(i)).reduce((a,p)=>a+p.r-(100-p.f)*.12+(p.m-75)*.06,0)/11}
function coach(){
 let base=xi(s.id),rival=s.match.find(i=>i!==s.id),low=base.filter(p=>p.f<68).length,gap=power(rival)-power(s.id),rec=low?2:gap<-4?1:0
 let reasons=['가장 강한 11명으로 승점을 노립니다.','최대 두 포지션에 유소년 또는 21세 이하 선수를 투입합니다.','서로 다른 포지션의 주전 최대 3명을 쉬게 합니다.']
 let tactical=j=>j===2?3:gap>3?2:j===1?0:1
 let changes=x=>x.map((p,j)=>p===base[j]?'':p.p+' '+base[j].n+' → '+p.n).filter(Boolean).join('<br>')
 modal('<div class=row><h2>'+boss()[0]+' · 경기 준비</h2>'+btn('완료','closePop()','dismiss')+'</div><p>주전 중 체력 68 미만 '+low+'명 · 상대 전력 '+power(rival).toFixed(1)+'</p>'+plans.map((n,j)=>{
 let scheme=tactical(j),x=xi(s.id,j,false,scheme),regular=xi(s.id,0,false,scheme),c=x.map((p,k)=>p===regular[k]?'':p.p+' '+regular[k].n+' → '+p.n).filter(Boolean).join('<br>')
 return '<div class=line>'+btn(n+(j===rec?' · 추천':''),'setPlan('+j+')',s.plan===j?'active':'')+'<small>'+styles[scheme]+' '+form(scheme)+' · 평균 능력 '+(x.reduce((v,p)=>v+p.r,0)/11).toFixed(1)+' · 체력 '+Math.round(x.reduce((v,p)=>v+p.f,0)/11)+'%</small><small>'+reasons[j]+'</small>'+(c||(!j?'기본 '+form(scheme): '교대 가능한 후보 없음'))+'</div>'}).join('')+'<h3>선발 조정 · '+form()+' · '+power(s.id).toFixed(1)+'</h3><small>한 자리씩 교체할 수 있습니다. 새 제안을 고르면 직접 조정한 내용이 초기화됩니다.</small>'+lineup().map((p,j)=>'<div class=slot><b>'+p.p+'</b><select onchange="s.swaps['+j+']=+this.value;render();coach()">'+s.p.map((q,k)=>!q.life?.hurt&&q.p===p.p&&(q===p||!lineup().includes(q))?'<option value="'+k+'" '+(q===p?'selected':'')+'>'+(q.y?'🌱 ':'')+q.n+' · '+q.r+' / 체력 '+q.f+'</option>':'').join('')+'</select></div>').join('')+btn('이대로 출전','closePop()','go'))
}
function setPlan(j){s.tac=j===2?3:power(s.match.find(i=>i!==s.id))>power(s.id)+3?2:j===1?0:1;s.plan=j;s.swaps={};render();coach()}
function playerTimeline(p,archiveOnly=false){
 const key=refKey(p),moves=careers[key]||[],seasons=[],records=[]
 if(p.ref){
  let [n,j]=p.ref,raw=historical(p)
  seasons.push([active26?2026:2025,n,seasonRating(n,j)]);if(reg26.has(key))seasons.push([2025,...reg26.get(key)])
  for(let [y,t,d,a,g,b,v,st] of playerYears[key]||[])seasons.push([y,t,adjusted(['',p.p==='GK'?0:raw[1],0,a,g,b,0,0,-1,-1,-1,-1,-1,0,v,st],d-1,t)])
 }
 let event=(time,a,b,type)=>'<div class="trail"><span>'+time+'</span><div><small>'+type+'</small>'+a+' → <b>'+b+'</b></div></div>'
 let prev=''
 for(let [y,n] of seasons.sort((a,b)=>a[0]-b[0])){
  if(prev!==n)records.unshift('<div class="trail"><span>'+y+'</span><div>'+n+'<small>'+(prev?'출전 자료상 소속 변경':'가장 이른 수록 시즌')+'</small></div></div>')
  prev=n
 }
 const inGame=archiveOnly?'':(p.moves||[]).map(([t,a,b,m])=>event(t,a,b,'게임 · '+m)).join('')
 let hist=moves.map(([d,a,b])=>event(d.replaceAll('-','.'),a,b,'등록 변경')).join('')
 if(active26&&p.ref&&moves.length)hist='<div class=trail><span>2026.12</span><div>'+p.ref[0]+'<small>명단 기준 소속</small></div></div>'+hist
 let ratings=[...(archiveOnly?[]:(p.timeline||[]).slice().reverse()),...seasons.reverse()]
 return '<details '+(archiveOnly?'open':'')+' class="trailBox"><summary>커리어 · '+(moves.length?'등록 이동 '+moves.length+'건':'소속 변동')+'</summary>'+inGame+(hist||records.join('')||'<small>등록 이동 기록이 없습니다.</small>')+(hist?'<small>Transfermarkt 기반 공개 데이터 · 2026년 6월까지 수록된 이력입니다. 임대 복귀와 유소년 승급도 포함되며 일부 날짜는 시즌 기준일입니다.</small>':records.length?'<small>실제 이적일이 확인되지 않아 기록이 있는 시즌만 표시합니다.</small>':'')+'</details>'+(ratings.length?'<details><summary>시즌별 OVR 추정치</summary>'+ratings.map(([y,n,r,type])=>'<div class="line row"><span>'+y+'　'+n+(type?' · 게임':'')+'</span><b>'+r+'</b></div>').join('')+'</details>':'')
}
let lastSheet
function grades(r){
 lastSheet=r
 let i=Math.max(0,r.teams.findIndex(t=>t.n===s.n))
 return '<div id="sheet">'+pitch(i)+'</div>'
}
function side(i){$('sheet').innerHTML=pitch(i)}

function pitch(i){
 let teams=lastSheet.teams,t=teams[i],mvp=teams.flatMap(t=>t.stats).sort((a,b)=>b.r-a.r||b.g-a.g)[0]
 let lines=['FW','MF','DF','GK'].map(pos=>t.stats.filter(p=>!p.sub&&p.p===pos))
 function dot(p,sub=false){
  let name=p.n.replace(/^Ⓒ /,'').trim(),short=name.split(' ').at(-1)
  return '<button title="'+name.replaceAll('"','&quot;')+'" class="footballer '+(p===mvp?'star24':'')+'" onclick="ratingInfo('+i+','+t.stats.indexOf(p)+')"><span class="score24" style="background:'+(p.r>=8?'#82deff':p.r>=7?'#adf57c':p.r>=6?'#ffdb76':'#ff8984')+'">'+p.r.toFixed(1)+'</span><span class=shirtName>'+(p.n.includes('Ⓒ')?'Ⓒ ':'')+(sub?name:short)+'</span><span class=detail24>'+(sub?'↑'+p.sub+'′ ':p.min<90?'↓'+p.min+'′ ':'')+(p.g?'⚽'+p.g+' ':'')+(p.a?'A'+p.a:'')+'</span></button>'
 }
 return '<div class=board24><div class=row><b>출전 평점</b><small>'+lines.slice(0,3).reverse().map(l=>l.length).join('-')+'</small></div><div class=sides>'+teams.map((q,k)=>btn(q.n,'side('+k+')',k===i?'active':'')).join('')+'</div><small>★ 경기 MVP　'+mvp.n+'　'+mvp.r.toFixed(1)+'</small><div class="grass24"><div class=mark24></div>'+lines.map(a=>'<div class=formation24>'+a.map(p=>dot(p)).join('')+'</div>').join('')+'</div><div id=rateInfo>평점을 누르면 출전 시간, 교체 상대, 평점 근거가 표시됩니다.</div><small>교체 투입　/　↑ 투입 · ↓ 교체 아웃 · A 도움</small><div class="bench24">'+t.stats.filter(p=>p.sub).map(p=>dot(p,true)).join('')+'</div></div>'
}

function info(i,page=0){
 let t=T(i),x=i===s.id?lineup():xi(i),players=roster(i),h='<div class=row>'+logo(i,46)+'<h3>'+t.n+'</h3>'+btn('닫기','closePop()','dismiss')+'</div><nav>'+['선수단','실제 역사','커리어'].map((n,j)=>btn(n,'info('+i+','+j+')',page===j?'active':'')).join('')+'</nav>'
 if(!page)h+=finances(players)+'<p>예상 전력 '+power(i).toFixed(1)+' · '+(i===s.id?form():form(matchStyle(i)))+' · '+(players.some(p=>p.ref)?'실명 선수 포함':'가상 선수')+'</p>'+table('선수 위치 나이 OVR 연봉 몸값 체력 출장 골 평점',x.concat(players.filter(p=>!x.includes(p))).map(p=>tr([(x.includes(p)?'● ':p.y?'🌱 ':'')+p.n,p.p,p.a,p.r,money(wage(p)),money(value(p)),p.f,p.x,p.g,p.count?(p.total/p.count).toFixed(1):'–'],x.includes(p)?'me':'','clubPlayer('+i+','+players.indexOf(p)+')')))
 if(page===1&&!ready){modal('<p>기록을 불러오는 중입니다.</p>'+btn('닫기','closePop()','dismiss'));loadHistory.then(()=>{if(D.open)info(i,1)});return}if(page===1&&!past){modal('이 브라우저에서 기록 압축을 풀 수 없습니다.'+btn('닫기','closePop()','dismiss'));return}if(page===1){
 let list=i===s.id&&!s.own?[]:(past[t.n]||[]).slice().sort((a,b)=>b[0]-a[0]),best=list.slice().sort((a,b)=>a[1]-b[1]||a[2]-b[2])[0]
 if(!best)h+='<p>이 구단의 과거 순위 기록은 아직 수록되지 않았습니다.</p>'+btn('게임 속 구단 기록','info('+i+',2)')
 else h+='<section class=hero><small>수록 자료 기준 최고 성적</small><h2>'+yearName(best[0])+' · '+best[1]+'부 '+best[2]+'위</h2><small>상위 리그 우선, 동률은 최근 시즌. 1993/94~2025/26 중 확보한 시즌만 표시합니다. †는 경기 결과로 재계산한 순위로 징계·승점 삭감 및 동률 규정에 따라 공식 순위와 다를 수 있습니다.</small></section>'+list.map(([y,d,r,g,w])=>'<details><summary>'+yearName(y)+'　'+d+'부　'+r+'위'+(w?'†':'')+'　'+g+'경기'+(w?' · '+w.length+'승':'')+'</summary>'+(w?w.map(([date,v,a,b,l])=>'<div class=line>'+date+'　'+(l==='H'?'홈':'원정')+'　'+a+' : '+b+'　'+v+'</div>').join('')||'승리 없음':'<a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/'+yearName(y).replace('/','–')+'_'+(s.c===1?(d===3?'3._Liga':'Regionalliga'):(d===3?(y<2017?'Lega_Pro':'Serie_C'):'Serie_D'))+'">순위 자료만 수록 · 시즌 원문 ↗</a>')+'</details>').join('')
 if(i!==s.id||s.own)h+='<p class=refs>경기 결과는 Football-Data, 독일·이탈리아 하부 리그 순위는 영문 위키백과 시즌별 표 참고. 구단 문장은 각 구단에 권리가 있습니다.<br>'+(urls[t.n]?'<a target="_blank" rel="noopener" href="'+urls[t.n]+'">구단 역사 ↗</a> · ':'')+'<a target="_blank" href="https://www.football-data.co.uk/data.php">경기 자료 ↗</a> · <a target="_blank" href="https://namu.wiki/Search?q='+encodeURIComponent(t.n)+'">나무위키 검색 ↗</a></p>'
 }
 if(page===2){
 let all=[...(s.archive||[]).slice().reverse(),{year:s.year,l:s.l.map((_,d)=>rank(d)),games:s.games||[]}]
 h+='<p>게임 내 시즌별 리그 순위와 공식 경기</p>'+all.reverse().map(o=>{
 if(o.year!==s.year&&i>=s.l.flat().length)return ''
 let d=o.l.findIndex(a=>a.includes(i)),games=o.games.filter(g=>g[0]===t.n||g[1]===t.n)
 return '<details '+(o.year===s.year?'open':'')+'><summary>'+yearName(o.year)+(d<0?'':'　'+(d+1)+'부 '+(o.l[d].indexOf(i)+1)+'위')+' · '+games.length+'경기</summary>'+games.map(([a,b,x,y,c,pk])=>'<div class=line><small>'+c+'</small>'+a+' '+x+' : '+y+' '+b+(e.leg===2?' · 합산 승자 '+T(win).n:'')+(pk?' · PK '+pk+' 승':'')+'</div>').join('')+'</details>'
 }).join('')
 }
 modal(h);D.scrollTop=0
}
function yearName(y){return y+'/'+String(y+1).slice(-2)}

const shapes=[[1,4,4,2],[1,4,3,3],[1,5,4,1],[1,4,5,1]],attrs=['결정력','패스','수비','속도','선방'],roles=['골키퍼','수비수','미드필더','공격수']
function form(t=s.tac){return shapes[t].slice(1).join('-')}
const memo=new WeakMap();function skills(p){let prev=memo.get(p);if(prev?.r===p.r&&(p.ref||prev.key===(p.g+(p.assists||0)+(p.cs||0)+p.a)))return prev.a;if(p.ref){let a=ability(p);memo.set(p,{r:p.r,a,key:p.g+(p.assists||0)+(p.cs||0)+p.a});return a}
 let seed=Array.from(p.n+p.p).reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,71)
 let a=[[-38,-8,-15,-13,0],[-17,-4,1,-3,-38],[-6,2,-6,0,-40],[2,-5,-21,0,-40]][positions.indexOf(p.p)].map((v,j)=>Math.min(99,Math.max(1,p.r+v+((seed>>>(j*5))%15)-7)));a.push(Math.max(1,Math.min(99,p.r+seed%17-8)))
 let delta=p.a<=21?2:p.a>=31?-3:0
 a[3]=Math.max(1,Math.min(99,a[3]+delta));let role=({GK:4,DF:2,MF:1,FW:0})[p.p]
 a[role]=Math.min(99,a[role]+Math.min(3,Math.floor((p.g+(p.assists||0)+(p.cs||0))/5)));memo.set(p,{r:p.r,a,key:p.g+(p.assists||0)+(p.cs||0)+p.a});return a
}
function merit(p,t=0){
 let [f,a,d,v,g]=skills(p)
 let role={GK:g*.85+a*.15,DF:d*.7+v*.2+a*.1,MF:a*.55+d*.25+f*.2,FW:f*.7+v*.2+a*.1}[p.p]
 let bonus=[role,.55*f+.45*a,d,v][t]
 return (p.p==='GK'?role:.68*role+.32*bonus)+.15*(p.f-85)+.06*(p.m-75)+(p.pin?100:0)
}
function matchStyle(id){
 if(id===s.id)return s.tac
 const roll=(id*17+s.w*7+s.year)%10
 return roll<4?0:roll<6?1:roll<8?2:3
}
// Chance creation depends on unit quality, game state, fatigue and tactical matchups.
function channel(id,ls){
 let att=0,def=0,aw=0,dw=0
 for(let p of ls){
  let [f,a,d,v,g,phy]=skills(p),j=positions.indexOf(p.p),u=[.08,.32,1,1.55][j],w=[2,1.12,.53,.14][j]
  let form=(p.m-75)*.044-(100-p.f)*.102+(id===s.id&&p.life?.issue===2?-4:0)
  att+=u*(.4*p.r+.6*[a+7,a*.55+v*.45+4,a*.66+v*.34,f*.7+v*.30][j]+form)
  def+=w*(.4*p.r+.6*[g,.78*d+.22*phy,d*.52+a*.48+3,d*.24+v*.76+5][j]+form)
  aw+=u;dw+=w
 }
 return [att/aw,def/dw]
}
function chances(a,b,fields){
 const [u,v]=channel(a,fields[0]),[w,z]=channel(b,fields[1])
 const m=[[1,1.08,.87,.98],[1.095,1.16,1.02,.97],[.82,.95,.76,.83],[.93,1.20,.78,.92]]
 const calc=(base,i,j,x,y)=>base*m[matchStyle(i)][matchStyle(j)]*Math.exp(1.1*Math.tanh((x-y)*.043))*bossFactor(i,true)*bossFactor(j,false)
 return [calc(1.46,a,b,u,z),calc(1.19,b,a,w,v)]
}
function forecast(){
 if(!s.match||s.end||s.fired)return ''
 let t=matchStyle(s.match.find(i=>i!==s.id))
 return '<div class=prediction><small>상대 예상 · '+styles[t]+' '+form(t)+'</small>'+['중원과 수비의 간격을 유지합니다.','공격 숫자를 늘립니다. 공을 빼앗기면 측면 뒷공간에 주의하세요.','수비 간격을 좁힙니다. 공격수에게 공이 덜 갈 수 있습니다.','상대가 전진하면 빈 공간으로 빠르게 침투합니다.'][s.tac]+'</div>'
}
function matchLine(p,start=0){
 return {p,start,end:90,g:0,a:0,saves:0,shots:0,on:0,key:0,ga:0,xg:0,blocks:0,link:null}
}
function simulate26(ids,fields,stats,own,logs){
 const go=[0,0],expected=[0,0],actions=[],lines=stats.map(a=>new Map(a.map(v=>[v.p,v])))
 const subs=ids.map((id,j)=>id===s.id?bench():roster(id).filter(p=>!p.y&&!fields[j].includes(p)))
 let captain=own?skipper(fields[ids.indexOf(s.id)]):null,captains=new Set(own?[captain]:[])
 const choose=(list,weight)=>{
  let weights=list.map(weight),r=Math.random()*weights.reduce((a,b)=>a+b,0)
  for(let i=0;i<list.length;i++)if((r-=weights[i])<=0)return list[i]
  return list.at(-1)
 }
 let last=0
 for(const end of [54+rand(5),66+rand(5),77+rand(6),90]){
  let rates=chances(...ids,fields)
  for(let min=last+1;min<=end;min++){
   let diff=go[0]-go[1],late=min>65?Math.sign(diff)*.10:0
   let r0=rates[0]*(1-late),r1=rates[1]*(1+late),roll=Math.random()*90*.113
   if(roll>=r0+r1)continue
   let j=roll<r0?0:1,other=1-j,on=fields[j],rivals=fields[other]
   let shooter=choose(on.filter(p=>p.p!=='GK'),p=>({DF:1,MF:3,FW:6}[p.p])*(skills(p)[0]+8))
   let assist=rand(5)?choose(on.filter(p=>p!==shooter&&p.p!=='GK'),p=>skills(p)[1]*(p.p==='MF'?2:1)):null
   let mark=pick(rivals.filter(p=>p.p==='DF')),keeper=rivals.find(p=>p.p==='GK')
   let hit=lines[j].get(shooter),gk=lines[other].get(keeper),cover=lines[other].get(mark)
   let route=rand(10),base=route<4?.042:route<8?.112:.255
   let gap=(skills(shooter)[0]-skills(keeper)[4])*.006+(skills(shooter)[3]-skills(mark)[2])*.004
   let xg=+Math.min(.6,base*Math.exp(Math.max(-.32,Math.min(.32,gap)))).toFixed(3)
   let f=Math.random(),goal=f<xg,inside=f<xg+.225,blocked=!inside&&rand(3)===0
   hit.shots++;hit.xg+=xg;expected[j]+=xg
   if(assist)lines[j].get(assist).key++
   if(inside)hit.on++
   if(blocked)cover.blocks++
   if(goal){
    go[j]++;hit.g++
    if(assist)lines[j].get(assist).a++
    for(let p of rivals)lines[other].get(p).ga++
   }else if(inside)gk.saves++
   if(own){
    const index=(side,p)=>stats[side].indexOf(lines[side].get(p))
    const kind=goal?3:inside?2:blocked?1:0
    actions.push([min,j,kind,index(j,shooter),assist?index(j,assist):-1,index(other,mark),index(other,keeper),xg,route])
    if(goal){
     let lane=route<4?'박스 밖에서 중거리 슛':route<8?'박스 안에서 방향을 바꾼 슛':'골문 앞에서 가까운 거리의 슛'
     let origin=assist?assist.n+(route<4?'의 짧은 패스':route<8?'의 침투 패스':'의 컷백'):'직접 돌파'
     logs.push([min,T(ids[j]).n+' · ⚽ '+shooter.n+(assist?' ('+assist.n+')':''),ids[j]===s.id,false,origin+' 이후 '+shooter.n+' 선수가 '+mark.n+'의 견제를 벗어나 '+lane+'으로 '+keeper.n+'의 골문을 열었습니다. 장면 xG '+xg.toFixed(2)])
    }
   }
  }
  if(end<90)for(let j=0;j<2;j++){
   let diff=go[j]-go[1-j],t=diff<0?1:diff>0?2:0,desired=diff<0?'FW':diff>0?'DF':'MF',best=null,top=-Infinity
   for(let q of subs[j])for(let p of fields[j]){
    let row=lines[j].get(p)
    if(q.p!==p.p||p.p==='GK'||row.start)continue
    let score=(p.p===desired?12:0)+(q.f-p.f)*.34+merit(q,t)-merit(p,t)+(p.pin?100:0)-(q.pin?100:0)-row.g*5-row.a*3+rand(5)
    if(score>top){top=score;best=[p,q]}
   }
   if(!best)continue
   const [out,p]=best,prev=lines[j].get(out),next=matchLine(p,end)
   fields[j][fields[j].indexOf(out)]=p;subs[j].splice(subs[j].indexOf(p),1)
   prev.end=end;prev.link=stats[j].length;next.link=stats[j].indexOf(prev);stats[j].push(next);lines[j].set(p,next)
   if(own)logs.push([end,T(ids[j]).n+' · '+out.n+' → '+p.n+' · '+(diff<0?'동점 추격':diff>0?'리드 유지':'체력 보강'),ids[j]===s.id,true])
   if(ids[j]===s.id&&(out===captain||p.captain)){
    captain=skipper(fields[j]);captains.add(captain);logs.push([end,'Ⓒ '+captain.n+' 주장 완장 인계',true,true])
   }
  }
  last=end
 }
 return {go,expected,actions,captains,lines}
}
function grade26(v,min){
 const p=v.p,def=p.p==='DF'||p.p==='GK',keeper=p.p==='GK'
 let factors=[['골',v.g*1.05],['도움',v.a*.57],['기회 창출',Math.min(.4,(v.key-v.a)*.10)],['선방',Math.min(2.4,v.saves*.22)],['슈팅 차단',v.blocks*.17],['무실점',def&&!v.ga&&min>=60?.46:0],['출전 중 실점',-v.ga*(keeper?.38:def?.28:.065)],['놓친 기회',-Math.max(0,v.xg-v.g)*.72],['체력',Math.min(0,p.f-80)*.007*min/90]]
 let r=+Math.max(3,Math.min(10,6.45+factors.reduce((a,x)=>a+x[1],0))).toFixed(1)
 let why='기본 6.45'+factors.filter(x=>Math.abs(x[1])>=.005).map(([k,n])=>' · '+k+' '+(n>0?'+':'')+n.toFixed(2)).join('')
 return {r,why}
}

function tactics(){
 return '<nav class=choices>'+styles.map((t,j)=>btn(t+'<br>'+form(j),'s.swaps={};s.tac='+j+';render()',s.tac===j?'active':'')).join('')+'</nav>'
}
function bench(){
 let starters=lineup(),spare=s.p.filter(p=>!p.life?.hurt&&!starters.includes(p)&&!p.y).sort((a,b)=>merit(b,s.tac)-merit(a,s.tac)),first=positions.map(x=>spare.find(p=>p.p===x)).filter(Boolean)
 return [...new Set([...first,...spare])].slice(0,7)
}
function squad(){
 let l=lineup(),b=bench()
 let chip=p=>btn('<span class=ovr>'+p.r+'</span><span class=pos>#'+p.life.num+' '+p.p+' · '+p.a+'세</span><b>'+(p.captain?'Ⓒ ':l.includes(p)&&skipper(l)===p?'대행 ':'')+p.n+'</b><span>평점 '+avg(p)+'</span><span>'+(p.p==='GK'?'선방 '+(p.saves||0)+' · CS '+(p.cs||0):'골 '+(p.g||0)+' · 도움 '+(p.assists||0))+'</span><span class=bar title="체력 '+p.f+'"><span style="width:'+p.f+'%;background:'+(p.f<68?'#ff8188':'#b6ed69')+'"></span></span>','profile('+s.p.indexOf(p)+')','chip '+p.p)
 let group=(title,a)=>'<h3>'+title+' · '+a.length+'</h3>'+table('선수 위치 나이 OVR 연봉 몸값 유형 체력 사기 출전 골 도움 선방 클린시트 평점 계약',a.map(p=>tr([(p.captain?'Ⓒ ':'')+(p.y?'🌱 ':'')+(p.pin?'★ ':'')+'#'+p.life.num+' '+p.n,p.p,p.a,p.r,money(wage(p)),money(value(p)),kinds[kind(p)][0],p.f,p.m,p.x,p.g,p.assists||0,p.p==='GK'?p.saves||0:'–',p.p==='GK'?p.cs||0:'–',p.count?(p.total/p.count).toFixed(1):'–',p.k+'년'],'','profile('+s.p.indexOf(p)+')')))
 return relationsPanel()+captainPanel(l)+trainingPanel()+'<section><div class=row><h2>'+plans[s.plan]+' · '+form()+'</h2>'+(!s.end?btn('감독 회의','coach()'):'')+'</div>'+tactics()+forecast()+'<div class=field>'+positions.slice().reverse().map(x=>'<div>'+l.filter(p=>p.p===x).map(chip).join('')+'</div>').join('')+'</div><h3>교체 명단 · '+b.length+'명</h3><div class=bench>'+b.map(chip).join('')+'</div><small>선수 이름을 눌러 특징 확인 · 후반 경기 상황과 체력에 따라 자동 교체합니다.</small></section><section>'+finances(s.p)+'<small>연봉은 리그 경기마다 분할 지급 · k는 천 유로</small>'+group('선발',l)+group('교체',b)+group('대기 및 유소년',s.p.filter(p=>!l.includes(p)&&!b.includes(p)))+'</section>'
}
function card(p){
 let a=skills(p),best=a.indexOf(Math.max(...a)),trait=['골 결정력이 좋은','패스가 정교한','수비력이 강한','발이 빠른','선방이 뛰어난','피지컬이 뛰어난'][best]
 return '<h2>'+p.n+'</h2><b>'+trait+' '+roles[positions.indexOf(p.p)]+'</b><p>'+p.a+'세 · 종합 '+p.r+' / 잠재 '+p.pot+' · '+(p.pot-p.r>=15?'성장 여력 큼':p.a>30?'베테랑':'1군 경쟁 중')+'</p>'+growthText(p)+radar(p)+evidence(p)+playerTimeline(p)+'<p>게임 기록 · 체력 '+p.f+' · 사기 '+p.m+' · 계약 '+p.k+'년<br>'+p.x+'경기 '+p.g+'골 '+(p.assists||0)+'도움'+(p.p==='GK'?' · 선방 '+(p.saves||0)+' · 클린시트 '+(p.cs||0):'')+' · 평점 '+(p.count?(p.total/p.count).toFixed(2):'–')+'</p>'
}
function profile0(i){let p=s.p[i];modal(resultClose.replace('경기 결과','선수 정보')+careBox(p,i)+card(p)+(p.y?'':p.captain?'<p><b>Ⓒ 구단 주장</b></p>':btn('주장으로 지정','appoint('+i+')'))+btn(p.y?'1군 승격 및 선발 요청':p.pin?'감독에게 위임':'우선 선발 요청','pin('+i+')','go')+btn('닫기','closePop()','dismiss'))}
function scout0(){
 let peers=shuffle(s.l[div()].filter(i=>i!==s.id))
 let list=peers.slice(0,3).map((id,j)=>{
 let pool=roster(id).filter(p=>roster(id).filter(x=>x.p===p.p).length>[1,5,5,3][positions.indexOf(p.p)])
 let p=pool.sort((a,b)=>a.r-b.r)[Math.floor(pool.length*[.24,.55,.88][j])]
 return {...p,from:id,index:roster(id).indexOf(p)}
 })
 let e=s.events[0]
 if(e.type===1){if(e.n<0)e.type=3;else e.club=peers[3]}
 if(e.type===4)e.prospect=player(83-div()*10,24)
 return list
}
function origin(id){return logo(id,23)+' '+T(id).n}
function transferLog(p,a,b,fee){
 logMove(p,T(a).n,T(b).n,fee,'완전 이적');s.trades??=[];s.trades.unshift({p:{...p},a,b,fee,y:s.year});s.trades.length=Math.min(50,s.trades.length)
}
function market0(){return '<section><h2>스카우트 추천</h2><small>'+policies[office().policy]+' · 보유 자금 '+money(s.b)+' 기준 · 이름을 눌러 특징과 소속 구단을 확인하세요.</small>'+s.market.map((p,i)=>'<div class="line row">'+btn(p.n+' · '+p.p+' '+p.r+'<small>'+origin(p.from)+' → '+s.n+'</small>','bid('+i+')','plain')+btn('영입 검토 '+money(price(p)),'bid('+i+')')+'</div>').join('')+'</section><section><h3>이적 기록</h3>'+(s.trades||[]).map((t,i)=>'<div class=line>'+btn(t.p.n+' · '+money(t.fee),'deal('+i+')','plain')+'<small>'+yearName(t.y)+' · '+T(t.a).n+' → '+T(t.b).n+'</small></div>').join('')+'</section>'}
function deal(i){let t=s.trades[i];modal('<small>이적 당시 · '+origin(t.a)+' → '+origin(t.b)+'</small>'+card(t.p)+btn('닫기','closePop()','dismiss'))}
function proposal(){
 let e=s.events[0],p=e.prospect||s.p[e.n]
 if(![0,1,4].includes(e.type)||!p)return ''
 return '<div class=line>'+(e.type===1?'제안 구단　'+origin(e.club):e.type===4?'유소년 공개 테스트':'재계약 검토')+btn(p.n+' · 특징 보기 ›','playerReview()')+coachNote(p,e.type===4)+'</div>'
}
function playerReview(){let e=s.events[0];modal(card(e.prospect||s.p[e.n])+btn('결재로 돌아가기','eventPop()','go'))}

const signed=x=>x>0?'+'+x:String(x)
function impact(r){return '<p>'+r.effect+'<br><small>신뢰도 '+signed(r.trust)+' · 잔액 '+(r.cash>0?'+':'')+money(r.cash)+' · 기대 골(우리 · 상대) '+r.xg+(r.brand!=null?'<br>명성·인지도 '+signed(r.brand)+' · 성적 연동 수익 '+money(r.gate):'')+'</small></p>'}
const resultClose='<div class="resultTop"><button type="button" class="dismiss resultClose" aria-label="경기 결과 닫기" onclick="closePop()">×</button></div>'
function recap(r){return resultClose+'<small>'+r.title+'</small><h3>'+r.line+'</h3>'+impact(r)+review26(r)+grades(r)+afterCare(r)+'<h3>득점과 교체</h3>'+feed(r.logs)+(r.actions?'<details><summary>전체 슈팅 · '+r.actions.length+'회</summary>'+feed(events26(r).filter(e=>e[5]||!e[3]))+'</details>':'')+report(r)+btn('확인','closePop()','go')}
function recent(){return s.reports.slice(0,8).map((r,i)=>'<div class=line><small>'+r.title+'</small>'+btn(r.line+' ›','showReport('+i+')','plain')+impact(r)+'</div>').join('')}

function showReport(j){modal(recap(s.reports[j]))}
const kinds=[['유망주형',25,'22세까지 빠르게 성장'],['대기만성형',31,'25세부터 성장 가속'],['꾸준한 성장형',29,'출전 시간에 비례해 고르게 성장'],['훈련형',28,'훈련 경험치 2.3배'],['실전형',27,'실전 경험치 1.95배']]
function kind(p){return p.kind??(p.kind=Array.from(p.n+p.p).reduce((v,c)=>v*3%997+c.charCodeAt(0),1)%5)}
function peak(p){return kinds[kind(p)][1]+(p.p==='GK'?3:0)}
function wage(p){return p.pay??(p.pay=Math.max(4,Math.round((p.y?6:22)*Math.exp((p.r-50)*.103))))}
function value(p){return Math.max(8,Math.round(128*Math.exp(.151*(p.r-50))*(1+Math.max(0,p.pot-p.r)*.028)*Math.pow(.79,Math.max(0,p.a-peak(p)+1))))}
function payroll(ps){return ps.reduce((n,p)=>n+wage(p),0)}
function finances(ps){return '<div class="row finance"><div><small>연봉 총액</small>'+money(payroll(ps))+'</div><div><small>몸값 합계</small>'+money(ps.reduce((v,p)=>v+value(p),0))+'</div><div><small>평균 OVR</small>'+(ps.reduce((v,p)=>v+p.r,0)/ps.length).toFixed(1)+'</div></div>'}
function growthRoom(p){
 if(p.a>=peak(p))return
 let runway=peak(p)-p.a
 let room=Math.min(kind(p)===1?14:12,Math.ceil(runway*(kind(p)===1?2.2:1.6)))
 p.pot=Math.min(99,Math.max(p.r,p.pot||0,p.r+room))
}
function grow(p,minutes,training,level=1,mine=false){
 if(!p.growth23){growthRoom(p);p.growth23=true}
 wage(p);let k=kind(p),factor=[p.a<=22?1.85:1.08,p.a<25?.86:1.8,1.36,1.12,1.1][k]
 p.startOVR??=p.r;p.minutes=(p.minutes||0)+minutes
 if(p.a>=peak(p)||p.r>=p.pot)return
 let xp=(1.6+(minutes?1.2+minutes/14:0)*(k===4?1.95:1)+training*(k===3?2.3:1.18))*factor*(1+.17*(level-1))
 p.xp=(p.xp||0)+xp*(mine?(1+office().lab*.08)*(office().boss===3&&p.a<=23?1.25:1):1)
 while(p.xp>=100&&p.r<p.pot){p.r++;p.xp-=100}
 if(p.r>=p.pot)p.xp=0
}
function birthday(p){
 p.a++;p.minutes=0;p.startOVR=p.r
 if(p.a>peak(p)){
  let late=p.a-(p.p==='GK'?35:33)
  let drop=Math.min(5,Math.max(Math.ceil((p.a-peak(p))/2),late>=0?2+Math.floor(late/2):1))
  p.r=Math.max(16,p.r-drop);p.pot=p.r;p.xp=0
 }
}
function radar(p){
 let a=skills(p),labels=p.p==='GK'?['반응','패스','수비','속도','선방','피지컬']:['결정력','패스','수비','속도','드리블','피지컬'],v=[p.p==='GK'?Math.round(.8*a[4]+.2*a[5]):a[0],a[1],a[2],a[3],p.p==='GK'?a[4]:Math.round(.55*a[1]+.45*a[3]),a[5]]
 let point=(i,r)=>[165+r*Math.sin(i*Math.PI/3),119-r*Math.cos(i*Math.PI/3)],poly=(f,color)=>'<polygon fill="'+color+'" stroke="'+(color==='none'?'#43536a':'#bdff62')+'" points="'+range(6).map(i=>point(i,f(i)).join(',')).join(' ')+'"/>'
 return '<svg class=radar viewBox="0 0 330 242" role="img" aria-label="선수 능력치 레이더 차트">'+[20,40,60,80].map(r=>poly(()=>r,'none')).join('')+labels.map((n,i)=>{let [x,y]=point(i,80),[l,m]=point(i,107);return '<path d="M165 119L'+x+' '+y+'" stroke="#46556b"/><text x="'+l+'" y="'+(m+5)+'" fill="#dde8fc" font-size="13" text-anchor="middle">'+n+' '+v[i]+'</text>'}).join('')+poly(i=>v[i]*.8,'#bafd6150')+'</svg>'
}
function growthText(p){
 let delta=p.r-(p.startOVR??p.r)
 return '<div class=finance><b>'+kinds[kind(p)][0]+' · 전성기 '+peak(p)+'세</b><small>'+kinds[kind(p)][2]+' · 시즌 '+(p.minutes||0)+'분 · OVR '+signed(delta)+'</small><small>'+(p.a>=peak(p)?'전성기 이후 매 시즌 하락':p.r>=p.pot?'잠재력 도달':'다음 OVR까지 '+Math.ceil(100-(p.xp||0))+' XP')+'</small><div>연봉 '+money(wage(p))+'　몸값 '+money(value(p))+'</div></div>'
}
function coachNote(p,incoming){
 let peers=s.p.filter(x=>x!==p&&!x.y&&x.p===p.p),j=positions.indexOf(p.p),t=[0,2,3,1][j],pref=[0,1,2,3].sort((a,b)=>merit(p,b)-merit(p,a))[0]
 if(merit(p,pref)>merit(p,t)+3)t=pref
 let seat=shapes[t][j],ranked=peers.sort((a,b)=>merit(b,t)-merit(a,t)),r=ranked.filter(a=>merit(a,t)>merit(p,t)).length,alt=ranked[seat-1],cover=ranked[seat],text
 if(incoming)text=styles[t]+' '+form(t)+'에서 '+p.p+' '+(r<seat?'선발로 쓰겠습니다. '+(alt?alt.n+'에게 휴식을 줄 수 있어요.':'부족한 자리를 채울 수 있어요.'):'교체 '+(r-seat+1)+'순위입니다. '+(p.pot-p.r>8?'컵 경기에서 경험을 쌓게 하죠.':'후반에 체력이 떨어질 때 투입하죠.'))
 else{text=(r<seat?'이 선수가 떠나면 '+(alt?alt.n+'을 선발로 올려야 합니다.':'선발 자리가 빕니다.'):'주전은 유지되지만 '+p.p+' 교체 폭이 줄어듭니다.')+' '+(cover?styles[t]+' '+form(t)+'를 유지할 수 있습니다.':p.p==='GK'?'골키퍼 보강이 필요합니다.':form(t)+'보다 '+form([0,1,1,2][j])+'로 전환하는 게 안전합니다.')}
 return '<div class=advice><b>감독 의견</b><br>'+text+'<small>연봉 부담 '+(incoming?'증가 ':'감소 ')+money(wage(p))+' / 년</small></div>'
}
function trainingPanel(){return '<section><h3>훈련 계획</h3><nav>'+['회복','일반','집중'].map((v,i)=>btn(v,'s.train='+i+';render()',s.train===i?'active':'')).join('')+'</nav><small>경기마다 자동 훈련 · '+['체력 +6, 성장 최소','훈련 경험치 +2','훈련 경험치 +5, 체력 −5'][s.train]+' · OVR은 100 XP마다 1씩 오릅니다. 출전 시간과 성장 유형에 따라 추가 경험치를 얻습니다.</small></section>'}
function game(a,b,own){
 let ids=[a,b],fields=ids.map(i=>i===s.id?lineup():xi(i)),stats=fields.map(a=>a.map(p=>matchLine(p))),logs=[]
 const {go,expected,actions,captains,lines}=simulate26(ids,fields,stats,own,logs)
 function current(j,p){return lines[j].get(p)}
 let notes=[],teams=ids.map((id,j)=>{
 let mine=id===s.id,res=Math.sign(go[j]-go[1-j]),all=roster(id),data=[]
 for(let p of all){
  let v=current(j,p),min=v?v.end-v.start:0
  if(v){
   let def=['DF','GK'].includes(p.p),{r,why}=grade26(v,min);if(p.p==='GK'){p.saves=(p.saves||0)+v.saves;if(!v.ga)p.cs=(p.cs||0)+1}
   p.x++;p.g+=v.g;p.assists=(p.assists||0)+v.a;p.total=(p.total||0)+r;p.count=(p.count||0)+1
   let k=s.cups[s.cal[s.w].i],bucket=!k?'leagueStat':k.eu?'eStat':null
   if(bucket){let z=p[bucket]??={g:0,a:0,n:0,score:0,cs:0};z.n++;z.g+=v.g;z.a+=v.a;z.score+=r;if(def&&!v.ga&&min>=60)z.cs++}

   if(own)data.push({why,link:v.link,shots:v.shots,on:v.on,saves:v.saves,ga:v.ga,n:(captains.has(p)?'Ⓒ ':'')+p.n,p:p.p,g:v.g,a:v.a,r,min,sub:v.start,order:stats[j].indexOf(v)})
  }
  let train=mine?s.train:1
  if(!mine||!p.life?.hurt)grow(p,min,[0,2,5][train],mine?s.academy:1,mine)
  if(!mine||!p.life?.hurt)p.f=cap(p.f+Math.round(24-(28+(mine&&s.tac===1?5:0))*min/90)+[6,0,-5][train])
  p.m=cap(p.m+(min?res*4+1:p.y||mine&&p.life?.hurt?0:-1))
  if(mine)playerLife(p,v,min,res,notes)
 }
 return {n:T(id).n,stats:data.sort((a,b)=>a.order-b.order)}
 })
 return {x:go[0],y:go[1],rates:expected,logs,teams,notes,actions}
}
let auto=false
const renewalFee=p=>p?.life?.loyal<40?80:50
const due=p=>p.k<=1||p.leave
function contracts(){let row=(p,i)=>p.loan!=null?'':'<label class="line row"><span>'+p.n+'<small> '+p.p+' · '+p.a+'세 · '+p.r+(p.a>=37?' · 은퇴 예정':due(p)?' · '+money(renewalFee(p)):'')+'</small></span><input type=checkbox data-i='+i+' onchange="costNow()" style="width:22px;height:22px" '+(p.a>=37?'disabled':p.leave?'':'checked')+'></label>',part=f=>s.p.map((p,i)=>f(p)?row(p,i):'').join('')
 modal('<h2>시즌 종료 계약 정리</h2><p>체크하면 연장 또는 유지, 해제하면 계약이 끝납니다. 만료 선수 연장은 1명당 €50k(충성도 40 미만 €80k), 파기는 무료입니다.</p>'+btn('전체 체크','checkAll(true)')+btn('전체 해제','checkAll(false)')+'<h3>계약 만료 예정</h3>'+(part(due)||'<p>없음</p>')+'<h3>계약 기간이 남은 선수</h3>'+part(p=>!due(p))+'<p id=cost></p>'+btn('확정하고 다음 시즌','settle()','go')+btn('돌아가기','closePop()','dismiss'));costNow()}
const boxes=()=>[...D.querySelectorAll('input[data-i]:not(:disabled)')],fee=()=>boxes().filter(b=>b.checked&&due(s.p[b.dataset.i])).reduce((a,b)=>a+renewalFee(s.p[b.dataset.i]),0)
function costNow(){$('cost').textContent='연장 비용 '+money(fee())+' · 잔액 '+money(s.b)}
function checkAll(v){boxes().forEach(b=>b.checked=v);costNow()}
function settle(){let c=fee();if(c>s.b)return alert('자금이 부족합니다. 연장 인원을 줄여 주세요.');s.b-=c
 boxes().forEach(b=>{let p=s.p[b.dataset.i];if(!b.checked)p.k=0;else if(due(p)){p.k=4;p.leave=false;delete p.pay}});closePop();next()}
window.alert=m=>{let d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;left:5%;right:5%;bottom:24px;padding:14px;border-radius:12px;background:#b6ed69;color:#10181c;font-weight:700;text-align:center;z-index:99';(D.open?D:document.body).appendChild(d);setTimeout(()=>d.remove(),3000)}
const stake=()=>[3000,1500,800,500][div()]
function askInvest(){if(s.inv||s.r>=10||s.end)return alert(s.inv?'이번 시즌에는 이미 투자했습니다.':'구단주 투자는 시즌 10라운드 전에만 가능합니다.');modal('<h2>구단주 투자</h2><p>'+money(stake())+'를 구단에 투입합니다. 대신 이번 시즌 목표가 <b>'+goal()+'위에서 '+Math.max(1,goal()-6)+'위 이내</b>로 올라갑니다. 실패하면 신뢰도가 24 떨어집니다. 시즌당 한 번, 시즌 초반(10라운드 전)에만 가능합니다.</p>'+btn('투자하기','invest()','go')+btn('취소','closePop()','dismiss'))}
function invest(){if(s.inv||s.r>=10||s.end)return;s.inv=1;s.b+=stake();s.market=recommend();closePop();render()}
function recommend(){s.mb=s.b;let d=div(),teams=shuffle([d-1,d,d+1].flatMap(i=>s.l[i]||[]).filter(i=>i!==s.id)).slice(0,14)
 let pool=teams.flatMap(id=>{let r=roster(id);return r.map((p,index)=>({...p,from:id,index})).filter(p=>!p.outID&&r.filter(x=>!x.outID&&x.p===p.p).length>[1,5,5,3][positions.indexOf(p.p)])}),out=[]
 if(office()?.policy){let chosen=pool.filter(policyFit);if(chosen.length)pool=chosen}
 for(let f of [.3,.6,.95]){let c=pool.filter(p=>price(p)<=s.b*f&&!out.some(o=>o.from===p.from&&o.n===p.n)).sort((a,b)=>b.r-a.r||a.a-b.a).slice(0,5);if(c.length)out.push(pick(c))}
 return out.length?out:pool.sort((a,b)=>price(a)-price(b)).slice(0,3)}
function scout(){scout0();return recommend()}
function askSeason(){if(!delegationStatus().ok)return alert('위임 조건이 충족되지 않았습니다.');modal('<h2>감독에게 시즌 전체 위임</h2><p>조건 미달 시 위임은 자동 종료됩니다. 남은 시즌의 모든 결정을 감독이 내립니다. 경기 불이익은 없습니다.</p><p><b>위임 중에는 영입과 임대를 할 수 없습니다.</b> 이적 제안은 거절하고, 행사·스카우트·임대 안건은 보류합니다. 계약은 잔액이 €100k 이상이면 연장합니다. 해임되면 즉시 멈춥니다.</p>'+btn('시즌 위임 시작','delegate(Infinity)','go')+btn('취소','closePop()','dismiss'))}
function askSkip(){if(!delegationStatus().ok)return alert('위임 조건이 충족되지 않았습니다.');
 modal('<h2>감독에게 6경기 위임</h2><p>조건 미달 시 위임은 자동 종료됩니다. 감독이 체력에 따라 선발을 돌리고, 기존 훈련 계획을 유지합니다. 이적 제안은 거절하며 계약은 잔액이 €100k 이상이면 연장합니다. 그 외 안건은 비용 없는 선택을 우선합니다.</p><p>위임 경기에는 불이익이 없습니다. 시즌 종료나 해임 시 즉시 멈춥니다.</p>'+btn('위임 시작','delegate()','go')+btn('취소','closePop()','dismiss'))
}
function delegate(n=6){if(!delegationStatus().ok)return alert('위임 조건이 충족되지 않았습니다.');
 let history=[],old=s.b;auto=true
 try{for(let i=0;i<n&&delegationStatus().ok;i++){
 let e=s.events[0],action='결재 완료'
 if(e){let yes=e.type===0?s.b>=100:e.type===5;action=['계약 '+(yes?'연장':'만료 예정'),'이적 거절','훈련 유지','휴식','테스트 보류','보수적 목표'][e.type]||'안건 보류';decide(e.type,yes)}
 s.swaps={};s.plan=xi(s.id).filter(p=>p.f<68).length>=2?2:0;s.tac=power(s.match.find(i=>i!==s.id))>power(s.id)+3?2:0
 let r=progressMatch();history.push([r,action])
 }}finally{auto=false;render()}
 modal(resultClose+'<h2>위임 결과 · '+history.length+'경기</h2><p>'+[[1,'승'],[0,'무'],[-1,'패']].map(([v,t])=>history.filter(h=>h[0].res===v).length+t).join(' ')+'</p><small>잔액 변화 '+money(s.b-old)+'</small>'+history.map(([r,a],i)=>'<div class=line><small>'+r.title+' · '+a+'</small>'+btn(r.line+' ›','showReport('+(history.length-1-i)+')','plain')+impact(r)+'</div>').join('')+(s.fired?'해임으로 종료':s.end?'시즌 종료':!delegationStatus().ok?'위임 조건 미달 · 직접 운영으로 전환':'')+btn('확인','closePop()','dismiss'))
}
function progressMatch0(){let r=resolveRound(s.cal[s.w]);s.fired=s.b<0||s.t<=0;if(!s.fired){advance();if(!s.end)agenda();else if(s.b<0||s.t<=0)s.fired=true}return r}
function clubPlayer(i,j){if(i===s.id)return profile(j);modal(card(roster(i)[j])+btn('선수단으로','info('+i+')','dismiss'))}


const ucl='UEFA Champions League',uel='UEFA Europa League'
countries.push('스페인','프랑스','벨기에','미국·캐나다','사우디아라비아')
titles.push(['LaLiga','LaLiga 2','Primera Federación','Segunda Federación'],['Ligue 1','Ligue 2','National','National 2'],['Pro League','Challenger Pro League','National Division 1','Division 2'],['MLS'],['Saudi Pro League','First Division','Second Division','Third Division'])
zones[8][1]=zones[8][1].replace('|Bocholt|','|Bocholt VV|')
data.push(...expansions)
honors.push(['LaLiga','Copa del Rey','Supercopa de España'],['Ligue 1','Coupe de France','Trophée des Champions'],['Pro League','Belgian Cup','Belgian Super Cup'],['MLS Supporters’ Shield','MLS Cup'],['Saudi Pro League','King’s Cup','Saudi Super Cup'])
for(let i=0;i<6;i++)honors[i].push(ucl,uel)
const regions=[[],[0,0,0,13],[0,0,14,15],[0,0,2,3],[0,0,0,5],[0,0,7,8],[],[0,0,10,11]]
const promotion=[[3,3,4],[2,2,1],[3,2,1],[3,2,2],[2,2,2],[2,2,2],[],[3,2,2]]
function setupChoices(){
 let c=+$('country').value
 $('sdiv').innerHTML=titles[c].map((n,i)=>'<option value="'+i+'">'+(i+1)+'부 · '+n+'</option>').reverse().join('')
 $('regions').innerHTML=regions[c].map((z,d)=>z?'<label>'+(d+1)+'부 지역 조</label><select id="zone'+d+'" onchange="teamList()">'+zones[z].map((v,i)=>'<option value="'+i+'" '+(v===data[c][d]?'selected':'')+'>'+String.fromCharCode(65+i)+' · '+v.split('|').slice(0,2).join(' / ')+' 외</option>').join('')+'</select>':'').join('')
 teamList()
}
function chosenGroups(c){return data[c].map((v,d)=>regions[c][d]?zones[regions[c][d]][+$('zone'+d).value]:v)}
function teamList(){
 let c=+$('country').value,d=startDiv(),arr=chosenGroups(c)[d].split('|'),custom=$('mode').value==='create'
 $('club').disabled=!custom;$('pickbox').hidden=custom
 $('pick').innerHTML=arr.map(n=>'<option value="'+n+'">'+n+(REAL[n]?' · 실명 '+REAL[n].length:' · 가상')+'</option>').join('')
 gallery(c);$('preview').innerHTML='<small>'+arr.length+'개 구단 · '+(custom?arr.at(-1)+' 자리에서 창단':'기존 구단 인수')+'<br>'+ (c===6?'2026 MLS · 단일 순위표와 상위 16팀 플레이오프':honors[c].slice(1).join(' · '))+'<br>지역 리그는 부별 선택한 한 조만 진행합니다.</small>'
}
function preview(){if($('sdiv'))return;gallery(+$('country').value)}
function nickname(){
 if(!$('wish'))return
 s.wish=safe($('wish').value).slice(0,18);render();alert(s.wish?'희망 이름 등록 완료':'이름 설정 해제')
}
function youthPanel(){return '<section><small>ACADEMY　/　PREMIUM · 현재 무료</small><h3>유소년 이름 예약</h3><p>새 시즌 입단생과 공개 테스트 후보 한 명당 4% 확률입니다. 이미 같은 이름이 있으면 중복되지 않아요.</p><input maxlength="18" id="wish" placeholder="희망 이름" value="'+safe(s.wish||'')+'">'+btn('이름 저장','nickname()')+'</section>'}
function adjusted(row,d,n){
 let [name,j,a,apps,g,ass,m,rating,pass,it,dr,xg,xa,pct,sv,starts]=row
 let min=m||starts*72+apps*12,w=Math.min(1,min/1650),rate=90/Math.max(720,min)
 let perf=[(pct?(pct-68)*.22:0)+Math.min(2,sv*rate*.45),it<0?0:(it/10-1)*2,(pass<0?0:(pass/10-34)*.065)+rate*(ass+(xa<0?0:xa/10))*4,rate*(g+(xg<0?g:xg/10))*4][j]
 let league=d?0:expansions.slice(2).some(v=>v[0].split('|').includes(n))?-4:0
 let shots=row[17]
 if(shots&&j>0){if(shots[0]>=15)perf+=(shots[1]/shots[0]-.35)*(j===3?7:3);perf-=Math.min(1.5,shots[4]*.5+shots[5]*.05)}
 let form=rating?(rating/100-6.7)*6:0
 return Math.max(32,Math.min(96,Math.round([69,60,52,45][d]+league+10*w+(.3+.7*w)*(form+Math.max(-3,Math.min(8,perf)))+Math.min(3,(g+ass)*.12)-(min?0:5))))
}
const ratingCache=new Map()
function seasonRating(n,j){
 const key=n+'#'+j
 if(ratingCache.has(key))return ratingCache.get(key)
 if(active26){let value=new26Rating(key,REAL[n][j],tierFor(n),n);ratingCache.set(key,value);return value}
 let raw=REAL[n][j],age=raw[2],gk=raw[1]===0,estimate=adjusted(raw,tierFor(n),n)
 let years=new Map()
 for(let [y,t,d,a,g,b,v,st] of playerYears[key]||[]){
  let value=adjusted(['',raw[1],0,a,g,b,0,0,-1,-1,-1,-1,-1,0,v,st],d-1,t)
  years.set(y,Math.max(years.get(y)||0,value))
 }
 let [[y,last],[y2,prev]]=[...years].sort((a,b)=>b[0]-a[0]).concat([[],[]])
 let veteran=age>=(gk?35:33),down=prev!=null&&last<prev&&y>=2023
 if(last!=null&&y>=2022){
  let trend=Math.round(last+(estimate-last)*(age<=22?.75:.53))
  if(veteran||down){
   let loss=veteran?Math.min(4,1+Math.floor((age-(gk?35:33))/2)):1
   estimate=Math.min(last-loss,Math.max(last-5,trend))
  }else estimate=Math.min(last+(age<=22?8:age<29?5:2),Math.max(last-6,trend))
 }else if(veteran)estimate-=Math.min(8,age-(gk?35:33)+2)
 estimate=Math.max(16,estimate)
 ratingCache.set(key,estimate);return estimate
}

const tiers=new Map()
data.forEach(l=>l.forEach((a,d)=>a.split('|').forEach(n=>tiers.set(n,d))))
function tierFor(n){return tiers.get(n)??0}
function fixtures(l){
 if(!l.length)return []
 let a=shuffle(l);if(a.length%2)a.push(-1)
 let rounds=range(a.length-1).map(j=>{let b=range(a.length/2).map(i=>[a[i],a.at(-1-i)]);if(j%2)b[0].reverse();a.splice(1,0,a.pop());return b.filter(pair=>!pair.includes(-1))})
 return rounds.concat(rounds.map(b=>b.map(([x,y])=>[y,x])))
}
function euroSetup(cup){
 let taken=new Set(),local=new Set(data[s.c][0].split('|')),cut=s.c===5?2:s.c===4?3:4
 continental.forEach((names,i)=>{
 let list=names.slice(),name=[ucl,uel][i]
 if(s.year>s.baseYear){
  let home=s.l[0].slice(i?cut:0,i?cut+2:cut).map(id=>T(id).n)
  list=[...new Set([...home,...list.filter(n=>!local.has(n)),...data.slice(0,6).flatMap(l=>l[0].split('|')).filter(n=>!local.has(n))])].filter(n=>!taken.has(n)).slice(0,36)
 }
 list.forEach(n=>taken.add(n))
 let ids=list.map(n=>{let id=s.db.findIndex(t=>t.n===n);return id<0?team(n,i?74:80):id})
 cup(name,ids,[3,6,9,12,15,18,21,23,25,27,29,31,33,35,37,39,41],[], '36팀 · 8경기 · 상위 8팀 16강 직행, 9~24위 플레이오프 · 결승 전까지 홈/원정 · 게임 자체 추첨')
 let k=s.cups.at(-1);k.eu=true;k.pool=k.ids.slice();k.pts={};k.gd={};k.gf={}
 ids.forEach(x=>k.pts[x]=k.gd[x]=k.gf[x]=0)
 })
}
function euroOrder(k){return k.pool.slice().sort((a,b)=>k.pts[b]-k.pts[a]||k.gd[b]-k.gd[a]||k.gf[b]-k.gf[a])}
function euroGames(k,e){
 let a=k.pool,j=e.j
 if(j<8){e.group=36;return range(18).map(i=>[a[i*2+j%2],a[(i*2+j%2+1+2*Math.floor(j/2))%36]])}
 if(j===16){k.bye=[];return [k.ids.slice()]}
 if(j%2===0){
  e.leg=1;k.first={};let b=shuffle(k.ids)
  if(j===8)b=shuffle(k.ids.slice(0,8)).concat(shuffle(k.ids.slice(8)))
  if(j===10)b=shuffle(k.direct).concat(b)
  k.pairs=range(b.length/2).map(i=>[b[i],b.at(-1-i)])
  return k.pairs
 }
 e.leg=2;k.bye=[];return k.pairs.map(([a,b])=>[b,a])
}
function euroTable(k){return !k.eu?'':'<details><summary>리그 페이즈 순위 · 36팀</summary>'+table('구단 득실 승점',euroOrder(k).map((id,j)=>tr([(j+1)+' '+T(id).n,k.gd[id],k.pts[id]],id===s.id?'me':'','info('+id+')')) )+'</details>'}
function onSeasonEnd(){
 if(s.settled===s.year)return
 s.settled=s.year
 let active=new Set(s.l.flat()),prizes=[],all=[],profit=0,rep=0
 function award(title,pool,fn,large=false){
  if(!pool.length)return
  let z=pool.reduce((x,y)=>fn(y)>fn(x)?y:x)
  if(fn(z)<=0)return
  let me=z.id===s.id
  prizes.push([title,z.p.n,T(z.id).n,me,z.v.g+'골 · '+z.v.a+'도움 · '+(z.v.score/z.v.n).toFixed(2)])
  if(me){profit+=large?450:85;rep+=large?8:2}
 }
 for(let [d,ids] of s.l.entries()){
  if(!ids.length)continue
  let pool=ids.flatMap(id=>roster(id).filter(p=>p.leagueStat?.n).map(p=>({p,id,v:p.leagueStat}))),enough=pool.filter(z=>z.v.n>=Math.min(12,ids.length-1)),tag=titles[s.c][d]+' · '
  award(tag+'득점왕',pool,z=>z.v.g);award(tag+'도움왕',pool,z=>z.v.a)
  award(tag+'올해의 선수',enough,star);award(tag+'영플레이어',enough.filter(z=>z.p.a<=21),star)
  for(let [i,t] of positions.entries())award(tag+'최우수 '+roles[i],enough.filter(z=>z.p.p===t),star)
  award(tag+'골든 글러브',enough.filter(z=>z.p.p==='GK'),z=>z.v.cs)
 }
 function star({v}){return v.score/v.n+v.g*.027+v.a*.023+v.cs*.018}
 for(let [id,t] of s.db.entries())for(let p of (id===s.id?s.p:t.players||[])){
  if(p.count>=6&&(s.l[0].includes(id)||p.eStat))all.push({id,p,v:{n:p.count,score:p.total,g:p.g,a:p.assists||0,cs:p.leagueStat?.cs||0}})
  if((p.count||id===s.id)&&active.has(id))(p.timeline??=[]).push([s.year,t.n,p.r,'게임'])
 }
 for(let k of s.cups.filter(k=>k.eu)){
  let pool=all.filter(z=>k.pool.includes(z.id)&&z.p.eStat).map(z=>({...z,v:z.p.eStat}))
  award(k.name+' · MVP',pool,star);award(k.name+' · 득점왕',pool,z=>z.v.g);award(k.name+' · 도움왕',pool,z=>z.v.a)
 }
 const champ=rank(0)[0],vote=z=>star(z)+.35*s.cups.filter(k=>k.champ===z.id).length+(champ===z.id?.45:0)
 award('발롱도르',all,vote,true);award('코파 트로피',all.filter(z=>z.p.a<21),vote,true);award('야신 트로피',all.filter(z=>z.p.p==='GK'),vote,true)
 let delta=pos()===1?7:pos()<=Math.ceil(s.l[div()].length/4)?3:pos()>goal()?-8:pos()>s.l[div()].length*.6?-3:0
 let cash=profit+delta*20
 s.fame=cap((s.fame??10)+rep+delta);s.rep=cap((s.rep??20)+rep+delta);s.b+=cash
 ;(s.awards??=[]).unshift({year:s.year,prizes,cash,rep,delta})
 ownerSeasonEnd(prizes);s.h.unshift(s.year+' 시즌 · 개인상 '+prizes.filter(p=>p[3]).length+'개 · 시즌 정산 '+money(cash))
}
function awardPanel(){
 return '<section><small>SEASON HONOURS</small><h2>개인상</h2><small>현재 진행한 리그와 유럽 대회 참가자 기준 · 일반상 +€85k / 명성·인지도 +2, 세계상 +€450k / +8 · 시즌 순위에 따라 추가 정산</small>'+((s.awards||[]).map((a,i)=>'<details '+(!i?'open':'')+'><summary>'+a.year+' · 정산 '+money(a.cash)+' · 수상 +'+a.rep+' / 성적 '+signed(a.delta)+'</summary>'+a.prizes.map(([t,n,c,m,v])=>'<div class="line '+(m?'me':'')+'"><small>'+t+'</small>'+n+' · '+c+'<small>'+v+'</small></div>').join('')+'</details>').join('')||'<p>시즌 종료 후 수상자가 발표됩니다.</p>')+'</section>'
}

function report(r){
 let t=r.teams.find(t=>t.n===s.n),low=t?.stats.filter(x=>x.min>=25&&x.r<6.5).sort((a,b)=>a.r-b.r).slice(0,3)||[]
 let goals=r.logs.filter(x=>x[4])
 if(!r.analysis)return ''
 return '<section><small>COACH’S ROOM　/　시뮬레이션</small><h3>감독 경기 분석</h3>'+(goals.map(([m,l,o,b,n])=>'<p class="line"><span class="'+(o?'blue':'red')+'">'+m+'′ '+(o?'득점':'실점')+'　</span>'+n+'</p>').join('')||'<p>무득점 경기 · 기대 골 '+r.xg+'</p>')+'<small>출전 선수·능력치·체력으로 재구성한 장면입니다.</small><h3>평점 피드백</h3>'+(low.map(p=>'<p>'+p.n+' · '+p.r+'<br>'+p.why+'</p>').join('')||'25분 이상 출전한 선수 중 6.5점 미만은 없습니다.')+'</section>'
}
function veteranPanel(){
 if(s.c>=6||!windowName())return ''
 let p=s.p.filter(abroadOK)
 return !p.length?'':'<section><small>OVERSEAS DESK</small><h3>베테랑 해외 이적</h3><small>최근 시즌 OVR 3 이상 하락 · 부상, 주장, 고정 선발, 임대, 인원 부족 포지션 제외</small>'+p.map(x=>'<div class=line>'+x.n+' · '+x.a+'세 · OVR −'+declining(x)+' '+btn('MLS','offerAbroad('+s.p.indexOf(x)+',6)')+btn('사우디','offerAbroad('+s.p.indexOf(x)+',7)')+'</div>').join('')+'</section>'
}
function offerAbroad(i,c){if(!abroadOK(s.p[i])||![6,7].includes(c))return;
 let p=s.p[i],dest=data[c][0].split('|')[(i+s.year)%data[c][0].split('|').length]
 modal('<h2>'+dest+'</h2>'+card(p)+coachNote(p,false)+btn('매각 +'+money(value(p)),'sellAbroad('+i+','+c+')','go')+btn('잔류','closePop()','dismiss'))
}
function sellAbroad(i,c){
 let p=s.p[i];if(!abroadOK(p)||![6,7].includes(c))return
 let dest=data[c][0].split('|')[(i+s.year)%data[c][0].split('|').length],fee=value(p)
 logMove(p,s.n,dest,fee,'해외 이적');if(p.ref)(s.claim??={})[refKey(p)]=true;s.b+=fee;s.p.splice(i,1);s.swaps={};s.h.unshift(s.year+' · '+p.n+' → '+dest+' · '+money(fee))
 ;(s.exports??=[]).push([p.n,c,dest,s.year,fee,p.r])
 if(s.events[0]?.n===i)s.events=[];else if(s.events[0]?.n>i)s.events[0].n--;closePop();render()
}
const atlas=[],teamsIndex=Object.keys(REAL)
data.forEach((l,c)=>l.forEach((v,d)=>{
 if(!v)return
 let z=regions[c][d]
 ;(z?zones[z]:[v]).forEach((names,g)=>names.split('|').forEach(n=>atlas.push({n,c,d,g,z})))
}))
function browseAtlas(){
 modal('<div class=row><strong>WORLD INDEX</strong>'+btn('닫기','closePop()','dismiss')+'</div><h2>구단 · 선수 검색</h2><small>영문 이름이나 팀명을 입력하세요. 가상 선수는 제외됩니다.</small><input type=search id=qAtlas placeholder="예) Messi, Madrid, Son" oninput="searchAtlas()"><div id=aResults></div>')
 searchAtlas();$('qAtlas').focus()
}
const norm=v=>({...Object.create(null),__proto__:null,'손흥민':'Son Heung-Min','김민재':'Kim Min-Jae','이강인':'Lee Kang-In','메시':'Lionel Messi','호날두':'Cristiano Ronaldo','음바페':'Mbappé','홀란':'Haaland','야말':'Yamal'}[v]||v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function searchAtlas(){
 let q=norm($('qAtlas').value.trim()),rows=[]
 let h=atlas.map((x,i)=>({...x,i})).filter(x=>q&&norm(x.n).includes(q)).slice(0,12).map(x=>'<div class="row line"><div>'+x.n+'<small>'+countries[x.c]+' · '+titles[x.c][x.d]+' · '+(REAL[x.n]?.length?REAL[x.n].length+'명 수록':'가상 명단')+'</small></div>'+($('country')?btn('인수 설정','chooseAtlas('+x.i+')'):'')+'</div>').join('')
 teamsIndex.forEach((n,i)=>REAL[n].forEach((p,j)=>{
  if(q?norm(p[0]+' '+n).includes(q):['Lionel Messi','Cristiano Ronaldo','Kylian Mbappé','Lamine Yamal','Erling Haaland'].includes(p[0]))rows.push([i,j,n,p,seasonRating(n,j)])
 }))
 $('aResults').innerHTML=h+'<small>실명 선수 '+rows.length+'명 · OVR 상위 40명 표시</small>'+rows.sort((a,b)=>b[4]-a[4]).slice(0,40).map(([i,j,n,p,r])=>'<div class="line row">'+btn(p[0]+'<small>'+n+' · '+positions[p[1]]+'</small>','atlasDetail('+i+','+j+')','plain')+'<b>'+r+' ›</b></div>').join('')
}
function atlasDetail(i,j){
 let n=teamsIndex[i],p=createPro(n,REAL[n][j],j),q=$('qAtlas').value,club=atlas.findIndex(x=>x.n===n)
 window.backAtlas=()=>{browseAtlas();$('qAtlas').value=q;searchAtlas()}
 modal('<div class=row>'+btn('‹ 검색 결과','backAtlas()')+btn('닫기','closePop()','dismiss')+'</div><h2>'+p.n+'</h2><p>'+n+' · '+p.p+' · OVR '+p.r+'</p>'+radar(p)+evidence(p)+playerTimeline(p,true)+(club>=0&&$('country')?btn('이 구단으로 설정','chooseAtlas('+club+')','go'):''))
 D.scrollTop=0
}
function chooseAtlas(i){
 let x=atlas[i];closePop();$('country').value=x.c;setupChoices()
 if(x.z)$('zone'+x.d).value=x.g
 $('sdiv').value=x.d;$('mode').value='take';teamList();$('pick').value=x.n;$('pick').scrollIntoView({block:'center'})
}

// Owner's office. Money in thousands of euros, time in club fixtures.
let officeTab=0
const personalities=['헌신형','야심가','승부사','신중형','자유인']
const characterNotes=['출전 기회를 기다리며 충성도가 잘 오릅니다.','선발 기회가 적으면 빠르게 불만을 드러냅니다.','연패와 벤치 대기에 민감합니다.','안정적인 출전과 소통을 선호합니다.','강한 통제와 잦은 벤치 대기에 반발합니다.']
const bosses=[
 ['기존 코치진',0,'균형','선수 관리와 전술을 고르게 운영합니다.'],
 ['마르코 벨리',110,'공격','공격 전술에서 기대 득점 +8% · 후보와 갈등 위험 증가'],
 ['다니엘 로스',95,'수비','수비·역습에서 기대 실점 −8%'],
 ['이안 웨스트',125,'육성','23세 이하 성장 +25% · 갈등 위험 감소']]
const visions=['순위 도약','아카데미 중심','지역 명문']
const policies=['자율 영입','23세 이하 중심','즉시 전력','저비용 운영']
const partners=[['지역 상인회',70,3,'홈경기마다 €3k · 지역 신뢰 +5'],['스포츠 브랜드',115,8,'승리마다 €8k · 패배 시 파트너 신뢰 −1'],['미디어 그룹',190,4,'경기마다 €4k · 시즌 종료 시 목표 미달이면 €120k 반환']]
const works=[['관중석 증축',260,'2,000석 추가 · 유지비 증가'],['스포츠 과학실',140,'단계마다 성장 +8% · 부상 위험 −10%'],['재활 센터',100,'단계마다 부상 결장 1경기 단축'],['유소년 시설',350,'유소년 재능과 훈련 효율 개선']]
const outreach=[['지역 축구 교실',18,'지역 +9 · 팬 +3'],['서포터 간담회',12,'팬 +9 · 명성 +1'],['스폰서 초청 행사',24,'파트너 +10 · 인지도 +3'],['시즌 홍보 영상',40,'인지도 +6 · 다음 홈 3경기 수요 +20%']]
const office=()=>s.office
const legendRule='우리 구단 100경기, 또는 35경기 이상에 충성도 80 이상, 또는 개인상 수상과 20경기 이상'
function lifeInit(){
 let o=s.office??={capacity:[30000,15000,8000,4000][div()],condition:92,build:0,lab:0,med:0,price:1,fan:55,local:50,partner:50,policy:0,vision:0,boss:0,people:[],history:[],clock:0,ad:0,bank:0,due:0,serial:0}
 if(o.year!==s.year){
  o.year=s.year;o.start=s.b;o.partnerId=null;o.mgrChanges=0;o.totals={};o.last=null;o.financed=false;o.campaign??=0;o.evaluation=''
  o.u23=0;o.visionStart??=s.year;o.visionWins??=0
 }
 let reserved=new Set(o.people.filter(a=>a.reserved).map(a=>a.num))
 for(let p of s.p){
  if(!p.life||p.life.club!==s.n){
   let style=Array.from(p.n).reduce((v,c)=>(v*31+c.charCodeAt(0))%997,13)%5
   p.life={club:s.n,uid:++o.serial,style,loyal:[78,52,65,68,54][style],apps:0,goals:0,assists:0,awards:0,wait:0,issue:0,hurt:0,joined:s.year}
  }
  let l=p.life
  if(l.num&&!reserved.has(l.num))reserved.add(l.num);else l.num=0
 }
 for(let p of s.p){
  let l=p.life
  if(!l.num){
   let i=({GK:1,DF:2,MF:6,FW:9})[p.p]||1
   while(reserved.has(i))i++
   l.num=i;reserved.add(i)
  }
  if(p.a>=37&&p.loan==null&&!l.retiring){
   l.retiring=true;officeNote(p.n+' · 이번 시즌을 끝으로 은퇴 선언')
  }
 }
 return o
}
function officeNote(msg){
 let o=office();o.history.unshift([s.year,s.r||0,msg]);o.history.length=Math.min(45,o.history.length)
}
function logCash(label,amount){
 let o=office();s.b+=amount;o.totals[label]=(o.totals[label]||0)+amount
}
function relation(k,v){let o=office();o[k]=cap(o[k]+v)}
function boss(){return [...bosses,...office().people.map(p=>[p.n,60,'구단 출신','모든 전술 기대 득점 +3% · 라커룸 갈등 완화'])][office().boss]}
function crowd(){
 let o=office(),price=[10,15,23][o.price],base=[33000,16000,8400,4300][div()]
 let demand=base*(.21+o.fan*.005+o.local*.002+(s.fame??10)*.004+(s.rep??20)*.003)*[1.22,1,.69][o.price]*(o.ad?1.2:1)*(.52+.0048*o.condition)
 let seats=Math.min(o.capacity,Math.round(demand)),ticket=Math.round(seats*price/1000)
 return {price,seats,ticket}
}
function overhead(){let o=office();return Math.ceil(o.capacity/2600)+o.lab+o.med}
function runClub(home,res){
 let o=office(),c=crowd(),k=o.partnerId
 let earned=home?c.ticket:0,maint=overhead(),support=k===0&&home?3:k===1&&res>0?8:k===2?4:0
 let debt=o.due?Math.min(o.bank,Math.ceil(o.bank/o.due)):0
 if(debt){o.bank-=debt;o.due--}
 logCash('입장 수입',earned);logCash('운영 유지비',-maint);logCash('후원 성과금',support);logCash('대출 상환',-debt)
 if(home){
  o.condition=Math.max(0,o.condition-2);if(o.ad)o.ad--
  if(o.price!==1)relation('fan',o.price===2?-1:1)
  if(o.condition===44)officeNote('경기장 시설이 낡아 팬 지지가 떨어집니다. 시설 탭에서 보수하세요.');if(o.condition<45)relation('fan',-2)
 }
 relation('fan',res);if(k===1&&res<0)relation('partner',-1)
 if(res>0&&o.partnerId!=null)relation('partner',1)
 o.clock++;o.last={home,earned,maint,support,debt,seats:home?c.seats:0}
 return {...o.last}
}
function visionCheck(){
 let o=office(),mins=o.u23||0
 return [[pos()<=Math.ceil(s.l[div()].length/2),'리그 상위 절반 · 현재 '+pos()+'위'],[mins>=2400,'U23 출전 '+mins.toLocaleString()+' / 2,400분'],[o.local>=70&&o.fan>=60,'지역 신뢰 70 · 팬 지지 60 이상']][o.vision]
}
function ownerSeasonEnd(prizes=[]){
 let o=lifeInit()
 if(o.evaluated===s.year)return
 o.evaluated=s.year
 for(let p of s.p)p.life.awards+=prizes.filter(x=>x[3]&&x[1]===p.n).length
 if(o.partnerId===2&&pos()>goal()){logCash('후원금 반환',-120);officeNote('목표 미달 · 후원금 €120k 반환')}
 let [ok]=visionCheck()
 if(ok)o.visionWins++
 let note=visions[o.vision]+' · '+(ok?'목표 달성':'목표 미달')+' ('+o.visionWins+'/3)'
 if(s.year-o.visionStart>=2){
  let success=o.visionWins>=2
  s.t=cap(s.t+(success?8:-5));s.rep=cap(s.rep+(success?6:-2))
  if(success)logCash('3년 비전 보너스',350)
  note+=success?' · 비전 달성 +€350k':' · 3년 평가 미달'
  o.visionStart=s.year+1;o.visionWins=0
 }
 o.evaluation=note;officeNote(note);s.h.unshift(s.year+' · '+note)
}
function doOffice(kind,i=0){
 let o=office(),cost=0,title='',act,category='경영 지출'
 if(s.fired)return
 if(kind==='loan'&&!o.bank&&!o.financed){
  let sum=[250,500,1000][i]
  if(!sum)return
  title=money(sum)+' 조달 · 다음 20경기 동안 합계 '+money(Math.round(sum*1.08))+' 상환'
  act=()=>{o.bank=Math.round(sum*1.08);o.due=20;o.financed=true;logCash('대출 유입',sum)}
 }else if(kind==='repay'&&o.bank){
  title='대출 잔액 완납';cost=o.bank;category='대출 상환';act=()=>{o.bank=o.due=0}
 }else if(kind==='partner'&&o.partnerId==null&&!s.end){
  let p=partners[i],amt=Math.round(p[1]*(.75+o.partner*.005))
  title=p[0]+' · 계약금 '+money(amt);act=()=>{o.partnerId=i;logCash('후원 계약금',amt);if(i===0)relation('local',5)}
 }else if(kind==='facility'){
  let lv=[o.build,o.lab,o.med,s.academy][i];if(lv>=3)return
  title=works[i][0];cost=works[i][1];category='시설 투자'
  act=()=>{if(i===0){o.build++;o.capacity+=2000}else if(i===1)o.lab++;else if(i===2)o.med++;else s.academy++}
 }else if(kind==='fix'&&o.condition<100){
  title='시설 보수 · 상태 100% 회복';cost=Math.ceil((100-o.condition)*.7);category='운영 유지비';act=()=>o.condition=100
 }else if(kind==='campaign'&&o.clock>=o.campaign&&!s.end){
  title=outreach[i][0];cost=outreach[i][1];category='홍보·소통'
  act=()=>{o.campaign=o.clock+4;if(i===0){relation('local',9);relation('fan',3)}else if(i===1){relation('fan',9);s.rep=cap(s.rep+1)}else if(i===2){relation('partner',10);s.fame=cap(s.fame+3)}else{s.fame=cap(s.fame+6);o.ad=3}}
 }else if(kind==='hire'&&i!==o.boss&&o.mgrChanges<2){
  let p=i<4?bosses[i]:[o.people[i-4]?.n,60];if(!p[0])return
  title=p[0]+' 감독 선임';cost=p[1];act=()=>{o.boss=i;o.mgrChanges++;for(let p of s.p)if(p.life.issue===2){p.life.issue=1;p.life.wait=2;p.m=cap(p.m+6)}}
 }else if(kind==='vision'&&o.vision!==i&&!s.end){
  title=visions[i]+' · 3년 평가를 새로 시작합니다';act=()=>{o.vision=i;o.visionStart=s.year;o.visionWins=0}
 }else if(kind==='price'){o.price=i;return render()}
 else if(kind==='policy'){o.policy=i;deskCache=null;s.market=recommend();return render()}
 if(!act)return
 if(cost>s.b)return alert('자금이 부족합니다.')
 if(!confirm(title+(cost?' · '+money(cost)+' 지출':'')+'\n진행할까요?'))return
 if(cost)logCash(category,-cost)
 act();officeNote(title);render()
}
function officeButton(name,k,i=0,sel=false){return btn(name,"doOffice('"+k+"',"+i+")",sel?'active':'')}
function officeRow(t,d,action=''){return '<div class="officeRow"><div><b>'+t+'</b><small>'+d+'</small></div>'+action+'</div>'}
function openOffice(i){officeTab=i;go(5)}
function officeView(){
 let o=office(),c=crowd(),delta=s.b-o.start,total=Object.values(o.totals).reduce((a,b)=>a+b,0)
 let h='<section class="officeHero"><small>THE OWNER　 /　 '+s.year+'　경영 보고</small><div class="row"><h2>'+money(s.b)+'</h2><span>시즌 현금 증감　'+signed(delta)+'k</span></div><div class="trustBars">'+['fan','local','partner'].map((k,i)=>'<div>'+['팬 지지','지역 신뢰','파트너'][i]+' <b>'+o[k]+'</b><i><u style="width:'+o[k]+'%"></u></i></div>').join('')+'</div></section><nav class="officeMenu">'+['재무','전략','시설','소통','명예의 전당'].map((t,i)=>btn(t,'openOffice('+i+')',i===officeTab?'active':'')).join('')+'</nav>'
 let body=''
 if(!officeTab){
  body='<section><h3>자금 조달</h3><p>남은 부채 '+money(o.bank)+' · '+o.due+'경기</p>'+(o.bank?officeButton('잔액 상환','repay'):o.financed?'이번 시즌 대출 완료':[250,500,1000].map((v,i)=>officeButton(money(v),'loan',i)).join(' '))+'<small>시즌당 1회 · 고정 이자 8% 포함 20경기 분할 상환</small><p>'+btn('구단주 직접 투자','askInvest()')+'</p><h3>시즌 스폰서</h3>'+partners.map(([n,v,,d],i)=>officeRow(n,d,o.partnerId===i?'계약 중':o.partnerId!=null||s.end?'':officeButton('계약 +'+money(Math.round(v*(.75+o.partner*.005))),'partner',i))).join('')+'</section><section><h3>현금 흐름</h3>'+officeRow('기초 잔액','시즌 또는 업데이트 시작',money(o.start))+Object.entries(o.totals).filter(([_,v])=>v).map(([k,v])=>officeRow(k,'',money(v))).join('')+officeRow('경기·이적·기타 순액','선수 연봉과 기본 후원 등 포함',money(delta-total))+officeRow('현재 잔액','',money(s.b))+'<small>연봉 총액 '+money(payroll(s.p))+' · 다음 경기 고정 운영비 '+money(overhead())+'</small></section>'
 }else if(officeTab===1){
  body='<section><h3>3년 비전</h3>'+visions.map((n,i)=>officeButton(n,'vision',i,i===o.vision)).join(' ')+'<p>'+visionCheck()[1]+'</p><small>'+o.visionStart+'년부터 '+o.visionWins+'회 달성 · 3시즌 중 2회 달성하면 €350k와 명성 +6. 비전 변경 시 평가 초기화.</small><h3>영입 방침</h3>'+policies.map((n,i)=>officeButton(n,'policy',i,i===o.policy)).join(' ')+'<p>'+['예산 안에서 폭넓게 추천합니다.','23세 이하를 추천하고 해당 선수의 희망 연봉을 8% 낮춥니다.','현재 선발 평균 이상을 우선 추천하며 주전급의 희망 연봉이 8% 낮아집니다.','예산의 30% 이내를 우선 추천하고 저비용 선수의 연봉 협상에 유리합니다.'][o.policy]+'</p></section><section><h3>감독 선임 · '+o.mgrChanges+'/2</h3>'+[...bosses,...o.people.map(p=>[p.n,60,'구단 출신','기대 득점 +3% · 갈등 완화'])].map(([n,v,t,d],i)=>officeRow(n+' · '+t,d,o.boss===i?'재임 중':o.mgrChanges>=2?'':officeButton('선임 '+money(v),'hire',i))).join('')+'</section>'
 }else if(officeTab===2){
  body='<section><h3>홈 경기장</h3><div class="arena"><strong>'+o.capacity.toLocaleString()+'석</strong><p>시설 상태 '+o.condition+'% · 경기당 유지비 '+money(overhead())+'</p></div><h3>입장권</h3>'+[10,15,23].map((x,i)=>officeButton('€'+x,'price',i,i===o.price)).join(' ')+'<p>예상 관중 '+c.seats.toLocaleString()+'명 · 입장 수입 '+money(c.ticket)+'</p><small>홈경기마다 상태 −2. 저가 좌석은 팬 지지 +1, 고가는 −1. 상태가 45% 미만이면 팬 지지 추가 하락.</small><p>'+(o.condition<100?officeButton('보수 '+money(Math.ceil((100-o.condition)*.7)),'fix'):'보수 완료')+'</p></section><section><h3>시설 개발</h3>'+works.map(([n,v,d],i)=>{let lv=[o.build,o.lab,o.med,s.academy][i];return officeRow(n+' Lv.'+lv,d,lv>=3?'완료':officeButton(money(v),'facility',i))}).join('')+'</section>'
 }else if(officeTab===3){
  let wait=Math.max(0,o.campaign-o.clock)
  body='<section><h3>팬과 지역사회</h3><small>'+(s.end?'다음 시즌 재개':wait?wait+'경기 후 다시 진행할 수 있습니다.':'4경기마다 행사 하나를 진행할 수 있습니다.')+'</small>'+outreach.map(([n,v,d],i)=>officeRow(n,d,wait||s.end?'':officeButton(money(v),'campaign',i))).join('')+'</section><section><h3>구단 소식</h3>'+o.history.slice(0,14).map(([y,r,m])=>officeRow(m,y+' · '+r+'경기 진행')).join('')+'</section>'
 }else body=hallOfFame()
 return h+'<div class="officeGrid">'+body+'</div>'
}
function policyFit(p){
 switch(office()?.policy){
  case 1:return p.a<=23
  case 2:return p.r>=power(s.id)
  case 3:return value(p)<=s.b*.3
  default:return false
 }
}
function bossFactor(id,attacking){
 if(!s?.office||id!==s.id)return 1
 let b=office().boss
 return attacking?(b===1&&s.tac===1?1.08:b>=4?1.03:1):(b===2&&s.tac>=2?.92:1)
}
function playerLife(p,v,min,outcome,notes){
 let l=p.life,o=office()
 if(!l)return
 function tell(t){notes.push(p.n+' · '+t);officeNote(p.n+' · '+t)}
 if(l.hurt){
  l.hurt--;p.f=cap(p.f+8)
  if(!l.hurt){p.f=85;tell('복귀 가능');l.rehab=false}
  return
 }
 let active=min>=[10,35,25,15,25][l.style]
 if(min){if(p.a<=23)o.u23+=min;l.apps++;l.goals+=v.g;l.assists+=v.a}
 if(active||min>=30&&l.issue){
  l.wait=0
  if(l.issue&&!l.promise&&min>=30){l.issue--;tell(l.issue?'출전 기회로 갈등 완화':'출전 불만 해소')}
  if(min>=45&&((l.apps%3===0)||l.style===0))l.loyal=cap(l.loyal+1)
 }else if(!p.y&&!l.retiring&&!l.rest){
  let important=p.r>=me().q-4,limit=[10,4,6,8,6][l.style]+(important?0:6)+(p.p==='GK'?5:0)
  l.wait+=min>0?.5:1
  if(l.wait>=limit&&!l.issue&&!l.promise&&(important||l.apps||l.style===1)&&s.p.filter(q=>q.life?.issue).length<4){l.issue=1;l.loyal=cap(l.loyal-6);tell('출전 기회 요청')}
  if(!l.promise&&l.issue===1&&l.wait>limit+2&&rand(100)<(o.boss===1?31:o.boss>=3?7:16)+(l.style===4?10:0)){
   l.issue=2;l.loyal=cap(l.loyal-9);tell('감독과 갈등 · 면담 필요')
  }
  if(l.issue){p.m=cap(p.m-l.issue*2);if(l.wait>0&&l.wait%4===0)l.loyal=cap(l.loyal-l.issue)}
 }
 if(l.rest)l.rest--
 if(l.style===2&&outcome<0)p.m=cap(p.m-2)
 if(l.promise){
  if(min>=45){if(!l.prePin)p.pin=false;delete l.promise;l.issue=l.wait=0;l.loyal=cap(l.loyal+8);tell('출전 약속 이행')}
  else if(!--l.promise){if(!l.prePin)p.pin=false;l.loyal=cap(l.loyal-12);l.issue=2;p.m=cap(p.m-12);tell('약속 불이행 · 감독과 갈등')}
 }
 let risk=(.008+Math.max(0,83-p.f)*.0007+(s.train===2?.007:0)+(p.a>=32?.006:0))*(min/90)*(1-o.lab*.1)
 if(min&&Math.random()<risk){
  let k=rand(10),base=k<6?2:k<9?5:9
  l.injury=k<6?'근육 타박':k<9?'발목 염좌':'무릎 인대 부상';l.hurt=Math.max(1,base-o.med);l.rehab=false
  p.f=40;tell(l.injury+' · '+l.hurt+'경기 결장')
 }
}
function depthCover(){
 // Replacements cover the largest formation until the senior squad recovers.
 let promoted=false
 positions.forEach((role,j)=>{
  let need=Math.max(...shapes.map(x=>x[j]))-s.p.filter(p=>p.p===role&&!p.y&&!p.life?.hurt).length
  for(let i=0;i<need;i++){
   let p=s.p.find(x=>x.p===role&&x.y&&!x.life?.hurt)
   if(!p){p=player(Math.max(35,me().q-10),[0,3,11,18][j]);p.a=18;p.k=1;p.emergency=true;s.p.push(p)}
   p.y=false;promoted=true;officeNote(p.n+' · '+role+' 공백으로 긴급 콜업')
  }
 })
 if(promoted)lifeInit()
}
function issueText(p){
 let l=p.life
 return l?.hurt?l.injury+' · '+l.hurt+'경기':l?.promise?'출전 약속 '+l.promise+'경기 남음':l?.issue===2?'감독과 갈등':l?.issue?'출전 불만':l?.retiring?'은퇴 선언':''
}
function relationsPanel(){
 let list=s.p.filter(issueText).sort((a,b)=>b.life.hurt-a.life.hurt||b.life.issue-a.life.issue)
 if(!list.length)return ''
 return '<section><small>PLAYER CARE</small><details '+(list.some(p=>p.life.hurt||p.life.issue)?'open':'')+'><summary>선수 관리 · '+list.length+'명</summary>'+list.map(p=>officeRow('#'+p.life.num+' '+p.n,issueText(p),btn(p.life.hurt?'재활·상태':'면담·기록','profile('+s.p.indexOf(p)+')'))).join('')+'</details></section>'
}
function lifeSummary(){
 let o=office(),hurt=s.p.filter(p=>p.life?.hurt).length,issue=s.p.filter(p=>p.life?.issue).length,bye=s.p.filter(p=>p.life?.retiring).length
 let alerts=[hurt?'부상 '+hurt:'',issue?'불만·갈등 '+issue:'',bye?'은퇴 예고 '+bye:''].filter(Boolean)
 return '<div class="lifeStrip">'+btn('감독 · '+boss()[0]+'　›','openOffice(1)','plain')+(alerts.length?btn(alerts.join(' / ')+' ›','go(1)','plain'):'<small>선수단 이상 없음</small>')+'</div>'+(o.condition<45?btn('경기장 보수 필요 · 상태 '+o.condition+'%','openOffice(2)'):'')+(s.end&&o.evaluation?'<p class=advice>'+o.evaluation+'</p>':'')
}
function careBox(p,i){
 let l=p.life
 if(!l)return ''
 let action=''
 if(l.hurt)action='<p>'+l.injury+' · '+l.hurt+'경기 후 복귀. 결장 중 선발과 교체에서 제외됩니다.</p>'+(!l.rehab&&l.hurt>1?btn('집중 재활 · €18k / 최대 2경기 단축','care('+i+',0)'):(l.rehab?'집중 재활 진행 중':'일반 회복 진행 중'))
 else if(l.promise)action='<p>앞으로 '+l.promise+'경기 중 한 번 45분 이상 출전하기로 약속했습니다.</p>'
 else if(l.issue)action='<p>“'+(l.issue===2?'감독님과 제 역할에 대한 생각이 달라요. 구단에서 중재해 주세요.':'뛰는 시간이 부족해요. 다음 경기엔 더 길게 뛰고 싶습니다.')+'”</p>'+btn('3경기 내 45분 출전 약속 · 우선 선발','care('+i+',1)')+btn('감독과 중재 면담 · €10k','care('+i+',2)')
 return '<div class=advice><b>#'+l.num+' · '+personalities[l.style]+' · 충성도 '+l.loyal+'</b><small>'+characterNotes[l.style]+' 게임에서 생성된 성격입니다.</small><p>우리 팀 통산 '+l.apps+'경기 · '+l.goals+'골 · '+l.assists+'도움</p>'+(l.retiring?'<b>이번 시즌 종료 후 은퇴합니다.</b>':'')+action+'<small>지속적인 갈등은 사기와 경기력에 영향을 줍니다. 충성도 40 미만은 연장료가 €80k입니다.</small></div>'
}
function care(i,k){
 let p=s.p[i],l=p?.life;if(!l)return
 let cost=[18,0,10][k];if(s.b<cost)return alert('자금이 부족합니다.')
 if(k===0&&l.hurt>1&&!l.rehab){l.rehab=true;l.hurt=Math.max(1,l.hurt-2)}
 else if(k===1&&l.issue&&!l.promise&&!l.hurt){l.promise=3;l.prePin=!!p.pin;p.pin=true;s.swaps={}}
 else if(k===2&&l.issue&&!l.promise){l.wait=l.issue=0;l.rest=4;l.loyal=cap(l.loyal+5);p.m=cap(p.m+12)}
 else return
 if(cost)logCash('선수 지원',-cost)
 officeNote(p.n+' · '+['재활 지원','출전 약속','갈등 중재'][k]);closePop();render()
}
function farewell(){
 let o=lifeInit(),out=[]
 for(let p of s.p){
  let l=p.life
  if(!l.retiring||p.loan!=null)continue
  let legend=l.apps>=100||(l.apps>=35&&l.loyal>=80)||(l.apps>=20&&l.awards>0)
  let record={...l,n:p.n,year:s.year,legend}
  out.push(record);o.people.push(record)
  if(p.ref)(s.claim??={})[refKey(p)]=true
  officeNote(p.n+' · 은퇴'+(legend?' / 구단 레전드 헌액':''))
  s.h.unshift(s.year+' · '+p.n+' 은퇴 · '+l.apps+'경기')
  relation('fan',legend?5:1)
 }
 return out
}
function ceremony(list){
 modal(resultClose.replace('경기 결과','은퇴식')+'<div class="tribute"><small>FINAL WHISTLE　/　'+list[0].year+'</small><h2>마지막 홈경기, 기립 박수</h2><p>구단의 유니폼을 입고 함께한 시간을 기억합니다.</p>'+list.map(p=>'<div class=officeRow><strong>#'+p.num+'</strong><div><b>'+p.n+'</b><br>'+p.apps+'경기 · '+p.goals+'골 · '+p.assists+'도움'+(p.legend?'<small>★ 구단 레전드 헌액</small>':'')+'</div></div>').join('')+'</div><p>은퇴 선수에게 다음 시즌부터 감독직을 제안할 수 있어요.</p>'+btn('명예의 전당 보기','closePop();openOffice(4)','go')+btn('새 시즌 시작','closePop()','dismiss'))
}
function retireShirt(i){
 let p=office().people[i];if(!p?.legend||p.reserved||office().people.some(t=>t.reserved&&t.num===p.num))return
 if(!confirm(p.n+'의 '+p.num+'번을 영구결번으로 지정할까요? 현재 사용자는 새 번호를 받게 됩니다.'))return
 p.reserved=true;s.rep=cap(s.rep+3);officeNote(p.n+' · '+p.num+'번 영구결번');render()
}
function hallOfFame(){
 let o=office()
 let draw=(p,i)=>officeRow('#'+p.num+' · '+p.n,p.year+' 은퇴 · '+p.apps+'경기 '+p.goals+'골 · 개인상 '+p.awards+'회'+(p.legend?' · ★ 레전드':''),(p.legend?(p.reserved?'영구결번':o.people.some(q=>q.reserved&&q.num===p.num)?'기지정':btn('영구결번','retireShirt('+i+')')):'')+(o.boss===i+4?' 현 감독':btn('감독 후보','openOffice(1)')))
 return '<section class="tribute"><small>CLUB LEGENDS</small><h2>명예의 전당</h2><p>'+legendRule+'</p><small>v2.5부터 우리 팀에서 기록한 수치 기준 · 결번 시 명성 +3</small>'+o.people.map(draw).join('')+(o.people.length?'':'<p>은퇴식 후 이곳에 기록됩니다.</p>')+'</section><section><h3>은퇴 예고</h3>'+(s.p.filter(p=>p.life.retiring).map(p=>officeRow(p.n,p.life.apps+'경기 · 충성도 '+p.life.loyal,btn('기록','profile('+s.p.indexOf(p)+')'))).join('')||'은퇴를 선언한 선수가 없습니다.')+'</section>'
}
function afterCare(r){
 let o=r.operations
 if(!o)return ''
 return '<div class="advice"><b>경기 운영 보고</b><small>'+(o.home?'관중 '+o.seats.toLocaleString()+'명 · 입장 수입 '+money(o.earned):'원정 경기')+' · 유지비 −'+money(o.maint)+(o.support?' · 후원 +'+money(o.support):'')+(o.debt?' · 대출 상환 −'+money(o.debt):'')+'</small>'+(r.notes||[]).map(n=>'<div class="line">'+n+'</div>').join('')+'</div>'
}

// v2.6 keeps pre-update references intact. Use the new index only for new careers.
let active26=false
const prior26=new Map(),reg26=new Map()
function setup26(){
 if(active26)return
 const prev={...REAL},years={...playerYears},moves={...careers}
 for(const rows of Object.values(season26.clubs))for(let row of rows){
  const link=row[8]
  if(link)prior26.set(link.join('#'),seasonRating(...link))
 }
 ratingCache.clear()
 for(const source of [REAL,playerYears,careers])for(const key in source)delete source[key]
 data.splice(0,data.length,...season26.groups)
 Object.assign(zones,season26.regional)
 continental.splice(0,continental.length,...season26.cups)
 tiers.clear();atlas.length=0
 data.forEach((l,c)=>l.forEach((v,d)=>{
  if(!v)return
  let z=regions[c][d]
  ;(z?zones[z]:[v]).forEach((names,g)=>names.split('|').forEach(n=>{atlas.push({n,c,d,g,z});tiers.set(n,d)}))
 }))
 for(let [n,rows] of Object.entries(season26.clubs)){
  REAL[n]=rows.map(([name,j,a,apps,g,h,sv,st,link],i)=>{
   const key=n+'#'+i,old=link?.join('#')
   if(link){
    careers[key]=moves[old]||[]
    playerYears[key]=years[old]||[]
    reg26.set(key,[link[0],prior26.get(old)])
   }
   return [name,j,a,apps,g,h,0,0,-1,-1,-1,-1,-1,0,sv,st]
  })
 }
 teamsIndex.splice(0,teamsIndex.length,...Object.keys(REAL))
 active26=true
}
function new26Rating(key,row,d,n){
 const [,j,a,apps,g,h,,, , , , , , ,sv,st]=row,old=reg26.get(key)?.[1]
 const seasonScale=data[6][0].split('|').includes(n)?1:2
 let equivalent=row.slice();for(let i of [3,4,5,14,15])equivalent[i]*=seasonScale
 let current=adjusted(equivalent,d,n)
 if(old==null)return current
 let w=Math.min(.74,.24+apps*.028),trend=Math.round((current-old)*w)
 if(a>=(j===0?35:33))trend=Math.min(-1,trend)
 return Math.max(20,Math.min(96,old+Math.max(-5,Math.min(a<24?8:5,trend))))
}
function sync26(){
 if(!s)return
 if((s.schema||0)>26)throw Error('새 버전이 필요한 저장 기록입니다.')
 s.schema=26;s.baseYear??=2025
 s.reports??=[];s.archive??=[];s.events??=[];s.games??=[];s.h??=[];s.swaps??={}
 s.train??=1;s.academy??=1;s.fame??=10;s.rep??=20
 s.market??=[];s.claim??={};s.news??=[];s.out??=[];s.locks??={};s.counter??={}
 if(s.baseYear===2026)setup26()
 lifeInit();depthCover()
}
function versionPanel(){
 modal(resultClose.replace('경기 결과','업데이트')+'<small>THE OWNER　/　2.6</small><h2>커리어와 업데이트</h2><p>현재 명단 기준 '+s.baseYear+'년 · 진행 시즌 '+s.year+'년</p><p>경기 엔진과 경영 규칙은 기존 커리어에도 적용됩니다. 이전 경기의 평점은 당시 기록을 유지합니다.</p><p>새 커리어는 2026년 12월 명단으로 시작합니다. 새 구단을 확정하면 현재 저장 슬롯을 교체합니다.</p>'+btn('기존 커리어 계속','closePop()','go')+btn('2026 새 커리어 설정','begin26()'))
}
function begin26(){
 if(!confirm('새 커리어 설정 화면으로 이동할까요? 시작을 확정하기 전까지 기존 기록은 유지됩니다.'))return
 closePop();setup26();intro()
 A.insertAdjacentHTML('afterbegin',btn('← 기존 커리어로 돌아가기','location.reload()','dismiss'))
}
function delegationStatus(){
 let minimum=stake()*3,net=s.b-office().bank
 return {ok:!s.end&&!s.fired&&(s.t>=90||net>=minimum),minimum,net}
}
function delegationUI(){
 let {ok,minimum,net}=delegationStatus()
 return '<div class="delegate26"><small>감독 위임 '+(ok?'가능':'잠김')+' · 신뢰 90% 이상 또는 순자금 '+money(minimum)+' 이상<br>현재 신뢰 '+s.t+'% · 순자금 '+money(net)+' (잔액 − 남은 상환액)</small>'+(ok?btn('6경기 위임','askSkip()','delegate')+btn('시즌 전체 위임','askSeason()','delegate'):'')+'</div>'
}
function declining(p){
 let last=p.timeline?.at(-1),old=last&&last[0]===s.year-1?last[2]:null
 if(old==null&&s.baseYear===2026&&s.year===2026)old=reg26.get(refKey(p))?.[1]
 return Math.max(0,(old??p.startOVR??p.r)-p.r)
}
function abroadOK(p){
 return !!p&&s.c<6&&!!windowName()&&declining(p)>=3&&!p.life?.retiring&&!p.life?.hurt&&!p.y&&p.loan==null&&!p.pin&&!p.captain&&s.p.filter(v=>v.p===p.p&&!v.y&&!v.life?.hurt).length>({GK:2,DF:6,MF:6,FW:4})[p.p]
}

function restore(opponents,bin,offset){
 let view=new DataView(bin.buffer);for(let rows of Object.values(past))for(let row of rows)if(row[4]!=null)row[4]=range(row[4]).map(()=>{
 let v=view.getUint32(offset,true);offset+=4;return [[v>>10&31,v>>15&15,row[0]+(v>>19&1)].map(x=>String(x).padStart(2,'0')).join('/'),opponents[v&1023],v>>20&15,v>>24&15,v>>28?'H':'A']})
 if(offset!==bin.length)throw Error('history')
}
let ready=false
const loadHistory=(async()=>{try{restore(opponents,Uint8Array.from(atob(results64),c=>c.charCodeAt(0)),0);ready=true}catch(e){A.innerHTML=head+'<section>기록을 불러오지 못했습니다. 일반판을 최신 브라우저에서 열어 주세요.</section>';return}
s=await Owner.start(key);if(s){try{sync26();view=div();render()}catch(e){console.error(e);A.innerHTML=head+'<section>이 기록을 열 수 없습니다. 최신 페이지를 다시 열어 주세요.</section>'}}else intro()})()
