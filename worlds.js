/* MineLetras World: shared profile, isolated staging origin. */
const worldModes=[
{id:'adventure',name:'Aventura',icon:'⚔️',desc:'Explore os três biomas',entity:'creeper',color:'#65a84d'},
{id:'build',name:'Construção',icon:'🧱',desc:'Monte uma casa bloco a bloco',entity:'wooden_door',color:'#c59862'},
{id:'mine',name:'Mineração',icon:'⛏️',desc:'Descubra seis tesouros',entity:'diamond_ore',color:'#8099af'},
{id:'pets',name:'Pets',icon:'🐾',desc:'Alimente seus amiguinhos',entity:'wolf',color:'#79b75c'},
{id:'dragon',name:'Dragões',icon:'🐉',desc:'Ajude um dragão a crescer',entity:'ender_dragon',color:'#a18bd0'},
{id:'music',name:'Música',icon:'🎵',desc:'Descubra sons e notas',entity:'treasure_chest',color:'#f3ba75'},
{id:'airport',name:'Aeroporto',icon:'✈️',desc:'Prepare o avião para decolar',entity:'iron_door',color:'#83bddd'}];
const miniWords={build:['CASA','PORTA','VIDRO','MADEIRA','TELHADO','JANELA'],mine:['PEDRA','OURO','FERRO','DIAMANTE','BLOCO','TESOURO'],pets:['GATO','PATO','VACA','SAPO','COELHO','CACHORRO'],dragon:['OVO','ASA','FOGO','LUA','ESTRELA','DRAGÃO'],music:['SOM','NOTA','RITMO','PIANO','FLAUTA','CANTO'],airport:['ASA','AVIÃO','PISTA','MALA','NUVEM','VIAGEM']};

