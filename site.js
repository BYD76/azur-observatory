'use strict'
;(()=>{
 const html=document.documentElement
 const key='observatory-web-theme'
 const jp=html.lang==='ja'
 const root=jp?'../':''
 const locale=jp?'ja':'zh'
 const system=matchMedia('(prefers-color-scheme: dark)')
 const getPref=()=>{try{return localStorage.getItem(key)}catch{return null}}
 const override=new URL(location.href).searchParams.get('theme')
 const theme=()=>override || getPref() || (system.matches?'night':'day')
 html.dataset.look=theme()==='night'?'night':'day'
 document.addEventListener('DOMContentLoaded',()=>{
  const q=s=>document.querySelector(s)
  const dialog=q('#zoom'),panel=q('#zoom .pan'),img=q('#zoom img'),size=q('.zoomsize'),toggle=q('#look')
  const link=q('#lang'),dest=link.getAttribute('href')
  function update(night){
    const look=night?'night':'day'
    html.dataset.look=look
    toggle.setAttribute('aria-pressed',String(night))
    toggle.title=jp?(night?'昼に切り替える':'夜に切り替える'):(night?'切换到白天':'切换到夜晚')
    toggle.setAttribute('aria-label',toggle.title)
    link.href=dest+'?theme='+look
    for(const el of document.querySelectorAll('picture img,picture source')){
      const attr=el.tagName==='SOURCE'?'srcset':'src'
      const from=el.getAttribute(attr)
      const to=from.includes('poster.webp')?root+'images/'+locale+'/'+(night?'dark/':'')+'poster.webp':from.replace(/-(light|dark)-/,night?'-dark-':'-light-')
      if(from!==to)el.setAttribute(attr,to)
    }
  }
  toggle.onclick=()=>{
    update(html.dataset.look!=='night')
    try{localStorage.setItem(key,html.dataset.look)}catch{}
  }
  system.addEventListener('change',e=>{if(!getPref()&&!override)update(e.matches)})
  update(html.dataset.look==='night')
  let trigger
  function zoom(full){
    dialog.classList.toggle('full',full)
    size.setAttribute('aria-pressed',String(full))
    size.textContent=jp?(full?'全体を見る':'原寸で見る'):(full?'适应屏幕':'看原图')
    panel.scrollTop=panel.scrollLeft=0
  }
  for(const b of document.querySelectorAll('button[data-full]')) b.onclick=()=>{
    trigger=b
    const name=b.dataset.full
    const dark=html.dataset.look==='night'
    img.alt=b.querySelector('img')?.alt||b.textContent
    img.src=name==='paused'?root+'art/'+(jp?'ja':'cn')+(dark?'-dark-':'-light-')+'paused.webp':root+'images/'+locale+'/'+(dark?'dark/':'')+name+'.webp'
    zoom(false)
    html.classList.add('locked')
    dialog.showModal()
  }
  img.onclick=size.onclick=()=>zoom(!dialog.classList.contains('full'))
  q('.close').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{if(e.target===dialog||e.target===panel)dialog.close()})
  dialog.addEventListener('close',()=>{html.classList.remove('locked');trigger?.focus({preventScroll:true})})
 })
})()
