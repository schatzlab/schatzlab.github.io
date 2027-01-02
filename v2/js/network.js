(() => {
  const $ = id => document.getElementById(id);
  const {papers, people, places} = network;
  const countLabel=(n,word,plural=word+'s')=>n+' '+(n===1?word:plural);
  const me = 'michaelschatz', canvas = $('map'), ctx = canvas.getContext('2d');
  const snapshot = location.search.includes('snapshot');
  if (snapshot) document.body.classList.add('snapshot');
  const views = {World:[0,13,1], 'North America':[-99,40,2.8], Europe:[15,50,4.4],
    Asia:[105,32,2], Oceania:[143,-25,2.8], Africa:[19,1,1.85], 'South America':[-61,-15,1.7]};
  const palette = ['#56e2d6','#ffb545','#f28ca6','#88b6ff','#c7a2ff','#aed970','#ff8059','#ffe99a'];
  const projectColors = {
    'Animal Genomics':'#65d7ff', BioDIGS:'#56e2d6', Cancer:'#ffb545',
    Galaxy:'#88b6ff', GDSCN:'#f28ca6', 'Human Genetics':'#ed85ef',
    Informatics:'#c7a2ff', Microbiome:'#ffe99a', Other:'#b5c6d1',
    Plants:'#aed970', 'T2T/HPRC':'#ff8059'
  };
  function swatchColor(category) {
    if ($('color').value==='Project' && projectColors[category]) return projectColors[category];
    return palette[categories.indexOf(category)%palette.length];
  }
  const unique = values => [...new Set(values)];
  const projects = unique(papers.map(p=>p.project)).sort();
  const years = papers.map(p=>+p.year), min = Math.min(...years), max = Math.max(...years);
  for (const p of projects) $('project').add(new Option(p,p));
  for (let y=min;y<=max;y++) {
    $('start').add(new Option(y,y));
    $('end').add(new Option(y,y,y===max,y===max));
  }
  let centerX=0, centerY=13, scale=1, width, height, unit, nodes=[], links=[], members, works;
  let highlight=false, selected, cluster, hover, drag, timer, categories;
  const el = (tag,text,parent) => {
    const node=document.createElement(tag);
    node.textContent=text;
    parent.append(node);
    return node;
  };
  function category(a) {
    switch ($('color').value) {
      case 'Papers': return a.list.length>=10?'10+':a.list.length>=5?'5–9':a.list.length>=2?'2–4':'1';
      case 'First year': return Math.floor(Math.min(...a.list.map(p=>p.year))/5)*5+'–'+(Math.floor(Math.min(...a.list.map(p=>p.year))/5)*5+4);
      case 'Region': {
        const [,,,x,y]=places[a.place];
        return x < -30 ? (y>12?'North America':'South America') :
          x>110 && y<0?'Oceania':x>43?'Asia':y>36?'Europe':'Africa';
      }
      default: return leading(a.list.map(p=>p.project));
    }
  }
  function leading(values) {
    const count=new Map();
    for (const v of values) count.set(v,(count.get(v)||0)+1);
    return [...count].sort((a,b)=>b[1]-a[1])[0][0];
  }
  function update() {
    const from=+$('start').value, to=+$('end').value, group=$('group').value;
    const valid=p=>p.year<=to && ($('preprints').checked || !p.number.startsWith('P'));
    const history={};
    members=new Map();
    works=papers.filter(p=>valid(p) && p.year>=from && (!$('project').value || p.project===$('project').value));
    for (const p of papers.filter(valid)) {
      for (const [id,i] of Object.entries(p.authors)) {
        if (i && (!history[id] || history[id].year<+p.year)) history[id]={place:i,year:+p.year};
      }
    }
    for (const p of works) {
      for (const id of Object.keys(p.authors)) {
        if (!members.has(id)) members.set(id,{id,...people[id],...history[id],list:[]});
        const a=members.get(id);
        if (to===max && a.currentPlace) {
          a.place=a.currentPlace;
          a.year=null;
        }
        if (a.location && !a.place) a.place=a.location;
        a.list.push(p);
      }
    }
    for (const [id,a] of members) {
      a.candidate=a.list.some(p=>p.candidate===id);
      const display=group==='all' || (group==='frequent' ? a.list.length>=3 :
        a.candidate || a.list.some(p=>p.corresponding.includes(id)) ||
        (group==='faculty' && (a.include || a.corresponding || a.list.some(p=>p.fullByline))));
      if (!display && !a.lab) members.delete(id);
    }
    const mapped=[...members.values()].filter(a=>a.place);
    for (const a of mapped) a.category=category(a);
    categories=$('color').value==='Project'?projects:$('color').value==='Papers'?['1','2–4','5–9','10+']:
      unique(mapped.map(a=>a.category)).sort();
    $('legend').replaceChildren();
    for (const c of categories) {
      if (!mapped.some(a=>a.category===c)) continue;
      const item=el('span',c,$('legend')), swatch=document.createElement('i');
      swatch.style.background=swatchColor(c);
      item.prepend(swatch);
    }
    $('counts').textContent=[countLabel(members.size,'author'),countLabel(unique(mapped.filter(a=>places[a.place][0]).map(a=>a.place)).length,'institution'),
      countLabel(unique(mapped.map(a=>places[a.place][2])).length,'country','countries'),countLabel(works.length,'work')].join('  ·  ');
    highlight=false;selected=cluster=hover=null;
    $('tip').hidden=true;
    layout();
    if (!snapshot) directory();
  }
  function position(x,y) {
    return [width/2+(x-centerX)*unit,height/2-(y-centerY)*unit];
  }
  function layout() {
    width=canvas.clientWidth; height=canvas.clientHeight;
    const ratio=window.devicePixelRatio||1;
    canvas.width=width*ratio; canvas.height=height*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    unit=Math.min(width/360,height/150)*scale;
    const groups=[], index=new Map(), radius=Math.max(6,width/125);
    for (const a of members.values()) {
      if (!a.place) continue;
      const [,,,lon,lat]=places[a.place], [x,y]=position(lon,lat);
      let g=groups.find(g=>Math.hypot(x-g.x,y-g.y)<radius);
      if (!g) {g={x,y,id:groups.length,authors:[],works:new Set()};groups.push(g);}
      g.authors.push(a);
      a.list.forEach(p=>g.works.add(p));
      index.set(a.id,g);
    }
    const edges=new Map();
    for (const p of works) {
      if (!Object.hasOwn(p.authors,me)) continue;
      const set=unique(Object.keys(p.authors).map(id=>index.get(id)).filter(Boolean));

      for (const a of set) for (const b of set) {
        if (a.id>=b.id || ($('edges').value==='direct' && a!==index.get(me) && b!==index.get(me))) continue;
        const key=a.id+'-'+b.id;
        if (!edges.has(key)) edges.set(key,{a,b,count:0});
        edges.get(key).count++;
      }
    }
    nodes=groups.sort((a,b)=>b.works.size-a.works.size);
    for (const g of nodes) {
      g.color=swatchColor(leading(g.authors.map(a=>a.category)));
      g.r=Math.max(2.6,width/365)*(1+Math.log2(g.works.size)*.31);
    }
    links=[...edges.values()];
    draw();
  }
  function draw() {
    ctx.fillStyle='#092c47';ctx.fillRect(0,0,width,height);
    ctx.lineWidth=.55;ctx.strokeStyle='#42657a';ctx.fillStyle='#214863';
    for (const ring of world) {
      ctx.beginPath();
      for (const [x,y] of ring) ctx.lineTo(...position(x,y));
      ctx.closePath();ctx.fill();ctx.stroke();
    }
    const focus=hover || (highlight && nodes.find(g=>g.authors.includes(selected)));
    for (const {a,b,count} of links) {
      const active=focus===a||focus===b;
      if (focus && !active) continue;
      ctx.strokeStyle=active?'#ffda83':'#76e6ef';
      ctx.globalAlpha=active?.74:Math.min(.45,6/Math.sqrt(links.length));
      ctx.lineWidth=Math.max(.55,width/1600)*(1+Math.log2(count)*.56);
      const bend=Math.min(height*.29,Math.hypot(a.x-b.x,a.y-b.y)*.27);
      ctx.beginPath();ctx.moveTo(a.x,a.y);
      ctx.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2-bend,b.x,b.y);ctx.stroke();
    }
    ctx.globalAlpha=1;
    for (const g of nodes) {
      ctx.beginPath();ctx.arc(g.x,g.y,g.r,0,2*Math.PI);
      ctx.fillStyle=g.color;ctx.fill();
      ctx.strokeStyle=g===focus?'white':'#082b48';ctx.lineWidth=g===focus?3:1;ctx.stroke();
    }
  }
  let missingOnly=false;
  $('unlocated').onclick=()=>{
    missingOnly=!missingOnly;
    selected=null;
    directory();
  };
  function directory() {
    const q=$('search').value.toLowerCase();
    const matches=(cluster||[...members.values()]).filter(a=>
      [a.name,...(places[a.place]||[])].join(' ').toLowerCase().includes(q)).sort((a,b)=>b.list.length-a.list.length);
    const missing=matches.filter(a=>!a.place);
    const items=missingOnly?missing:matches;
    $('peopleCount').textContent=missingOnly?missing.length+' without a location':countLabel(matches.length,'person','people');
    $('unlocated').textContent=missingOnly?'Show all '+matches.length:missing.length+' without a location';
    $('unlocated').disabled=!missingOnly && !missing.length;
    $('names').replaceChildren();
    $('names').scrollTop=0;
    if (cluster) el('button','Show all locations',$('names')).onclick=()=>{cluster=null;directory();};
    for (const a of items) {
      const button=el('button',a.name+' · '+a.list.length,$('names'));
      el('span',a.place?(places[a.place][0] || places[a.place][1]):'Location unavailable',button);
      button.onclick=()=>show(a);
    }
    show(items.includes(selected)?selected:items[0],Boolean(cluster || q));
  }
  function show(a,active=true) {
    highlight=active;
    selected=a;
    const panel=$('details');
    panel.replaceChildren();
    panel.scrollTop=0;
    if (!a) {panel.textContent='No matches. Try a different year or author group.';draw();return;}
    el('h3',a.name,panel);
    if (a.place) el('p',places[a.place].slice(0,3).filter(Boolean).join(', ')+(a.year?' · '+a.year:''),panel);
    const peers=unique(a.list.filter(p=>Object.hasOwn(p.authors,me)).flatMap(p=>Object.keys(p.authors))).filter(id=>id!==a.id && members.has(id));
    if (peers.length) {
      const list=el('details','',panel);
      el('summary',countLabel(peers.length,'coauthor')+' in this view',list);
      for (const id of peers) el('button',people[id].name,list).onclick=()=>show(members.get(id));
    }
    for (const p of a.list) {
      const row=el('p',p.year+' · '+(p.number.startsWith('P')?'Preprint · ':''),panel);
      el('a',p.title,row).href=p.pmid?'https://pubmed.ncbi.nlm.nih.gov/'+p.pmid+'/':p.url;
    }
    draw();
  }
  function view() {
    [centerX,centerY,scale]=views[$('region').value];
    layout();
  }
  function zoom(factor) {
    scale=Math.max(1,Math.min(80,scale*factor));
    if(scale===1) {centerX=0;centerY=13;}
    layout();
  }
  $('plus').onclick=()=>zoom(1.6);
  $('minus').onclick=()=>zoom(1/1.6);
  const hit=e=>nodes.find(g=>Math.hypot(g.x-e.offsetX,g.y-e.offsetY)<g.r+4);
  canvas.onpointerdown=e=>{
    drag={x:e.clientX,y:e.clientY,cx:centerX,cy:centerY};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if (drag) {
      centerX=drag.cx-(e.clientX-drag.x)/unit;
      centerY=drag.cy+(e.clientY-drag.y)/unit;
      hover=null;$('tip').hidden=true;
      layout();return;
    }
    const g=hit(e);
    if(g===hover)return;
    hover=g;draw();
    canvas.style.cursor=g?'pointer':'grab';
    $('tip').hidden=!g;
    if(g) {
      $('tip').textContent=g.authors[0].name+(g.authors.length>1?' + '+(g.authors.length-1):'')+' · '+places[g.authors[0].place][1]+' · '+countLabel(g.works.size,'work');
      $('tip').style.left=Math.max(0,Math.min(g.x,width-$('tip').offsetWidth))+'px';
      $('tip').style.top=Math.max(0,g.y-48)+'px';
    }
  };
  canvas.onpointerup=e=>{
    const g=hit(e);
    if(drag && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) {
      missingOnly=false;
      cluster=g?.authors;
      selected=null;$('search').value='';directory();
      if(g) $('summary').scrollIntoView({block:'nearest'});
    }
    drag=null;
  };
  canvas.onpointercancel=()=>{drag=null;};
  canvas.onpointerleave=()=>{hover=null;$('tip').hidden=true;draw();};
  $('search').oninput=()=>{cluster=null;directory();};
  function stop(){clearInterval(timer);timer=null;$('play').textContent='▶ Play';}
  $('play').onclick=()=>{
    if(timer){stop();return;}
    if(+$('end').value===max) $('end').value=$('start').value;
    update();
    $('play').textContent='Pause';
    timer=setInterval(()=>{
      if(+$('end').value<max) $('end').value=+$('end').value+1;
      update();
      if(+$('end').value===max)stop();
    },950);
  };
  $('filters').onchange=e=>{
    stop();
    if(e.target.id==='group') missingOnly=false;
    if(e.target.id==='region'){view();return;}
    if(+$('start').value>+$('end').value) $(e.target.id==='start'?'end':'start').value=e.target.value;
    update();
  };
  $('filters').onreset=()=>{missingOnly=false;stop();setTimeout(()=>{$('search').value='';update();view();},0);};
  window.addEventListener('resize',layout);
  update();
  if(snapshot) {
    document.body.textContent=canvas.toDataURL('image/webp',.96);
  }
})();