const miniIcons={CASA:'🏠',PORTA:'🚪',VIDRO:'🪟',MADEIRA:'🪵',TELHADO:'🏡',JANELA:'🪟',PEDRA:'🪨',OURO:'🪙',FERRO:'⚙️',DIAMANTE:'💎',BLOCO:'🧱',TESOURO:'🎁',GATO:'🐱',PATO:'🦆',VACA:'🐄',SAPO:'🐸',COELHO:'🐇',CACHORRO:'🐶',OVO:'🥚',ASA:'🪽',FOGO:'🔥',LUA:'🌙',ESTRELA:'⭐',DRAGÃO:'🐉',SOM:'🔊',NOTA:'🎵',RITMO:'🥁',PIANO:'🎹',FLAUTA:'🪈',CANTO:'🎤','AVIÃO':'✈️',PISTA:'🛬',MALA:'🧳',NUVEM:'☁️',VIAGEM:'🌍'};
let mini=null;
function worldMenu(){if(typeof runEpoch!=='undefined')runEpoch++;clearIdleTimer();game.state='MAP_SELECT';try{window.speechSynthesis?.cancel()}catch(e){}mini=null;document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));document.getElementById('world-menu').classList.add('active');renderWorldMenu()}
function renderWorldMenu(){document.getElementById('world-grid').innerHTML=worldModes.map(m=>'<button class="world-card" onclick="selectWorld(\''+m.id+'\')">'+worldArt(m.id,3)+'<strong>'+m.icon+' '+m.name+'</strong><small>'+m.desc+'</small><small>▶ Jogar</small></button>').join('')+'<div style="color:white;font-weight:800">⭐ '+profile.stars+' estrelas compartilhadas</div><button class="mc-btn gold" onclick="openCreatureAlbum()">Minha coleção de criaturas</button><button class="mc-btn green" onclick="openMyWorld()">Meu mundo &amp; inventário</button>'}
function selectWorld(id){if(id==='adventure'){document.getElementById('world-menu').classList.remove('active');document.getElementById('screen-home').classList.add('active');renderHome();return}if(!miniWords[id])return;mini=resumeMini(id)||{id,step:0,cursor:0,errors:0,done:false,feedback:'Toque nas letras para completar.',actionReady:false,project:0,freeBlocks:[]};document.getElementById('world-menu').classList.remove('active');document.getElementById('mini-world').classList.add('active');renderMini();AudioEngine.speak(miniWords[id][mini.step])}
/* V0.5 shared pixel-art stage: existing Adventure sprites, palette and motion classes. */
function worldArt(id,n,cursor=0,length=1){
 const mode=worldModes.find(x=>x.id===id),cave=id==='mine',end=id==='dragon',ratio=Math.max(0,Math.min(1,cursor/Math.max(1,length)));
 const rect=(x,y,w,h,c,s='#334155')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width=".5"/>';
 const sprite=(svg,x,y,w,h,cls='')=>'<g transform="translate('+x+' '+y+')"><svg class="'+cls+'" width="'+w+'" height="'+h+'" viewBox="0 0 100 100">'+svg.replace(/<svg\b[^>]*>/,m=>m.replace(/width="100%"/,'width="100"').replace(/height="100%"/,'height="100"'))+'</svg></g>';
 let a='<svg viewBox="0 0 320 170" role="img" aria-label="'+mode.name+' em pixel art"><rect width="320" height="170" fill="'+(cave?'#334155':end?'#581C87':'#8FD3FE')+'"/>';
 a+='<path d="M0 125V70H40V90H80V55H120V100H170V62H215V85H260V50H320V170H0Z" fill="'+(cave?'#475569':end?'#7C3AED':'#7AC74F')+'"/>';
 for(let i=0;i<16;i++){a+=rect(i*20,143,20,27,cave?'#334155':end?'#C4B5FD':'#8B5A2B')+rect(i*20,135,20,8,cave?'#64748B':end?'#DDD6FE':'#5D9B3C');}
 for(let i=0;i<3;i++)a+=rect(25+i*110,15+i%2*10,35,8,cave?'#64748B':end?'#A78BFA':'#E0F2FE','none');
 const player=typeof getAvatarSVG==='function'?getAvatarSVG(profile.armor||'leather'):'<svg viewBox="0 0 10 10"><rect width="10" height="10" fill="#A87544"/></svg>';
 const entity=(key,state='closed',r=0)=>typeof getEntitySVG==='function'?getEntitySVG(key,state,r):player;
 const pet=key=>typeof getPetSVG==='function'?getPetSVG(key):player;
 a+=sprite(player,10,71,64,64,'mini-actor anim-walk');if(profile.pet&&profile.pet!=='none')a+=sprite(pet(profile.pet),58,106,28,28,'mini-actor anim-float');
 if(id==='build'){
  const blocks=[[102,109],[139,109],[176,109],[102,73],[139,73],[176,73]];
  blocks.forEach(([x,y],i)=>{const used=mini?.id===id?mini.freeBlocks.includes(i):i<n;a+=rect(x,y,36,26,used?i===4?'#38BDF8':'#A87544':'#D6E2CE');if(used)a+=rect(x+2,y+3,31,4,'#E3B57A','none')});
  if(n<6&&ratio>0){const [x,y]=blocks[n];a+=rect(x,y+26*(1-ratio),36,26*ratio,'#A87544')}
  if(n===6){a+=rect(95,57,124,16,'#7B522D');a+=sprite(entity('wooden_door','open'),140,101,25,34)}
 }else if(id==='mine'){
  for(let i=0;i<6;i++){const x=89+i%3*65,y=38+Math.floor(i/3)*48;a+=sprite(entity((mini?.id===id?mini.freeBlocks.includes(i):i<n)?'treasure_chest':'diamond_ore',(mini?.id===id?mini.freeBlocks.includes(i):i<n)?'open':'closed'),x,y,58,46,i===n?'mini-actor anim-float':'');if(i===n&&ratio>0)a+='<path d="M'+(x+8)+' '+(y+5)+'l18 16 -8 12 16 10" stroke="#1E293B" stroke-width="'+(1+ratio*3)+'" fill="none"/>'}
 }else if(id==='pets'){
  const keys=['cat','wolf','sheep','cat','wolf','sheep'];for(let i=0;i<6;i++){const x=90+i%3*70,y=40+Math.floor(i/3)*49;a+='<g opacity="'+(i<=n?1:.35)+'">'+sprite(pet(keys[i]),x,y,49,49,i===n?'mini-actor anim-float':'')+'</g>'}
  if(ratio>0)a+='<text x="240" y="26" font-size="18" fill="#F59E0B">♥</text>';
 }else if(id==='dragon'){
  if(n<2){a+=rect(166,83,39,49,'#DDD6FE');a+=rect(175,91,9,10,'#7C3AED');if(n||ratio)a+='<path d="M181 83l-8 14 15 9 -9 16" stroke="#4C1D95" stroke-width="3" fill="none"/>'}
  else a+=sprite(entity('ender_dragon'),100,32,110+n*13,100,'mini-actor anim-float');
 }else if(id==='music'){
  const colors=['#F59E0B','#38BDF8','#7AC74F','#A78BFA','#FB923C','#F472B6'];for(let i=0;i<6;i++){const x=90+i*35,y=112-i*8;a+=rect(x,y,30,24,i<n||i===n&&ratio?'#'+colors[i].slice(1):'#A87544');a+=rect(x+3,y+3,24,5,'#FDE68A','none');a+='<text x="'+(x+15)+'" y="'+(y+19)+'" text-anchor="middle" font-size="17" fill="#1E293B">♪</text>'}
 }else if(id==='airport'){
  a+=rect(76,117,244,18,'#64748B');a+='<path d="M80 126H318" stroke="#F8FAFC" stroke-dasharray="12 8" stroke-width="2"/>';
  const x=85+n*19+ratio*12,y=92-Math.max(0,n-3)*17;
  a+='<g transform="translate('+x+' '+y+')">'+rect(0,8,65,15,'#F8FAFC')+rect(8,0,15,10,'#38BDF8')+rect(22,18,25,9,'#CBD5E1')+rect(45,11,10,6,'#38BDF8')+rect(7,23,7,6,'#334155')+rect(48,23,7,6,'#334155')+'</g>';
 }else a+=sprite(entity('creeper'),195,48,82,85,'mini-actor anim-float');
 if(n===6)a+=sprite(entity('treasure_chest','open'),245,90,44,44,'mini-actor anim-float');
 return a+'</svg>';
}
function miniToggleCalm(){profile.settings.reducedMotion=!profile.settings.reducedMotion;saveProfile();if(typeof applyGlobalSensoryClasses==='function')applyGlobalSensoryClasses();renderMini()}
function miniProgress(m){return '<div class="mini-progress" aria-label="'+m.step+' de 6 concluídos">'+Array.from({length:6},(_,i)=>'<span class="progress-node '+(i<m.step?'done':i===m.step?'current':'')+'" '+(i===m.step?'aria-current="step"':'')+'>'+(i<m.step?'✓':i+1)+'</span>').join('')+'</div>'}
function miniBurst(){if(profile.settings?.reducedMotion)return;const stage=document.getElementById('mini-stage');if(!stage||!stage.animate)return;stage.animate([{opacity:.75,transform:'scale(.99)'},{opacity:1,transform:'scale(1)'}],{duration:260});}
function renderMini(){if(!mini)return;saveMiniSession();const m=mini,words=miniWords[m.id],word=words[m.step]||'',name=worldModes.find(x=>x.id===m.id).name;document.getElementById('mini-name').textContent=name+' • '+m.step+'/'+words.length;document.getElementById('mini-stars').textContent='⭐ '+profile.stars;document.getElementById('mini-stage').innerHTML=worldArt(m.id,m.step,m.cursor,word.length)+(m.id==='build'||m.id==='mine'?miniBoard(m):'');const q=document.getElementById('mini-question'),k=document.getElementById('mini-keys');if(m.step===words.length){q.innerHTML='<h2>🏆 Parabéns, Giovana!</h2><p>Você completou '+name+'!</p>';k.innerHTML='<button class="mc-btn green" onclick="restartMini()">Jogar de novo</button><button class="mc-btn" onclick="worldMenu()">Outros mundos</button>';return}q.innerHTML=miniProgress(m)+'<h2>'+miniIcons[word]+' Qual é a palavra?</h2><div class="mini-letters">'+[...word].map((c,i)=>'<span class="mini-letter '+(i===m.cursor?'current':'')+'">'+(i<m.cursor?c:'<span style="opacity:.3">'+c+'</span>')+'</span>').join('')+'</div><div class="mini-actions"><button class="mc-btn" onclick="AudioEngine.speak(miniWords[mini.id][mini.step])">🔊 Ouvir</button><button class="mc-btn" onclick="miniHint()">💡 Dica</button></div><p role="status">'+m.feedback+'</p>';if(m.actionReady){k.innerHTML=['pets','dragon'].includes(m.id)?creatureActions(m):['music','airport'].includes(m.id)?missionActions(m):miniActionButtons(m);return}const keys=[...new Set([...normalizeWord(word),'M','S','T','A','P'])].slice(0,new Set(normalizeWord(word)).size+3).sort();k.innerHTML=keys.map(c=>'<button class="mc-btn '+(m.hint===c?'gold':'')+'" onclick="miniInput(\''+c+'\')">'+c+'</button>').join('')}
function miniHint(){if(!mini||mini.step>=6||mini.actionReady)return;mini.hint=normalizeChar(miniWords[mini.id][mini.step][mini.cursor]);mini.feedback='Veja a letra iluminada!';AudioEngine.speak(mini.hint);renderMini()}
function miniInput(c){if(!mini||mini.done||mini.step>=6||mini.actionReady)return;const m=mini,w=miniWords[m.id][m.step];if(!isLetterMatch(c,w[m.cursor],true)){m.errors++;m.feedback='Tudo bem, tente outra letra.';if(m.errors>=2)miniHint();else renderMini();return}m.cursor++;m.errors=0;m.hint=null;m.feedback='Muito bem!';AudioEngine.sfxCorrectLetter(m.cursor);if(m.cursor===w.length){if(['build','mine','pets','dragon','music','airport'].includes(m.id)){m.actionReady=true;m.feedback={build:'Escolha onde encaixar o bloco!',mine:'Toque no minério para quebrá-lo!',pets:'Cuide do seu novo amigo!',dragon:'Ajude seu dragão a crescer!',music:'Toque a nota iluminada!',airport:'Complete a missão de voo!'}[m.id];}else miniReward(m)}renderMini()}
window.addEventListener('keydown',e=>{if(mini&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^\p{L}$/u.test(e.key)){e.preventDefault();miniInput(e.key.toUpperCase())}});
/* V0.6: a distinct tactile action follows each word in construction/mining. */
function miniReward(m){m.step++;m.cursor=0;m.errors=0;m.actionReady=false;profile.stars++;profile.xp+=15;recordWorldReward(m);saveProfile();AudioEngine.sfxWin();m.feedback='Você ganhou uma estrela!';if(m.id==='music')AudioEngine.playTone([262,294,330,349,392,440][m.step-1],.35)}
function miniBoard(m){const building=m.id==='build',filled=m.freeBlocks||[];return '<div class="mini-board" aria-label="'+(building?'Área de construção':'Blocos de mineração')+'">'+Array.from({length:6},(_,i)=>{const used=filled.includes(i),next=m.actionReady&&!used;return '<button class="mc-btn mini-tile '+(used?'filled':next?'ready':'')+'" '+(!next?'disabled':'')+' onclick="miniAction('+i+')" aria-label="'+(building?'Posição ':'Minério ')+(i+1)+(used?', concluído':'')+'">'+(used?building?'▦':'◆':building?'＋':'▧')+'</button>'}).join('')+'</div>'}
function miniActionButtons(m){return '<strong role="status">'+(m.id==='build'?'Escolha uma posição livre na construção acima.':'Escolha um bloco livre na caverna acima.')+'</strong><button class="mc-btn gold" onclick="miniAction([0,1,2,3,4,5].find(i=>!mini.freeBlocks.includes(i)))">'+(m.id==='build'?'Encaixar próximo bloco':'⛏ Quebrar próximo bloco')+'</button>'}
function miniAction(i){const m=mini;if(!m||!m.actionReady||!Number.isInteger(i)||i<0||i>=6||m.freeBlocks.includes(i))return;m.freeBlocks.push(i);miniReward(m);renderMini();miniBurst()}

