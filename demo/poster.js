'use strict';
// The renderer accepts only the built-in sample and the current display preferences.
window.paintSample=function(canvas,{lang,theme,mode,sample,pool,moods,profile}){
  const jp=lang==='ja';
  const t=(cn,ja)=>jp?ja:cn;
  const unit=t('抽','回');
  const c=theme==='dark'
    ?{paper:'#151d25',card:'#202b36',ink:'#edf4fa',sub:'#bed0db',line:'#3d505f',blue:'#96d5ff',pale:'#263b50',bar:'#e6bc62',gold:'#f6d884'}
    :{paper:'#edf6fb',card:'#ffffff',ink:'#132b48',sub:'#446477',line:'#d6e5ef',blue:'#1264a7',pale:'#deefff',bar:'#db9c24',gold:'#825600'};
  const single=mode==='single', summary=mode==='summary';
  const current=single?sample.banners[pool]:sample;
  const list=single?[current]:summary?[]:sample.banners;
  const blockHeight=b=>176+b.records.length*88;
  const overviewHeight=single?0:488;
  const height=544+overviewHeight+(summary?372:0)+list.reduce((v,b)=>v+blockHeight(b),0)+120;
  canvas.width=1200;canvas.height=height;
  const ctx=canvas.getContext('2d');
  const font=t('"Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans SC"','"Yu Gothic UI", Meiryo, "Noto Sans JP"');
  const text=(s,x,y,size,weight=500,color=c.ink,align='left',max=1100)=>{
    ctx.font=weight+' '+size+'px "Segoe UI", '+font+', sans-serif';
    ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;
    ctx.fillText(String(s),x,y,max);
  };
  function rect(x,y,w,h,r,color) {
    ctx.fillStyle=color;ctx.beginPath();
    if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
    ctx.fill();
  }
  function stamp(i,x,y){
    const label=sample.banners[i].name[lang];
    const char=label.slice(0,1);
    rect(x,y,60,60,i%2?30:15,['#a34c72','#bb5a46','#574582','#405f9c'][i]);
    text(char,x+30,y+29,32,700,'white','center');
  }
  const number=n=>n.toLocaleString('en-US');
  const right=(s,x,y,size,weight=500,ink=c.ink,max=200)=>text(s,x,y,size,weight,ink,'right',max);
  rect(0,0,1200,height,0,c.paper);
  const sky=ctx.createLinearGradient(0,0,1000,420);
  sky.addColorStop(0,c.pale);sky.addColorStop(1,c.paper);
  rect(0,0,1200,520,0,sky);
  text('✦ '+t('星原观测所','星原観測所'),60,60,37,700,c.blue);
  text(t('模拟数据','サンプルデータ')+' · '+profile,60,125,34,600,c.sub);
  const mood=current.review;
  const faceX=moods.naturalWidth?moods.naturalWidth/3:0;
  if(faceX && location.protocol!=='file:')ctx.drawImage(moods,mood.faceIndex%3*faceX,Math.floor(mood.faceIndex/3)*faceX,faceX,faceX,892,29,249,249);
  else text('✦',1017,148,176,700,c.bar,'center');
  right(single?t('本池评价','この観測の評価'):t('两期综合评价','2期分の引き運'),865,111,29,600,c.sub,330);
  right(mood[lang],865,174,42,700,c.blue,322);
  const title=single?current.name[lang]:summary?t('抽卡概述','観測概要'):t('五星记录','★5 履歴');
  text(title,60,216,65,700,c.ink,'left',470);
  text(single?current.period[lang]:t('涂山小玉、源千代 · 两期各 6 + 5','塗山小玉・源千代 · 各 6 + 5'),60,283,33,500,c.sub);
  rect(56,340,1088,178,25,c.card);
  const summaryMetrics=[
    [t('总抽数','合計回数'),number(current.pulls)],
    [t('五星合计','★5 合計'),single?current.copies:sample.golds],
    [t('平均抽数','★5 平均'),current.mean.toFixed(1)]
  ];
  summaryMetrics.forEach(([key,value],i)=>{
    const x=236+i*364;
    text(key,x,387,31,500,c.sub,'center');
    text(value,x,457,62,700,c.ink,'center');
    if(i)rect(x-182,380,2,100,0,c.line);
  });
  let y=544;
  if(!single) {
    rect(56,y,1088,462,25,c.card);
    const keys=[t('当期目标','対象'),t('抽数','回数'),'★5',t('平均抽数','平均')];
    const xs=[93,673,848,1090];
    keys.forEach((k,i)=>text(k,xs[i],y+53,32,600,c.sub,i?'right':'left'));
    sample.banners.forEach((b,i)=>{
      const mid=y+142+i*86;
      rect(90,mid-44,1020,2,1,c.line);
      stamp(i,93,mid-30);
      text(b.name[lang],180,mid,36,650,c.ink,'left',348);
      [b.pulls,b.copies,b.mean.toFixed(1)].forEach((v,j)=>right(v,xs[j+1],mid,38,600,j===1?c.blue:c.ink));
    });
    y+=overviewHeight;
  }
  if(summary) {
    rect(56,y,1088,346,25,c.card);
    text(t('最近的五星','直近の★5'),92,y+56,34,700);
    sample.banners.flatMap((b,i)=>b.records.map(r=>[i,r])).reverse().slice(0,5).forEach(([i,r],j)=>{
      const x=184+j*208;
      stamp(i,x-30,y+115);
      text(sample.banners[i].name[lang],x,y+215,31,600,c.ink,'center',189);
      text(r.interval+' '+unit,x,y+271,39,700,c.blue,'center');
    });
    y+=372;
  }
  list.forEach(b=>{
    const index=sample.banners.indexOf(b);
    rect(56,y,1088,blockHeight(b)-26,25,c.card);
    stamp(index,92,y+29);
    text(b.name[lang],172,y+58,39,700,c.ink,'left',465);
    right(b.pulls+' '+unit+'   ·   ★5 × '+b.copies,1100,y+58,33,600,c.sub,453);
    rect(90,y+112,1020,2,0,c.line);
    [...b.records].reverse().forEach((g,j)=>{
      const mid=y+164+j*88;
      text(t('第 '+g.copy+' 份',g.copy+(index%2?'枚目':'体目')),95,mid,30,600,c.sub);
      rect(251,mid-13,663,26,13,c.line);
      rect(251,mid-13,Math.max(5,663*g.interval/b.cap),26,13,c.bar);
      right(g.interval+' '+unit,1100,mid,35,700,c.gold);
    });
    y+=blockHeight(b);
  });
  text(t('星原观测所 · 白叶制 · 非官方','星原観測所 · 白叶作 · 非公式'),61,y+45,28,550,c.sub);
  right(t('模拟数据 · 非真实账号','サンプルデータ · 架空の記録'),1139,y+45,28,600,c.blue,555);
};
