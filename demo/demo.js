'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const data = window.AZUR_DEMO;
  if (!data?.samples?.length) {
    $('#content').textContent = '未能载入演示数据，请刷新页面。サンプルを読み込めませんでした。ページを再読み込みしてください。';
    return;
  }
  const paths = {
    home:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
    analysis:'M2 21h20M5 17v-5m5 5V8m5 9v-6m5 6V4',
    plan:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4M9 15l2 2 4-4',
    poster:'M3 5q0-2 2-2h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2ZM3 17l6-6 5 5 2-2 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
    about:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 11v5m0-9v.4',
    moon:'M21 13.1A9.3 9.3 0 0 1 10.9 3a9.3 9.3 0 1 0 10.1 10.1Z',
    sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
    sparkle:'M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10ZM19 2v6m-3-3h6',
    next:'M9 5l7 7-7 7', prev:'M15 5l-7 7 7 7', close:'M5 5l14 14M5 19 19 5',
    gem:'M2 9l5-6h10l5 6-10 12L2 9h20M12 3 8 9l4 12 4-12-4-6',
    star:'m12 2 3 6.4 7 .9-5.1 5.1 1.2 7-6.1-3.3-6.1 3.3 1.2-7L2 9.3l7-.9Z',
    ticket:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4ZM14 8v1m0 3v1m0 3v1',
    down:'M4 15v5h16v-5m-8 0V3M7 10l5 5 5-5', jump:'M4 12h15m-6-6 6 6-6 6',
  };
  const icon = (key,size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
  const esc = value => String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const num = n => n.toLocaleString('en-US');
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang')==='ja'?'ja':'cn';
  const t = (cn,ja) => lang==='ja'?ja:cn;
  const unit = () => t('抽','回');
  let theme = matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  let sample = data.samples.find(v=>v.id==='typical')||data.samples[0];
  const kinds = {low:['欧皇','強運'], typical:['平民','平均派'],high:['非酋','苦戦']};
  const name = v => t(...kinds[v.id]);
  const pages = {home:['首页','ホーム'],analysis:['分析','分析'],plan:['规划','計画'],poster:['海报','画像']};
  let page='home', pool=2, view='gold', offset=0, mode='summary';
  const hard = sample.plan.guarantee;
  let funds=Math.ceil(sample.pulls/50)*50, reserve=0;
  const moods = new Image();
  moods.src='moods.png';
  const count = n => `<b class="num">${num(n)}</b> ${unit()}`;
  const tag = (key,id,text,active,extra='')=>`<button type="button" data-${key}="${id}" aria-pressed="${active}" ${extra}>${text}</button>`;
  const each = (list,fn) => list.map(fn).join('');
  const sName = i => esc(sample.banners[i].name[lang]);
  function portrait(r) {
    return `<span class="mood" aria-hidden="true" style="background-position:${(r.faceIndex%3)*50}% ${Math.floor(r.faceIndex/3)*100}%"></span>`;
  }
  // Original geometric crests for the two sets. No remote portraits.
  function tile(i,large=false) {
    const blades='<path d="M16 47 48 10q2 12-7 20L24 43l-2-2-6 9-4-4 8-6M16 32l15 13-3 3L13 35Z"/><path d="M51 34q-1 10-14 16 17 2 14-16M25 18l-2 5-2-5-5-2 5-2 2-5 2 5 5 2Z"/>';
    const flower=Array.from({length:5},(_,i)=>`<path transform="rotate(${72*i} 32 32)" d="M32 30Q16 16 29 8l3 3 3-3Q48 16 32 30Z"/>`).join('')+'<circle cx="32" cy="32" r="3"/>';
    return `<span class="tile set${i} ${large?'large':''}" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor">${i<2?flower:blades}</svg></span>`;
  }
  const shortType = i=>i%2?t('限定灵子','限定アニマ'):t('限定角色','限定キャラ');
  const itemTitle = (i,meta)=>`<span class="label">${tile(i)}<span><b>${sName(i)}</b><small>${meta}</small></span></span>`;
  const progress = (value,cap,mark=0) => `<span class="track"><i style="width:${Math.min(100,100*value/cap)}%"></i>${mark?`<em style="left:${100*mark/cap}%"></em>`:''}</span>`;
  function chrome() {
    document.documentElement.lang=t('zh-CN','ja');
    document.documentElement.dataset.theme=theme;
    document.title=t('星原观测所 · 互动演示','星原観測所 · 体験版');
    const logo=`<img class="icon" alt="" src="icon.png">`;
    $('#rail').innerHTML=`${logo}<nav aria-label="${t('页面','メニュー')}">${each(Object.keys(pages),id=>tag('page',id,icon(id,22)+t(...pages[id]),id===page))}</nav>
      <button class="more" data-info>${icon('about',20)}${t('说明','説明')}</button>`;
    const msg=theme==='dark'?t('浅色模式','ライトモード'):t('深色模式','ダークモード');
    $('#tools').innerHTML=`<div class="brand">${logo}<h1><span class="desktop">${t(...pages[page])}</span><span class="mobile">${t('星原观测所','星原観測所')}</span></h1>
      <button class="status" data-info>${t('模拟档案','デモ記録')}${icon('about',14)}</button></div>
      <div class="settings"><div class="switch langs">${tag('lang','cn','简中',lang==='cn','lang="zh-CN"')}${tag('lang','ja','日本語',lang==='ja','lang="ja"')}</div>
      <button class="square" id="theme" title="${msg}" aria-label="${msg}">${icon(theme==='dark'?'sun':'moon')}</button></div>`;
    $('#scenarios').innerHTML=`<div class="intro">
        <div class="headline"><span>${t('两期各达成','2人とも')} <strong>6 + 5</strong></span><span class="tagline">${t('限定角色与专属灵子','限定キャラとモチーフアニマ')}</span></div>
        <div class="summary-number"><span>${t('共','計')}</span> <strong class="num" id="total">${num(sample.pulls)}</strong> ${unit()}</div>
      </div><div class="switch choices" role="group" aria-label="${t('切换模拟档案','サンプルを選ぶ')}">
        ${each(data.samples,v=>tag('sample',v.id,`<strong>${name(v)}</strong><small>${num(v.pulls)} ${unit()}</small>`,sample===v))}</div>`;
  }
  function setCard(i) {
    const c=sample.banners[i],a=sample.banners[i+1],total=c.pulls+a.pulls;
    return `<button class="card set action" data-open="${i}">
      <span class="topline"><span>${sName(i)} <small>＋ ${sName(i+1)}</small></span>${icon('next',17)}</span>
      <span class="collected">${t('角色 6 弦 · 专属灵子技能 5 级','キャラ完凸 · アニマスキル Lv.5')}</span>
      <span class="pair-result"><span>${count(total)}</span><span class="pair-badge">${tile(i,true)}${tile(i+1)}</span></span>
      <span class="pair-details">${each([c,a],(b,j)=>`<span>
        <span class="rline"><span>${shortType(i+j)} × ${b.copies}</span><b>${b.pulls} ${unit()}</b></span>
        ${progress(b.pulls,b.copies*b.cap)}</span>`)}</span>
      <span class="pair-caption"><span>${t('每个五星平均','★5 平均')} <b>${(total/(c.copies+a.copies)).toFixed(1)} ${unit()}</b></span>
      <span class="link">${t('查看出金','★5 履歴')}${icon('next',14)}</span></span>
      </button>`;
  }
  function insight(r,caption) {
    return `<div class="review"><div class="face">${portrait(r)}<div><small>${caption}</small><strong>${esc(r[lang])}</strong></div></div>
      ${r.detail?.[lang]?`<p>${esc(r.detail[lang])}</p>`:''}</div>`;
  }
  function metric(glyph,title,value) {
    return `<div class="metric"><i class="badge ${glyph}">${icon(glyph,19)}</i><div><small>${title}</small><b class="num">${value}</b></div></div>`;
  }
  function home() {
    const s=sample;
    const last=s.banners.flatMap((b,i)=>b.records.map(r=>({...r,i}))).reverse().slice(0,4);
    return `<div class="grid">${setCard(2)}${setCard(0)}</div>
      <div class="card metrics">
      ${metric('star',t('五星合计','★5 合計'),s.golds)}
      ${metric('ticket',t('每个五星平均','★5 平均'),s.mean.toFixed(1)+' '+unit())}
      ${metric('gem',t('折合秘虹晶','秘虹晶換算'),num(s.crystals))}
      ${metric('sparkle',t('比全保底节省','全て天井より節約'),num(hard-s.pulls)+' '+unit())}
      </div>
      <div class="grid bottom">
      <section class="card verdict">${insight(s.review,t('两期综合评价','2期分の引き運'))}
        <div class="section-end"><button data-info class="link">${t('模拟怎么算？','計算方法')}${icon('about',16)}</button>
        <button data-goto="poster" class="soft">${icon('poster',16)}${t('生成海报','画像を作る')}</button></div>
      </section>
      <section class="card recent"><div class="section-title"><h2>${t('最近的 ★5','直近の ★5')}</h2>
      <button data-open="3" class="link">${t('全部记录','履歴を見る')}${icon('next',14)}</button></div>
      ${each(last,g=>`<button class="recent-line" data-open="${g.i}" data-record="${g.at}">${itemTitle(g.i,shortType(g.i)+' · '+t('第 '+g.copy+' 份',g.copy+'つ目'))}<span>${count(g.interval)}${icon('next',14)}</span></button>`)}
      </section></div>`;
  }
  function choose() {
    return `<div class="pool-switch" role="group" aria-label="${t('选择卡池','観測を選ぶ')}">
      ${each([2,3,0,1],i=>tag('banner',i,itemTitle(i,shortType(i)),pool===i))}</div>`;
  }
  const blockSize=10;
  let highlight;
  function history(b) {
    const max=Math.ceil(b.pulls/blockSize)-1;
    offset=Math.min(Math.max(0,offset),max);
    const end=b.pulls-offset*blockSize;
    return `<div class="flow"><div class="pager">
      <button class="soft" data-offset="${offset-1}" ${offset<=0?'disabled':''}>${icon('prev',14)}${t('上一页','前へ')}</button>
      <label><select id="sheetPage" aria-label="${t('跳转至','ページを選択')}">${each(Array.from({length:max+1},(_,i)=>i),n=>`<option value="${n}" ${n===offset?'selected':''}>${n+1} / ${max+1}</option>`)}</select></label>
      <button class="soft" data-offset="${offset+1}" ${offset>=max?'disabled':''}>${t('下一页','次へ')}${icon('next',14)}</button></div>
      <table><thead><tr><th>${t('本池抽序','観測回数')}</th><th>${t('星级','レア度')}</th><th>${t('五星记录','★5 履歴')}</th></tr></thead><tbody>
      ${each(Array.from({length:Math.min(blockSize,end)},(_,k)=>end-k),n=>{
        const g=b.records.find(r=>r.at===n);
        const rank=b.rarity[n-1];
        return `<tr class="level${rank}${highlight===n?' hit':''}"><td class="num">#${n}</td><td>★${rank}</td><td>${g?sName(pool)+' · '+g.interval+' '+unit():'—'}</td></tr>`;
      })}</tbody></table>
      <small>${t('最新在上。三星、四星只模拟星级。','新しい順。★3・★4 はレア度のみを表示します。')}</small></div>`;
  }
  function analysis() {
    const b=sample.banners[pool];
    return `<div class="split">
      <div class="side"><div class="card pool-card">${choose()}</div>
        <section class="card alone">${insight(b.review,t('本池评价','この観測の評価'))}
        <button class="link" data-openposter>${t('看单池海报','この観測の画像')}${icon('next',15)}</button></section></div>
      <section class="card report">
        <div class="section-title"><h2>${esc(b.period[lang])}</h2><span>${count(b.pulls)} · ★5 × ${b.copies}</span></div>
        <div class="tabs"><div class="switch">${tag('view','gold',t('五星记录','★5 履歴'),view==='gold')}${tag('view','all',t('每一抽','全履歴'),view==='all')}</div>
        <small>${t('平均','平均')} ${b.mean.toFixed(1)} ${unit()}</small></div>
        ${view==='all'?history(b):`<div class="rows">${each([...b.records].reverse(),g=>`<button class="gold-row" data-jump="${g.at}" title="${t('定位到这一抽','この回の履歴を表示')}">
          ${itemTitle(pool,t('第 '+g.copy+' 份',g.copy+(pool%2?'枚目':'体目')))}
          ${progress(g.interval,b.cap,b.cap-20)}
          <span class="row-end">${count(g.interval)}${icon('next',15)}</span>
          </button>`)}</div>
          <small class="hint">${t('每条表示这次出金花的抽数。竖线后概率开始上升，'+b.cap+' 抽保底。点一条查看对应履历。','各バーは★5までの回数。縦線の先で確率が上がり、'+b.cap+'回で確定。タップで履歴を表示。')}</small>`}
      </section></div>`;
  }
  function projection() {
    const remaining=funds-reserve;
    const gap=remaining-sample.pulls;
    let carry=remaining;
    const cards=each(sample.banners,(b,i)=>{
      const paid=Math.min(b.pulls,carry);
      carry-=paid;
      const earned=b.records.filter(g=>g.at<=paid).length;
      const meta=t(earned+' / '+b.copies+' 份',earned+' / '+b.copies+(i%2?'枚':'体'));
      return `<div class="goal ${paid===b.pulls?'enough':''}">${itemTitle(i,meta)}${progress(paid,b.pulls)}<span><b class="num">${paid}</b> / ${b.pulls} ${unit()}</span></div>`;
    });
    return `<div class="section-title"><h2>${t('按这份记录回放','この記録で試算')}</h2><span class="pill ${gap<0?'warn':''}">${gap>=0?t('余 '+num(gap)+' 抽',num(gap)+' 回分余り'):t('差 '+num(-gap)+' 抽',num(-gap)+' 回分不足')}</span></div>
      <div class="stats">
      <span><small>${t('扣除预留后','取り置き後')}</small>${count(remaining)}</span>
      <span><small>${t('这份档案用了','この記録の合計')}</small>${count(sample.pulls)}</span>
      <span><small>${t('全部吃满保底','全て天井の場合')}</small>${count(hard)}</span>
      </div>${cards}
      <small class="hint">${t('按上面的顺序分配。进度条对应这次模拟的消耗，不代表未来的出金概率。','上から順に割り当てます。バーはこの記録で必要な回数に対する進捗です。実際の排出率とは異なります。')}</small>`;
  }
  function plan() {
    return `<div class="split planning">
      <div class="card fundbox"><h2>${t('抽卡预算','観測の予算')}</h2>
        <label for="funds">${t('手上有','手持ち')}<output class="num" id="fundsValue">${num(funds)} ${unit()}</output></label>
        <input type="range" min="0" max="${hard}" id="funds" value="${funds}">
        <small id="converted">${t('折合秘虹晶 ','秘虹晶換算 ')}${num(funds*data.unitCost)}</small>
        <label for="reserve">${t('给下期留','次回に残す')}<output class="num" id="reserveValue">${num(reserve)} ${unit()}</output></label>
        <input type="range" min="0" max="${funds}" id="reserve" value="${reserve}">
        <div class="shortcuts"><button class="soft" data-budget="fit">${t('刚好够用','記録と同額')}</button><button class="soft" data-budget="max">${t('全保底预算','全て天井')}</button></div>
        <small class="hint">${t('换个档位，看看同一笔预算能抽到哪一步。','予算を変えずに、3つのサンプルを比べられます。')}</small></div>
      <section class="card" id="projection">${projection()}</section></div>`;
  }
  function poster() {
    return `<div class="split poster">
      <div class="card choices-panel">
        <h2>${t('导出记录','履歴を書き出す')}</h2>
        <div class="switch">${tag('mode','summary',t('概述','概要'),mode==='summary')}${tag('mode','single',t('单池','観測別'),mode==='single')}${tag('mode','full',t('完整','すべて'),mode==='full')}</div>
        ${mode==='single'?choose():''}
        <small>${mode==='single'?t('只展示并评价所选卡池。','選択した観測のみを表示し、評価します。'):mode==='summary'?t('两期总览、分池统计和最近的五星。','2期分の集計と直近の★5を表示します。'):t('两期总览和四个卡池的每次出金。','2期分の集計と各観測の全★5履歴を表示します。')}</small>
        <button class="primary" id="save" disabled>${icon('down',18)}${t('保存 PNG','PNG を保存')}</button>
        <small id="imageInfo">${t('生成模拟海报…','画像を作成中…')}</small>
      </div><div class="paper"><canvas id="sheet" role="img" aria-label="${t('模拟记录海报','サンプル画像')}"></canvas></div></div>`;
  }
  function draw() {
    const canvas=$('#sheet');
    const render=()=>{
      if(!canvas?.isConnected)return;
      window.paintSample(canvas,{lang,theme,mode,sample,pool,moods,profile:name(sample)});
      $('#imageInfo').textContent=canvas.width+' × '+canvas.height+' px · '+t('模拟数据','サンプル');
      $('#save').disabled=false;
    };
    if(moods.complete)render();
    else moods.decode().then(render,render);
  }
  function about(){
    const d=$('#about');
    d.innerHTML=`<div class="section-title"><h2>${t('星原观测所 · 演示说明','星原観測所 · デモの説明')}</h2>
      <button class="square" aria-label="${t('关闭','閉じる')}" data-close>${icon('close')}</button></div>
      <p>${t('涂山小玉、源千代两期都按 6 + 5 模拟。每期抽到角色本体和 6 份重复角色，再拿 5 份专属灵子，把技能升到 5 级。','塗山小玉と源千代をそれぞれ完凸（計7体）させ、モチーフアニマをスキル Lv.5（計5枚）まで育てる例です。')}</p>
      <p>${esc(data.notes[lang])}</p>
      <p>${t('同样的目标，用的抽数越少，运气越好。切换档位时会显示同一次模拟的全部页面，不会重新抽取。','同じ目標に少ない回数で届いた例ほど強運です。サンプルを切り替えると、同じ記録で全ページを確認できます。')}</p>
      <small>${t('非官方演示 · 不连接游戏，不读取或保存个人档案。','非公式デモ · ゲームへの接続や個人記録の読み書きは行いません。')}</small>`;
    d.showModal();
  }
  function update() {
    const active=document.activeElement;
    const attr=active?.tagName==='BUTTON'&&active.getAttributeNames().find(x=>x.startsWith('data-'));
    const selector=attr?'button['+attr+'="'+active.getAttribute(attr)+'"]':active?.id?'#'+active.id:null;
    chrome();
    $('#content').innerHTML=({home,analysis,plan,poster})[page]();
    if(page==='poster')draw();
    if(selector)$(selector)?.focus({preventScroll:true});
    $('#live').textContent=t(...pages[page])+' · '+name(sample)+' · '+num(sample.pulls)+' '+unit();
  }
  function show(part) {
    page=part; update();
    window.scrollTo(0,0);
  }
  function jump(n) {
    highlight=n; offset=Math.floor((sample.banners[pool].pulls-n)/blockSize);
    view='all';
  }
  function save() {
    const filename='Azur-Observatory-demo-'+sample.id+'-'+mode+(mode==='single'?'-'+pool:'')+'-'+lang+'-'+theme+'.png';
    const button=$('#save'), info=$('#imageInfo'), canvas=$('#sheet');
    if(button.disabled)return;
    const label=button.innerHTML;
    button.disabled=true;
    button.textContent=t('正在保存…','保存中…');
    const done=ok=>{
      if(!button.isConnected)return;
      button.disabled=false;
      button.innerHTML=label;
      if(!ok)info.textContent=t('无法保存，请重试。','保存できませんでした。再度お試しください。');
    };
    try {
      canvas.toBlob(blob=>{
        if(!blob){done(false);return;}
        try{
          const a=document.createElement('a');
          a.href=URL.createObjectURL(blob); a.download=filename;
          document.body.append(a); a.click(); a.remove();
          setTimeout(()=>URL.revokeObjectURL(a.href),30000);
          done(true);
        }catch{done(false)}
      },'image/png');
    }catch{done(false)}
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button){
      if(e.target===$('#about')){
        const rect=e.target.getBoundingClientRect();
        if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target.close();
      }
      return;
    }
    const d=button.dataset;
    if('info'in d)return about();
    if('close'in d)return $('#about').close();
    if(button.id==='save')return save();
    if(d.page||d.goto)return show(d.page||d.goto);
    if('open'in d){
      pool=Number(d.open);offset=0;highlight=undefined;view='gold';
      if(d.record)jump(Number(d.record));
      return show('analysis');
    }
    if('openposter'in d){mode='single';return show('poster')}
    if(d.sample){sample=data.samples.find(s=>s.id===d.sample);offset=0;highlight=undefined;}
    else if(d.lang)lang=d.lang;
    else if(button.id==='theme')theme=theme==='light'?'dark':'light';
    else if(d.mode)mode=d.mode;
    else if(d.view){view=d.view;offset=0;highlight=undefined}
    else if('banner'in d){pool=Number(d.banner);offset=0;highlight=undefined}
    else if(d.jump)jump(Number(d.jump));
    else if('offset'in d){offset=Number(d.offset);highlight=undefined}
    else if(d.budget){funds=d.budget==='fit'?sample.pulls:hard;reserve=0}
    else return;
    update();
    if(d.jump)$('.hit')?.scrollIntoView({block:'nearest'});
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='sheetPage'){offset=Number(e.target.value);highlight=undefined;update()}
  });
  document.addEventListener('input',e=>{
    if(!['funds','reserve'].includes(e.target.id))return;
    funds=Number($('#funds').value);
    reserve=Math.min(funds,Number($('#reserve').value));
    $('#reserve').max=funds;
    $('#reserve').value=reserve;
    $('#fundsValue').textContent=num(funds)+' '+unit();
    $('#converted').textContent=t('折合秘虹晶 ','秘虹晶換算 ')+num(funds*data.unitCost);
    $('#reserveValue').textContent=num(reserve)+' '+unit();
    $('#projection').innerHTML=projection();
  });
  update();
})();