/* V0.7 — persistent collection, gentle care actions, no decay. */
const creatureCatalog=[{id:'cat',name:'Gatinho',type:'pet'},{id:'wolf',name:'Lobinho',type:'pet'},{id:'sheep',name:'Ovelhinha',type:'pet'},{id:'dragon',name:'Dragão do End',type:'dragon'}];
function creatureData(){if(!profile.creatures||typeof profile.creatures!=='object')profile.creatures={};return profile.creatures}
function creatureActions(m){const pet=m.id==='pets';return '<button class="mc-btn green" onclick="careCreature()">'+(pet?['Alimentar','Fazer carinho','Brincar'][m.step%3]:['Aquecer ovo','Ajudar a nascer','Alimentar','Treinar asas','Brincar','Voar juntos'][m.step])+'</button>'}
function careCreature(){const m=mini;if(!m||!m.actionReady||!['pets','dragon'].includes(m.id)||m.step>=6)return;const id=m.id==='dragon'?'dragon':['cat','wolf','sheep'][m.step%3],data=creatureData(),old=data[id]||{care:0,color:'original'};data[id]={...old,care:Math.min(999,(Number(old.care)||0)+1)};miniReward(m);m.feedback='Seu amigo ficou feliz!';renderMini();miniBurst()}
function openCreatureAlbum(){const el=document.getElementById('creature-album');if(!el)return;el.hidden=false;renderCreatureAlbum()}
function closeCreatureAlbum(){const el=document.getElementById('creature-album');if(el)el.hidden=true;renderWorldMenu()}
function renderCreatureAlbum(){const el=document.getElementById('creature-list');if(!el)return;const data=creatureData();el.innerHTML=creatureCatalog.map(c=>{const d=data[c.id],art=c.type==='dragon'?getEntitySVG('ender_dragon'):getPetSVG(c.id);return '<article class="creature-card"><div class="creature-art '+(d?.color==='magic'?'magic':'')+'" style="opacity:'+(d?1:.35)+'">'+art+'</div><strong>'+c.name+'</strong><small>'+(d?'Carinhos: '+d.care:'Descubra jogando!')+'</small>'+(d?'<button class="mc-btn purple" onclick="colorCreature(\''+c.id+'\')">Trocar cor</button>':'')+'</article>'}).join('')}
function colorCreature(id){if(!creatureCatalog.some(c=>c.id===id))return;const d=creatureData()[id];if(!d)return;d.color=d.color==='magic'?'original':'magic';saveProfile();renderCreatureAlbum()}

/* V0.8: musical notes and flight missions, with replayable sound. */
const noteNames=['DÓ','RÉ','MI','FÁ','SOL','LÁ'],noteFreq=[262,294,330,349,392,440];
const flightTasks=['Verificar asas','Preparar avião','Liberar pista','Guardar bagagem','Decolar','Pousar no destino'];
function noteSound(i){if(!Number.isInteger(i)||i<0||i>=6)return;AudioEngine.playTone(noteFreq[i],.35)}
function missionActions(m){if(m.id==='music')return '<div class="note-grid">'+noteNames.map((n,i)=>'<button class="mc-btn '+(i===m.step?'gold':'blue')+'" onclick="musicAction('+i+')">'+n+'</button>').join('')+'</div><button class="mc-btn" onclick="noteSound(mini.step)">Ouvir nota</button>';return '<button class="mc-btn green" onclick="flightAction()">'+flightTasks[m.step]+'</button>'}
function musicAction(i){const m=mini;if(!m||m.id!=='music'||!m.actionReady)return;noteSound(i);if(i!==m.step){m.feedback='Experimente a nota dourada!';renderMini();return}miniReward(m);renderMini();miniBurst()}
function flightAction(){const m=mini;if(!m||m.id!=='airport'||!m.actionReady)return;miniReward(m);renderMini();miniBurst()}

/* V0.9 — connected rewards, V1.0 — personal world and save/resume. */
function worldData(){if(!profile.worldData||typeof profile.worldData!=='object')profile.worldData={};const d=profile.worldData;d.items??={};d.completed??={};d.projects??={};d.sessions??={};return d}
const resourceNames={wood:'Madeira',gem:'Cristais',food:'Ração',magic:'Magia',note:'Notas',ticket:'Passagens'};
const worldResources={build:'wood',mine:'gem',pets:'food',dragon:'magic',music:'note',airport:'ticket'};
function recordWorldReward(m){const d=worldData(),key=worldResources[m.id];if(key)d.items[key]=(d.items[key]||0)+1;if(m.step===6)d.completed[m.id]=(d.completed[m.id]||0)+1}
const personalProjects=[{id:'house',name:'Casa de madeira',cost:{wood:3,gem:1},entity:'wooden_door'},{id:'garden',name:'Jardim dos pets',cost:{wood:2,food:2},entity:'creeper'},{id:'tower',name:'Torre mágica',cost:{gem:3,magic:2},entity:'ender_dragon'},{id:'stage',name:'Palco musical',cost:{wood:2,note:2},entity:'treasure_chest'},{id:'hangar',name:'Hangar',cost:{gem:2,ticket:2},entity:'broken_bridge'}];
function projectCost(p){return Object.entries(p.cost).map(([k,n])=>n+' '+resourceNames[k]).join(' + ')}
function buildProject(id){const d=worldData(),p=personalProjects.find(x=>x.id===id);if(!p||d.projects[id]||!Object.entries(p.cost).every(([k,n])=>(d.items[k]||0)>=n))return false;for(const [k,n] of Object.entries(p.cost))d.items[k]-=n;d.projects[id]=true;saveProfile();renderMyWorld();return true}
function openMyWorld(){const el=document.getElementById('my-world');if(!el)return;el.hidden=false;renderMyWorld()}
function closeMyWorld(){const el=document.getElementById('my-world');if(el)el.hidden=true;renderWorldMenu()}
function renderMyWorld(){const d=worldData(),el=document.getElementById('my-world-content');if(!el)return;el.innerHTML='<h2>Meu inventário</h2><div class="resource-grid">'+Object.entries(resourceNames).map(([k,n])=>'<div class="stat-pill">'+n+': '+(d.items[k]||0)+'</div>').join('')+'</div><h2>Minha vila</h2><div class="project-grid">'+personalProjects.map(p=>'<article class="creature-card"><div class="creature-art" style="opacity:'+(d.projects[p.id]?1:.45)+'">'+getEntitySVG(p.entity)+'</div><strong>'+p.name+'</strong><small>'+projectCost(p)+'</small><button class="mc-btn green" '+(d.projects[p.id]||!Object.entries(p.cost).every(([k,n])=>(d.items[k]||0)>=n)?'disabled':'')+' onclick="buildProject(\''+p.id+'\')">'+(d.projects[p.id]?'Construído':'Construir')+'</button></article>').join('')+'</div><h2>Minhas conquistas</h2>'+worldModes.filter(m=>worldResources[m.id]).map(m=>'<p>'+m.name+': '+(d.completed[m.id]||0)+' aventuras completas</p>').join('')}
function saveMiniSession(){if(!mini)return;const d=worldData();if(mini.step>=6)delete d.sessions[mini.id];else d.sessions[mini.id]=JSON.parse(JSON.stringify(mini));saveProfile()}
function resumeMini(id){const d=worldData(),saved=d.sessions[id];if(!saved||saved.id!==id||!Number.isInteger(saved.step)||saved.step<0||saved.step>=6)return null;return {...saved,freeBlocks:Array.isArray(saved.freeBlocks)?saved.freeBlocks:[]}}
function restartMini(){if(!mini)return;const id=mini.id;delete worldData().sessions[id];mini=null;saveProfile();selectWorld(id)}
renderWorldMenu();
