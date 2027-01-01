'use strict';
function QWQQQ(D,portable=false){
const shapes={
  group:'<circle cx="9" cy="8" r="3.6"/><path d="M2.5 20v-1a6.5 5.2 0 0 1 13 0v1M16 4.7a3.6 3.6 0 0 1 0 6.7M18 14q3.5 1 3.5 5v1"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  corner:'<path d="M6 18 18 6M6 6h12v12"/>',
  left:'<path d="M20 12H4m6-6-6 6 6 6"/>',
  up:'<path d="M12 20V4M5 11l7-7 7 7"/>',
  down:'<path d="M5 9l7 7 7-7"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  search:'<circle cx="10" cy="10" r="7.2"/><path d="m15.5 15.5 5.8 5.8"/>',
  moon:'<path d="M20.6 14A9.1 9.1 0 0 1 10.1 3.4a9 9 0 1 0 10.5 10.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.3 2.3m11.4 11.4L20 20M4 20l2.3-2.3M17.7 6.3 20 4"/>',
  edit:'<path d="m5 14-1 6 6-1L21 8l-5-5Zm9-9 5 5"/>',
  book:'<path d="M12 6v14c-3-2-6-3-10-2V4c4-1 7 0 10 2Zm0 0c3-2 6-3 10-2v14c-4-1-7 0-10 2"/>',
  bag:'<path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5Z"/>',
  shuffle:'<rect x="4" y="4" width="16" height="16" rx="4" transform="rotate(-15 12 12)"/><path d="M7.7 9.5h.1m4.2 2.6h.1m4.1 2.5h.1" stroke-width="2.8"/>',
  link:'<path d="m10 13 4-4m-4 0 4-4a4.3 4.3 0 1 1 6 6l-4 4m-2 0-4 4a4.3 4.3 0 1 1-6-6l4-4"/>',
  rss:'<path d="M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9"/><circle cx="5" cy="19" r="1.4" fill="currentColor"/>',
  phone:'<rect x="5.5" y="1.5" width="13" height="21" rx="3"/><path d="M10 4h4m-3 15.8h2"/>',
  home:'<path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/>',
  cpu:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M6 13h3"/>',
  nas:'<rect x="3.5" y="3" width="17" height="18" rx="2"/><path d="M8 7v10m4-10v10m4-10v6m0 3v1"/>',
  printer:'<path d="M3 20h18m-17 0V4h16v16M4 8h16M9 4v6l3 3 3-3V4M7 17h10"/>',
  tools:'<path d="M13 6a5.5 5.5 0 0 0-.4 5.3L3.8 18a2.1 2.1 0 1 0 3 3l7.8-8.1A5.4 5.4 0 0 0 21 6l-3.9 3-2.5-2.6L18 3a5 5 0 0 0-5 3Z"/>',
  game:'<path d="M3 10Q4 5 8 6h8q4-1 5 4l1 6c.4 3-2 4-4 2l-3-3H9l-3 3c-2 2-5 1-4-2Zm3 1h4m-2-2v4m7-1h.15M18 10h.15"/>',
  pin:'<path d="m5 18-3 4m6-8 2 2m-5-3 7-5 1-5 8 8-5 1-5 7-7-7Z"/>',
  bolt:'<path d="m14 2-11 12h8l-1 8 11-13h-8Z"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
  sort:'<path d="M6 3v18m-4-4 4 4 4-4M18 21V3m-4 4 4-4 4 4"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  spark:'<path d="M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z" fill="currentColor"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  talk:'<path d="M4 4h16q2 0 2 2v10q0 2-2 2h-8l-5 4v-4H4q-2 0-2-2V6q0-2 2-2Z"/><path d="M7 11h.1m4.8 0h.1m4.8 0h.1" stroke-width="2.8"/>'
};
const icon=(name,extra='')=>'<svg class="ico '+extra+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[name]+'</svg>';
const siteMarks={"ai": "<svg class=\"productMark\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 44 44\" fill=\"none\"><rect width=\"44\" height=\"44\" rx=\"11\" fill=\"#12352f\"/><g transform=\"translate(4 4)\" stroke=\"#59dfc2\" stroke-width=\"5.2\" stroke-linecap=\"round\"><path d=\"M26.8 28.5a14.5 14.5 0 1 1 4.5-6.8M18.5 18.6 32 32\"/></g></svg>", "grid": "<svg class=\"productMark\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><rect width=\"64\" height=\"64\" rx=\"14\" fill=\"#1B1813\"/><g fill=\"#F6F4EE\"><rect x=\"13\" y=\"13\" width=\"16\" height=\"16\" rx=\"3\"/><rect x=\"35\" y=\"13\" width=\"16\" height=\"16\" rx=\"3\"/><rect x=\"13\" y=\"35\" width=\"16\" height=\"16\" rx=\"3\"/></g><rect x=\"35\" y=\"35\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#E4572E\"/></svg>"};

const MARK="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 46\"><path d=\"M20 35C14 32 4 24 4 15 4 6 11 1 20 1s16 5 16 14c0 10-10 17-16 20Z\" fill=\"#ff6833\" stroke=\"#133d35\" stroke-width=\"2.1\"/><path d=\"M11 15q0-5 6-8\" stroke=\"#fff8e5\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M20 33l4 5h-8z\" fill=\"#ed5828\" stroke=\"#133d35\" stroke-width=\"1.8\"/><path d=\"M20 38c-3 4 6 3 3 7\" stroke=\"#133d35\" stroke-width=\"2\" fill=\"none\"/></svg>",DESK="<svg class=\"desk\" viewBox=\"0 0 498 338\" role=\"img\" aria-labelledby=\"deskTitle\" xmlns=\"http://www.w3.org/2000/svg\"><title id=\"deskTitle\">一只橙色的氢气球，拴在一台有笑脸的老电脑上。</title><defs><pattern id=\"stipple\" patternUnits=\"userSpaceOnUse\" width=\"5\" height=\"5\"><circle fill=\"#194339\" r=\"0.8\" cx=\"2\" cy=\"2\"/></pattern><pattern id=\"crt\" patternUnits=\"userSpaceOnUse\" width=\"4\" height=\"4\"><path d=\"M0 .5h4\" stroke=\"#142f2a\" opacity=\".21\"/></pattern><pattern id=\"dot\" width=\"14\" height=\"14\" patternUnits=\"userSpaceOnUse\"><circle cx=\"1.5\" cy=\"1.5\" r=\"1.25\" fill=\"currentColor\" opacity=\".2\"/></pattern><path id=\"spark\" d=\"M0 -12Q1 -1 10 0Q2 1 0 12Q-2 1 -10 0Q-2 -1 0 -12Z\"/><path id=\"cloud\" d=\"M0 0h100c2-9-4-13-10-13t-8 2c-.5-8-5-12-13-11C64-45 38-43 33-23Q18-28 16-11Q3-15 0 0Z\"/><path id=\"key\" d=\"M0 0h12l-3 5H-3Z\"/></defs><rect x=\"26\" y=\"20\" width=\"425\" height=\"280\" fill=\"url(#dot)\"/><g stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><g stroke-width=\"1.6\" opacity=\".86\" fill=\"var(--paper)\"><use href=\"#cloud\" transform=\"translate(64 96) scale(.84)\"/><path d=\"M48 96h26m57 0h35m-83 7h28m212-46h25m-12-7h23M31 168h22m7 0h11\"/><use href=\"#cloud\" transform=\"translate(339 191) scale(.92)\"/><path d=\"M327 191h24m63 0h34m-77 7h21m17 0h9\"/></g><g fill=\"var(--flame)\" stroke-width=\"1.7\"><use href=\"#spark\" x=\"108\" y=\"156\"/><use href=\"#spark\" x=\"185\" y=\"53\" transform=\"translate(74 21) scale(.6)\"/><use href=\"#spark\" x=\"460\" y=\"107\" transform=\"translate(138 32.1) scale(.7)\"/></g><path d=\"M251 53V37m-8 8h16M443 228v14m-7-7h14m-375-46v14m-7-7h14m131-126V60m-5 5h10\" stroke-width=\"1.8\"/><path d=\"M22 288h458m-325 23h-44m123 10h51m57-7h84m9 0h9m-17-38h25m-420 0h42\" opacity=\".55\" stroke-width=\"1.5\"/></g><g stroke=\"#143e35\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M64 291c48-14 279-13 350-3 36 13-37 20-167 21-85 3-182-3-183-18\" fill=\"url(#stipple)\" stroke=\"none\"/><path d=\"M283 150c57-12 24 48 75 40 36-6 11-52-7-31-9 10 21 22 31-17\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"2.3\"/><g class=\"floating\"><path d=\"M382 146l-7 9 15 2-4-11\" fill=\"#f7632a\"/><path d=\"M383 149c-14-6-46-43-44-80 2-31 23-53 52-53 37 0 59 30 51 68-7 32-43 61-59 65Z\" fill=\"#ff642f\" stroke-width=\"3.5\"/><path d=\"M382 144c44-23 62-79 41-108 36 33 7 89-41 108\" fill=\"#db4109\" stroke=\"none\"/><path d=\"M356 68c1-14 10-27 21-31\" stroke=\"#fff9dc\" stroke-width=\"6.5\" fill=\"none\"/><path d=\"M353 80l1 2\" stroke=\"#fff9dc\" stroke-width=\"6\"/><path d=\"M375 148l13 2\" stroke-width=\"4\"/><path d=\"M412 107c-5 10-13 17-19 20\" fill=\"none\" stroke=\"#b6320b\" stroke-width=\"1.8\"/></g><path d=\"M175 251h124l-5 25-19 10H158Z\" fill=\"#739587\"/><path d=\"M156 253h121v28H156z\" fill=\"#bcd1b8\"/><path d=\"M126 107q0-13 13-15l45-8h119q16 0 16 16l-1 144q0 13-14 17l-27 8-149-43z\" fill=\"#a7c7b7\" stroke-width=\"3.2\"/><path d=\"M284 112l35-7-1 139q0 13-14 17l-23 6Z\" fill=\"url(#stipple)\" stroke=\"none\"/><g stroke-width=\"2\"><path d=\"M293 134v31m6-32v31m6-32v31m6-32v31M292 223h9v12h-9z\" fill=\"#cee4c6\"/></g><path d=\"M137 93h133q14 0 14 15v148q0 14-14 14H135q-12 0-12-14V108q0-15 14-15Z\" fill=\"#fffae7\" stroke-width=\"3.3\"/><path d=\"M132 257V110q0-9 10-9h130\" stroke=\"white\" stroke-width=\"4\" fill=\"none\"/><path d=\"M142 126q0-10 9-11 54-5 105 0 10 1 10 11v71q0 10-10 12-54 5-105 0-9-2-9-13Z\" fill=\"#8bafa0\" stroke-width=\"2\"/><path d=\"M149 131q0-9 10-10 44-4 91 0 9 1 9 10v61q0 10-10 10-46 5-91 0-9 0-9-10Z\" fill=\"#113d33\" stroke-width=\"2.2\"/><path d=\"M157 130q8-8 90-4\" fill=\"none\" stroke=\"#668e76\" stroke-width=\"2\"/><rect x=\"151\" y=\"127\" rx=\"7\" width=\"105\" height=\"73\" fill=\"url(#crt)\" stroke=\"none\"/><g class=\"eyes\" fill=\"#c7ed9c\" stroke=\"none\"><path d=\"M180 143h8v15h-8zM220 143h8v15h-8z\"/></g><path d=\"M180 172h7v5h8v4h17v-4h8v-5h7\" fill=\"none\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\" stroke=\"#c7ed9c\" stroke-width=\"5.5\"/><path d=\"M166 165h10m56 0h10\" stroke=\"#ff915a\" stroke-width=\"3\"/><rect x=\"203\" y=\"228\" width=\"61\" height=\"7\" rx=\"2.5\" fill=\"#143e35\" stroke-width=\"1.6\"/><path d=\"M209 232h47\" stroke=\"#739587\" stroke-width=\"1.5\"/><rect x=\"141\" y=\"227\" width=\"22\" height=\"23\" rx=\"4\" fill=\"#fc6a35\" stroke-width=\"2\"/><path d=\"M149 232h6v4h3v4h-3v3h-3v3h-2v-4h-2v-3h-2v-5h3z\" fill=\"#fffae7\" stroke=\"none\"/><path d=\"M169 248h15\" stroke-width=\"1.7\"/><circle cx=\"260\" cy=\"247\" r=\"3.25\" fill=\"#7cd089\" stroke-width=\"1.8\"/><path d=\"M99 303v-8l25-25h167l-1 29-8 9H106Z\" fill=\"#789a87\" stroke-width=\"2.8\"/><path d=\"M99 295l23-25q3-3 8-3h157q5 0 5 4l-3 23-7 6H106Z\" fill=\"#fdf8e3\" stroke-width=\"2.5\"/><g fill=\"#9fbfaf\" stroke-width=\"1.1\"><g transform=\"translate(132 272)\"><use href=\"#key\"/><use href=\"#key\" x=\"16\"/><use href=\"#key\" x=\"32\"/><use href=\"#key\" x=\"48\"/><use href=\"#key\" x=\"64\"/><use href=\"#key\" x=\"80\"/><use href=\"#key\" x=\"96\"/><use href=\"#key\" x=\"112\"/><use href=\"#key\" x=\"128\"/></g><g transform=\"translate(128 280)\"><use href=\"#key\"/><use href=\"#key\" x=\"16\"/><use href=\"#key\" x=\"32\"/><use href=\"#key\" x=\"48\"/><use href=\"#key\" x=\"64\"/><use href=\"#key\" x=\"80\"/><use href=\"#key\" x=\"96\"/><use href=\"#key\" x=\"112\"/><use href=\"#key\" x=\"128\"/></g><path d=\"M118 288h13l-3 5h-14zM136 288h13l-3 5h-14zM154 288h73l-3 5h-74zM233 288h12l-2 5h-13zM251 288h19l-2 5h-19Z\"/></g><path d=\"M304 230c45 0 103-26 100 6-2 24-38-6-49 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(313 226) rotate(8 60 35)\"><path d=\"M15 31Q20 12 39 16h41q21-5 28 15l11 40c2 18-11 25-24 12L78 67H43L26 83C15 94-2 86 3 68Z\" fill=\"#92b39b\"/><path d=\"M13 27Q20 10 37 11l46 1q17-4 24 15l11 38c4 14-9 21-19 12L80 59H41L23 77C10 89-3 78 2 64Z\" fill=\"#fffae7\" stroke-width=\"3.1\"/><path d=\"M23 22h8v9h9v8h-9v9h-8v-9h-9v-8h9Z\" fill=\"#20473c\" stroke-width=\"1.6\"/><circle cx=\"80\" cy=\"40\" r=\"6.5\" fill=\"#ff6c39\" stroke-width=\"2.1\"/><circle cx=\"95\" cy=\"29\" r=\"6.5\" fill=\"#ff6c39\" stroke-width=\"2.1\"/><path d=\"M48 47h6m6 0h6\" stroke-width=\"3.1\"/></g><g transform=\"translate(33 230) rotate(-6 43 19)\"><path d=\"M5 37h86v17H7Q-4 48 5 37\" fill=\"#fd753e\"/><path d=\"M16 19h74v18H16Q5 29 16 19\" fill=\"#b5d39f\"/><path d=\"M7 4h68v15H7Q-4 12 7 4\" fill=\"#fff8e3\"/><path d=\"M13 10h52M23 25h61m-58 5h47m-59 14h45m-45 5h62\" stroke-width=\"1.5\" opacity=\".8\"/></g></g></svg>";
const {profile:bio,categories:cats,devices,series,features,rows:external,notes=[]}=D;
const byNote=new Map(notes.map(n=>[n.id,n]));
const rows=notes.length?[...notes.map(n=>({url:n.id,date:n.date,title:n.title,note:true,category:'s'})),...external].sort((x,y)=>y.date.localeCompare(x.date)):external;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=r=>r.url.split('/').at(-1);
const items=new Map(rows.map(r=>[key(r),r])),jobs=devices.flatMap(d=>d.options),stories=new Map(series.map(s=>[s.id,s])),rg=new Map(devices.map(d=>['guide-'+d.id,d]));
const yrMap=new Map([...new Set(rows.map(r=>r.date.slice(0,4)))].map(y=>['year-'+y,y]));
const discoveries=D.discovery;
const topics=new Map(discoveries.topics.filter(t=>rows.some(r=>r.category===t.code)).map(t=>[t.id,t]));
const handbooks=new Map(discoveries.books.map(b=>[b.id,b]));
const inSite=['power',...handbooks.keys()];
const slugs={index:'首页',articles:'文章',guide:'折腾指南',about:'关于我',power:'NAS 电费计算器'};
const byTopic=c=>[...topics.values()].find(t=>t.code===c);
const partTitle=k=>slugs[k]||handbooks.get(k)?.short||topics.get(k)?.label||rg.get(k)?.name||stories.get(k)?.title||byNote.get(k)?.title||(yrMap.has(k)?yrMap.get(k)+' 年文章':'');
function crumbs(k){
 if(k==='index')return ['index'];
 const parent=handbooks.has(k)||stories.has(k)||rg.has(k)||k==='power'?'guide':(byNote.has(k)||yrMap.has(k)||topics.has(k))?'articles':'';
 return ['index',parent,k].filter(Boolean)
}
function trail(k){
 const path=crumbs(k);
 return '<nav class="trail" aria-label="当前位置">'+path.map((id,i)=>i===path.length-1?`<span aria-current="page">${esc(partTitle(id))}</span>`:go(id,esc(partTitle(id)))+`<span aria-hidden="true"> / </span>`).join('')+'</nav>'
}
const bookNames={'phone-second-screen':'旧手机怎么当电脑副屏？spacedesk 扩展屏设置','nas-capacity':'NAS 容量计算器，比较 RAID 0、1、5、6、10 可用空间','ai-token-cost':'AI API 费用计算器，按输入和输出 Token 估算调用成本'};
function pageHeading(k){
 const heading=byNote.get(k)?.title||topics.get(k)?.title||bookNames[k]||handbooks.get(k)?.title||
 (rg.has(k)?discoveries.guides[rg.get(k).id][1]:'')||(stories.has(k)?discoveries.series[k][0]:'');
 if(heading)return heading;
 if(yrMap.has(k))return yrMap.get(k)+' 年数字生活家文章归档';
 return {index:'期望氢气球的个人站',guide:'折腾指南，旧手机改造、智能家居与家庭 NAS',articles:'数字生活家文章目录与站内指南',about:'关于期望氢气球和数字生活家',power:'NAS 电费计算器，24 小时开机一年用多少电？'}[k]||'找不到这一页'
}
function searchTitle(k){
 if(k==='index')return '期望氢气球的个人站｜数字生活家 · 智能家居与旧物改造';
 if(k==='about')return pageHeading(k)+'｜QWQQQ.me';
 return pageHeading(k)+'｜期望氢气球'
}
function searchDescription(k){
 if(topics.has(k))return topics.get(k).lead;
 if(handbooks.has(k))return handbooks.get(k).summary;
 if(rg.has(k))return discoveries.guides[rg.get(k).id][2];
 if(stories.has(k))return discoveries.series[k]?.[1]||stories.get(k).intro;
 if(byNote.has(k))return excerpt(byNote.get(k).body).replace(/\s+/g,' ');
 if(yrMap.has(k)){
  const y=yrMap.get(k),rr=rows.filter(r=>r.date.startsWith(y));
  return `按月份浏览期望氢气球 ${y} 年写过的 ${rr.length} 篇文章，按日期查找「数字生活家」原文。这一年的记录从《${excerpt(rr.at(-1).title)}》开始。`
 }
 return {index:'我是期望氢气球，公众号「数字生活家」的作者。这里有旧手机再利用、Home Assistant 智能家居、NAS 和 3D 打印的实作笔记，也有 AI 工具、汽车、游戏和电影随笔。',
 about:'期望氢气球是公众号「数字生活家」的作者，也是气球 AI 导航和格子岛的开发者。了解我在做的项目、最近写的文章，以及怎样通过公众号找到我。',
 guide:`按手边的设备找折腾思路。收录 ${devices.length} 类设备的 ${jobs.length} 个玩法，从旧手机当副屏到给家电加自动化，附准备清单、难度和实际操作记录。`,
 power:'输入 NAS、路由器或小主机的平均功率和电价，估算每天、每月和全年的用电量与电费。比较两台设备，算出为了省电换机需要几年回本。',
 articles:`查找公众号「数字生活家」的 ${external.length} 篇原创文章，按主题或发表年份浏览。也可以按标题搜索，阅读站内指南，或直接打开微信原文。`}[k]||bio.slogan
}
function moreOn(ids,title='接着读'){
 const links=[...new Set(ids)].filter(id=>known.includes(id));
 if(!links.length)return '';
 return `<aside class="readNext"><h2>${esc(title)}</h2>${links.map(id=>go(id,`<span>${esc(handbooks.get(id)?.title||stories.get(id)?.title||pageHeading(id))}</span>${icon('arrow')}`,'nextLink')).join('')}</aside>`
}
function topicLinks(active=''){
 if(!topics.size)return '';
 return `<nav class="topicLinks" aria-label="按主题读文章">${[...topics.values()].map(t=>t.id===active?`<span aria-current="page">${esc(t.label)}</span>`:go(t.id,esc(t.label))).join('')}</nav>`
}
function homeTools(){
 return `<section class="quickTools">${band('动手算一算',go('guide','查看全部指南'+icon('arrow'),'lean'))}<div class="toolStrip">${[['power','bolt','常开电费','多花 600 元换台低功耗主机，多久能省回来？'],['nas-capacity','nas','NAS 容量','四块 8 TB 硬盘，做了 RAID 5 还剩多少？'],['ai-token-cost','spark','AI 调用费用','每天调 100 次模型，一个月要花多少钱？']].map(([id,ico,label,line])=>go(id,`<span>${icon(ico)}${label}${icon('arrow')}</span><p>${line}</p>`,'miniTool')).join('')}</div></section>`
}
function bookLinks(scope='guide'){
 const ids=scope==='guide'?[...handbooks.keys()]:[...inSite];
 return `<section class="manuals"><h2>${scope==='guide'?'遇到这些问题，先看这里':'站内指南和计算器'}</h2><div class="manualGrid">${ids.map(id=>go(id,`<span>${icon(handbooks.get(id)?.icon||'bolt')}</span><b>${esc(handbooks.get(id)?.title||'NAS 电费计算器')}</b>${icon('arrow')}`,'manualLink')).join('')}</div></section>`
}
function topicView(t){
 const rr=rows.filter(r=>r.category===t.code),picks=t.picks.map(p=>[items.get(p.ref),p.intro]).filter(([r])=>r?.category===t.code);
 const years=[...new Set(rr.map(r=>r.date.slice(0,4)))];
 return `<div class="subpage archive topicView">${titleBlock(esc(t.title),esc(t.lead),trail(t.id))}
 ${picks.length?`<section class="pickIntro"><h2>可以先看这几篇</h2>${picks.map(([r,intro])=>`<article>${dateLabel(r.date)}<h3>${openLink(r,esc(r.title)+icon('corner'))}</h3><p>${esc(intro)}</p></article>`).join('')}</section>`:''}
 ${moreOn(t.reads,'相关指南与专题')}
 <div class="collectionBar"><h2>${esc(t.label)} · ${rr.length} 篇</h2><nav aria-label="按年份跳转">${years.map(y=>`<a href="#y${y}" data-month="y${y}">${y} 年${icon('down')}</a>`).join('')}</nav></div>
 ${years.map(y=>`<section class="month" id="y${y}"><h2>${y} 年</h2><ul>${rr.filter(r=>r.date.startsWith(y)).map(r=>`<li><time datetime="${r.date}">${r.date.slice(5).replace('-','.')}</time>${openLink(r,esc(r.title)+(r.note?' <small>站内随笔</small>':''))}</li>`).join('')}</ul>${acts('top','回到顶部'+icon('up'),'lean')}</section>`).join('')}
 <section class="themeBlock"><h2>换个话题</h2>${topicLinks(t.id)}</section></div>`
}
function handbookPage(b){
 const sources=b.refs.map(id=>items.get(id)).filter(Boolean),topic=byTopic(b.category);
 return `<article class="narrow story handbook">${trail(b.id)}
 <div class="storytag">${icon(b.icon)}${b.tool?'在线计算器':'站内指南'}　/　${go('about',esc(bio.name))}　${dateLabel(b.published)}</div>
 <h1>${esc(b.title)}</h1><p class="opener">${esc(b.lead)}</p>
 ${b.tool?toolBox(b.tool):''}
 ${b.sections.map(([h,...paras])=>`<section class="writing"><h2>${esc(h)}</h2>${paras.map(p=>'<p>'+esc(p)+'</p>').join('')}</section>`).join('')}
 ${b.source?`<p class="reference">参考资料　<a href="${esc(b.source[1])}" target="_blank" rel="noopener noreferrer">${esc(b.source[0])}${icon('corner')}</a></p>`:''}
 ${sources.length?`<section class="manualSources"><h2>公众号里的相关记录</h2><ul class="rows">${sources.map(r=>oneArticle(r)).join('')}</ul></section>`:''}
 ${moreOn([...b.related,...(topic?[topic.id]:[])])}</article>`
}
// Keep ordinary title matches exact. Only relax a full question when it names a supported subject.
const commonNames=[
 ['homeassistant',/homeassistant|(?:^|[^a-z])ha(?:os)?(?![a-z])|智能家居助手/],
 ['nas',/nas|私有云|家庭存储/],['硬盘',/硬盘|机械盘|固态盘|磁盘/],['电费',/电费|功耗|耗电|电价|用电|度电|多少电/],
 ['raid',/raid|阵列|校验盘|盘位/],['容量',/可用空间|容量|能存|能装多少|能用多少|剩多少/],
 ['手机',/手机|安卓|iphone/],['副屏',/副屏|扩展屏|第二块屏|第二屏|副显示器|扩展显示器|副显示屏|spacedesk/],
 ['3d打印',/3d打印|三维打印|3d建模/],['支架',/支架|托架/],['玩客云',/玩客云|onecloud/],
 ['虚拟机',/虚拟机/],['docker',/docker|容器/],['安装',/安装|装在|怎么装|部署/],
 ['米家',/米家|小米插件/],['接入',/接入|怎么接|集成/],['体脂秤',/体脂秤|体重秤/],['空调',/空调/],
 ['智驾',/智驾|辅助驾驶|自动驾驶/],['游戏',/游戏|ps5/],['影评',/影评|剧评|电影/],
 ['飞牛',/飞牛|fnos/],['备份',/备份|还原/],['扩容',/扩容|空间不足|空间不够/],
 ['激光雷达',/激光雷达|lidar/],['音箱',/音箱|音响|扬声器|audiorelay/],['电脑',/电脑|windows/],
 ['ai',/(?:^|[^a-z])ai(?![a-z])|大模型|人工智能/],['token',/token|词元|令牌/]
];
function questionTerms(s){
 return commonNames.filter(([,regex])=>regex.test(s)).map(([word])=>word)
}
function preferred(q){
 const has=pat=>pat.test(q);
 if(has(/气球ai导航|格子岛|交流qq群|数字生活家|期望氢气球|qwqqq|联系作者|作者是谁|ai交流群/))return 'about';
 if(has(/电费|耗电|几度电|多少电|多少度|多少瓦|用电量|功耗|电价|换机回本/))return 'power';
 if(has(/token|词元|令牌/)||has(/(?:^|[^a-z])ai(?![a-z])|大模型|api|人工智能|调用模型/)&&has(/多少钱|费用|成本|价格|报价|怎样收费|怎么收费|计费|用量|单价|预算|花费/))return 'ai-token-cost';
 if(has(/raid|磁盘阵列|硬盘阵列|盘位|tb换算|tib|块盘|几块硬盘/)||has(/硬盘|磁盘|nas|私有云/)&&has(/能用多少|能装多少|可用|容量|剩多少|多少空间|放多少|能存|计算器|冗余/))return 'nas-capacity';
 if(has(/spacedesk|副屏|副显示器|扩展屏|第二屏|第二块屏|扩展显示器|手机当屏幕|手机做显示器/))return 'phone-second-screen';
 if(has(/玩客云|armbian|onecloud/))return 'wancloud-storage';
 if(has(/支架|托架/)||has(/打印/) &&has(/角度|齿轮|尺寸|公差/))return 'print-phone-stand';
 if(has(/homeassistant|^ha(?:os)?(?![a-z])|智能家居/) && has(/米家|体脂秤|体重秤|空调|接入|怎么接|红外|开电脑/))return 'guide-home';
 if(has(/homeassistant|^ha(?:os)?(?![a-z])/)&&has(/安装|容器|部署|虚拟机|docker|nas|怎么装|os|备份/))return 'home-assistant-install';
 if(has(/家电接入|家电怎么接|智能家电|老家电/))return 'guide-home';
 if(has(/^(游戏|游戏评测|主机游戏|玩游戏)$/))return 'topic-games';
 if(has(/影评|剧评|读书笔记|书影音/))return 'topic-culture';
 if(has(/智驾|辅助驾驶|自动驾驶|汽车/))return 'topic-cars';
 if(has(/飞牛|fnos|选硬盘|硬盘怎么选|买硬盘/))return 'guide-nas';
 if(has(/旧手机|闲置手机/))return 'guide-phone';
 if(has(/3d打印|三维打印|拓竹/))return 'guide-print';
 return ''
}
let placeIndex;
function discovered(q){
 const words=String(q||'').trim().split(/\s+/).map(normalize).filter(Boolean);
 if(!words.length)return '';
 const query=words.join(''),best=preferred(query);
 if(!placeIndex)placeIndex=[...inSite,...rg.keys(),...stories.keys(),...topics.keys(),'about'].map(k=>{
  const b=handbooks.get(k),h=pageHeading(k),t=topics.get(k);
  const direct=normalize([h,partTitle(k),b?.title||'',t?.label||''].join(' '));
  const txt=normalize([searchDescription(k),b?.lead||'',...(b?.sections||[]).flat(),...(rg.get(k)?.options||[]).map(o=>o.title+' '+o.alias),k==='about'?'QWQQQ 格子岛 气球 AI 导航 数字生活家 联系作者':''].join(' '));
  return {k,direct,txt}
 });
 let hits=[];
 for(const {k,direct,txt} of placeIndex){
  const term=w=>w==='ha'?'homeassistant':w==='令牌'||w==='词元'?'token':w;
  const contains=(str,w)=>w==='ai'?/(?:^|[^a-z])ai(?![a-z])/.test(str):str.includes(term(w));
  const score=k===best?50:words.every(w=>contains(direct,w))?12:words.every(w=>contains(direct,w)||contains(txt,w))?6:0;
  if(score>0)hits.push({k,score})
 }
 const found=hits.sort((a,b)=>b.score-a.score).slice(0,4);
 if(!found.length)return '';
 return `<aside class="matched" aria-label="相关站内内容"><b>相关站内内容</b>${found.map(({k})=>{
  let name=handbooks.get(k)?.title||stories.get(k)?.title||topics.get(k)?.title||(rg.has(k)?discoveries.guides[rg.get(k).id][0]:partTitle(k));
  if(k==='about')name='期望氢气球、气球 AI 导航与格子岛';
  const kind=k==='power'||handbooks.get(k)?.tool?'计算器':topics.has(k)?'文章集':k==='about'?'作者':stories.has(k)?'连读':'指南';
  return go(k,`<small>${kind}</small><span>${esc(name)}</span>${icon('arrow')}`,'lean')
 }).join('')}</aside>`
}
const calcFields={
 raid:[['count','硬盘数量','块',4,2,48,1],['size','单盘容量','TB',8,0.001,1000,'any']],
 tokens:[['in','每次平均输入','Token',3000,0,100000000,1],['out','每次平均输出','Token',1000,0,100000000,1],['iPrice','每百万输入价格','元',2,0,100000,'any'],['oPrice','每百万输出价格','元',8,0,100000,'any'],['batch','每天调用次数','次',100,0,10000000,1],['days','计费天数','天',30,1,366,1]]
};
const unit=(num,digits=2)=>num.toLocaleString('zh-CN',{maximumFractionDigits:digits});
function calcReport(tool,nums){
 if(tool==='raid'){
  const [n,h]=nums;
  const raw=n*h;
  const layouts=[['RAID 0',n,'无'],['RAID 1',n===2?1:0,'1 块'],['RAID 5',n>=3?n-1:0,'1 块'],['RAID 6',n>=4?n-2:0,'2 块'],['RAID 10',n>=4&&n%2===0?n/2:0,'每对 1 块']];
  const lines=layouts.filter(a=>a[1]).map(([id,v,note])=>[id,unit(v*h,3),unit(v*h*1e12/2**40,3),note]);
  const heading=`原始总容量 ${unit(raw,3)} TB`;
  const help='仅比较同容量盘的常见布局。RAID 1 按双盘镜像，RAID 10 按偶数盘两两镜像。同一对损坏两块会丢数据。容量为扣除冗余后的理论上限，未扣除系统和格式化开销。';
  return {html:`<h3>${heading}</h3><table><caption class="sr">不同 RAID 的理论可用容量及允许损坏的硬盘数量</caption><thead><tr><th>方案</th><th>TB</th><th>TiB</th><th>容错</th></tr></thead><tbody>${lines.map(([id,tb,tib,remark])=>`<tr><th scope="row">${id}</th><td>${tb}</td><td>${tib}</td><td>${remark}</td></tr>`).join('')}</tbody></table><p>${help}</p>`,
  text:[`${n} 块 × ${h} TB，${heading}`,...lines.map(z=>`${z[0]} 可用 ${z[1]} TB（${z[2]} TiB），容错 ${z[3]}`),help].join('\n')}
 }
 const [i,o,a,b,n,d]=nums,x=i*a/1e6,y=o*b/1e6,day=(x+y)*n;
 const money=r=>r>0&&r<.00000001?'不足 0.00000001 元':r.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:8})+' 元';
 const heading=`${d} 天预计花费 ${money(day*d)}`;
 const lines=[['单次输入',money(x)],['单次输出',money(y)],['每次合计',money(x+y)],['每天合计',money(day)]];
 return {html:`<h3>${heading}</h3>${lines.map(([a,b])=>`<div class="receiptRow"><span>${a}</span><strong>${b}</strong></div>`).join('')}<p>费用 =（输入量 × 输入单价 + 输出量 × 输出单价）÷ 1,000,000 × 每天调用次数 × 天数。示例单价可改，未计缓存折扣、税费或额外服务。</p>`,
 text:[`输入 ${i}、输出 ${o} Token，单价分别为每百万 ${a}、${b} 元，每天 ${n} 次`,...lines.map(z=>z.join(' ')),heading].join('\n')}
}
function toolBox(type){
 const inputs=calcFields[type];
 return `<section class="miniCalc" data-calc="${type}"><div class="settings"><h2>${type==='raid'?'填入硬盘规格':'填入用量和单价'}</h2>
 <div class="inputs">${inputs.map(([key,label,suffix,val,min,max,step])=>`<label for="estimate-${key}">${label}<span class="numeric"><input id="estimate-${key}" type="number" inputmode="${step===1?'numeric':'decimal'}" min="${min}" max="${max}" value="${val}" step="${step}" required><span>${suffix}</span></span></label>`).join('')}</div>
 <div class="actions">${acts('calcReset','恢复示例','lean')}${acts('copyCalc',icon('copy')+'复制结果','pill plain','id="copyCalc"')}</div></div>
 <div id="calcResult" aria-live="polite" role="status">${calcReport(type,inputs.map(i=>i[3])).html}</div></section>`
}
function powerDetails(){
 return `<section class="powerDetails"><div><h2>24 小时开机，一天用几度电？</h2><p>按每度 0.60 元、每月 30 天、全年 365 天举例。整机平均功率每增加 1 瓦，一年就多用 8.76 度电，多花约 5.26 元。</p>
 <table><caption class="sr">不同功率的常开设备耗电量与电费示例</caption><thead><tr><th>功率</th><th>每天用电</th><th>每月电费</th><th>每年电费</th></tr></thead><tbody>${[5,10,12,20,30,45,60,100].map(w=>`<tr><th scope="row">${w} W</th><td>${unit(w*.024,3)} 度</td><td>${(w*.432).toFixed(2)} 元</td><td>${(w*5.256).toFixed(2)} 元</td></tr>`).join('')}</tbody></table></div>
 <div><h2>功率应该填哪一个？</h2><p>电源上写的 300 W 是它能提供的功率。想知道这台 NAS 日常花多少电费，可以让计量插座记一周，覆盖硬盘休眠、备份和看片的时间。</p><p>假设 7 天一共用了 3.36 度电，平均功率就是 3.36 × 1000 ÷ 168 = 20 W。把 20 填到上面，按你家的电价再算。</p><h2>只为了省电，值得换机器吗？</h2><p>以 45 W 换成 12 W 为例，按上表电价每年省 173.45 元。多花 600 元，大约 3.46 年能省回来。如果只打算用两年，电费差额约为 347 元，还补不上换机成本。</p></div></section>${moreOn(['nas-capacity','guide-nas','guide-box'],'准备组一台 NAS？')}`
}

const known=['index','guide','articles','about','power',...series.map(s=>s.id),...rg.keys(),...yrMap.keys(),...topics.keys(),...handbooks.keys(),...byNote.keys()];
const day=d=>d.replace(/-/g,'.');
const labelCats=Object.entries(cats);
const phrase='期望氢气球';
function url(s='index',args={}){
 const query=new URLSearchParams();
 for(const [k,v] of Object.entries(args))if(v!==undefined&&v!==null&&v!==''&&v!==false)query.set(k,String(v));
 return (portable?'#'+s:s==='index'?'./':s+'.html')+(query.toString()?'?'+query:'')
}
const go=(s,t,cls='',params={})=>'<a class="'+cls+'" href="'+esc(url(s,params))+'">'+t+'</a>';
const openLink=(it,text,cls='')=>it.note?go(it.url,text,cls):'<a class="'+cls+'" href="'+esc(it.url)+'" target="_blank" rel="noreferrer noopener" title="'+esc(it.title)+'">'+text+'</a>';
const acts=(act,body,cls='',attr='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" '+attr+'>'+body+'</button>';
const titled=t=>'title="'+esc(t)+'" aria-label="'+esc(t)+'"';
const navName=s=>s==='index'?'首页':s==='guide'||s==='power'||rg.has(s)||handbooks.has(s)||stories.has(s)?'折腾指南':s==='about'?'关于我':s==='articles'||topics.has(s)||byNote.has(s)||yrMap.has(s)?'文章':'专题';
const short={le2:'手机',ac:'客厅',lidar:'雷达',print:'打印'};
const articlesPerPage=18;
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s·——_，。！？【】“”「」《》、*~.,\-:+\/\[\]()（）]/g,'');
const terms=new Map(rows.map(r=>[key(r),[r.title,r.category==='h'?'':cats[r.category],r.date]]));
for(const n of notes)terms.get(n.id).push(n.body,'站内随笔 三言两语');
for(const it of jobs)terms.get(it.ref)?.push(it.title,it.alias);
for(const [word,ids] of Object.entries(D.aliases||{}))for(const id of ids)terms.get(id)?.push(word);
const corpus=rows.map(r=>{let term=terms.get(key(r)).join(' '),norm=normalize(term);
 if(norm.includes('homeassistant')||/(?:^|[^a-zA-Z])HA(?:$|[^a-zA-Z])/.test(r.title))norm+='ha智能家居homeassistant';
 if(/nas|飞牛|群晖/i.test(term))norm+='nas';
 if(/电影|影评|观后感|剧集|影视/.test(term))norm+='电影影评';
 return [r,norm]});
const filterRows=(opts={},saved=new Set())=>{
 const words=String(opts.q||'').trim().split(/\s+/).map(normalize).filter(Boolean);
 let list=corpus.filter(([r,str])=>(!opts.c||opts.c===r.category)&&(!opts.y||r.date.startsWith(opts.y))&&(!opts.save||saved.has(key(r)))&&words.every(w=>str.includes(w))).map(z=>z[0]);
 if(!list.length&&words.length&&!opts.save){
  const terms=questionTerms(words.join(''));
  if(terms.length>=2)list=corpus.filter(([r,str])=>(!opts.c||opts.c===r.category)&&(!opts.y||r.date.startsWith(opts.y))&&terms.every(w=>str.includes(w))).map(z=>z[0])
 }
 if(opts.old)list.reverse();return list
};
function top(page){
 const nav=[['index','首页'],['guide','折腾指南'],['articles','文章'],['about','关于我']];
 return `<a class="skip" href="#main">跳到正文</a><header><div class="frame bar">
 ${go('index',MARK+'<span>QWQQQ<span class="suffix">.me</span></span>','brand')}
 <nav aria-label="主导航">${nav.map(([k,t])=>'<a href="'+url(k)+'" '+(navName(page)===t?'aria-current="page"':'')+'>'+t+'</a>').join('')}</nav>
 <div class="utilities">
 ${acts('search',icon('search')+'<span>搜索</span><kbd>/</kbd>','find',titled('搜索文章'))}
 ${acts('theme',icon('moon','night')+icon('sun','day'),'theme iconBtn',titled('切换明暗主题'))}
 </div></div></header>`
}
const footer=()=>`<footer><div class="frame foot">
 <div>${go('index',MARK+'<b>QWQQQ.me</b>','smallmark')} <span class="quiet">© ${rows.at(-1).date.slice(0,4)}–${Math.max(2027,Number(rows[0].date.slice(0,4)))} ${esc(bio.name)}</span></div>
 <nav aria-label="页脚">${go('about','关于我')}${acts('contact','公众号')}${portable?acts('feed',icon('rss')+'RSS'):('<a href="feed.xml">'+icon('rss')+'RSS</a>')}${acts('top',icon('up'),'iconBtn',titled('回到顶部'))}</nav></div></footer>`;
const band=(title,right='',n=2)=>`<div class="sectionhead"><h${n}>${title}</h${n}>${right}</div>`;
const back=(s,l)=>go(s,icon('left')+l,'subback');
const titleBlock=(heading,copy,pre='')=>`<div class="intro">${pre}<h1>${heading}</h1>${copy?'<p>'+copy+'</p>':''}</div>`;
const contactCTA=()=>acts('contact',icon('talk')+'数字生活家','pill plain');
const dateLabel=x=>`<time datetime="${x}">${day(x)}</time>`;
const serial=l=>String(l).padStart(2,'0');
const marker=name=>`<span class="spot spot-${name}">${icon(name)}</span>`;
function hero(){
 const letters=['Q','W','Q','Q','Q'];
 return `<section class="hero"><div class="introduct"><div class="hello"><i></i>你好，我是</div>
 <h1 class="name" aria-label="期望氢气球">${Array.from(phrase).map((letter,i)=>`<span aria-hidden="true"><small data-letter="${letters[i]}"></small>${letter}</span>`).join('')}</h1>
 <p class="bio">${esc(bio.slogan)}</p>
 <div class="heroActions">${go('articles','读我的文章'+icon('arrow'),'pill dark')}${acts('random',icon('shuffle')+'随机翻一篇','pill plain')}</div></div>
 <div class="scene">${DESK}</div></section>`
}
function bookMark(r,saved=new Set()){
 const on=saved.has(key(r)),title=on?'取消稍后读':'加入稍后读';
 return acts('save',icon('bag'),'iconBtn bookmark','data-id="'+key(r)+'" aria-pressed="'+on+'" '+titled(title+' · '+r.title))
}
function oneArticle(r,saved) {
 return `<li class="row" data-item="${key(r)}">${openLink(r,`<span class="rowdate">${dateLabel(r.date)}</span><span class="rowtitle">${esc(r.title)}${icon(r.note?'arrow':'corner')}</span><span class="tag">${r.note?'站内随笔':cats[r.category]}</span>`,'articlelink')}${bookMark(r,saved)}</li>`
}
function featureList(n=0){
 let ft=features[n]||features[0];
 return ft.ids.map((id,i)=>{
  let p=stories.get(id),r=items.get(id);if(!p&&!r)return '';
  const txt=p?p.title:r.title,desc=p?p.intro:D.recommended[id];
  const h=`<div class="num">${serial(i+1)}</div><div class="recbody"><h3>${esc(txt)}</h3><p>${esc(desc||'')}</p></div><div class="r-arrow">${icon(p?'arrow':'corner')}</div>`;
  return p?go(id,h,'recline'):openLink(r,h,'recline')
 }).join('')
}
function deviceNav(selected='',mode='grid'){
 return `<div class="pickers ${mode}">${devices.map(d=>go('guide-'+d.id,icon(d.icon)+'<span>'+d.name+'</span>'+(mode==='list'?icon('arrow'):''),'pick '+(d.id===selected?'selected':''))).join('')}</div>`
}
function qqLink(){
 return bio.qqInvite?`<a class="qqLink" href="${esc(bio.qqInvite)}" rel="noopener noreferrer" target="_blank">${icon('group')}<span>加入 AI 交流 QQ 群</span>${icon('corner')}<span class="sr">新窗口打开</span></a>`:''
}
function projects(expanded=false){
 const websites=[
  {name:'气球 AI 导航',domain:'qwqqq.cn',href:'https://qwqqq.cn/',type:'ai',text:expanded?bio.aiStory:bio.aiIntro},
  {name:'格子岛',domain:'gezidao.cn',href:'https://gezidao.cn/zh/',type:'grid',text:expanded?bio.gridStory:bio.gridIntro}
 ];
 return `<section class="projects${expanded?' longer':''}" aria-labelledby="projects-title">
 <div class="projectHead"><h2 id="projects-title">我做的网站</h2>${expanded?'':qqLink()}</div><div class="projectList">
 ${websites.map(w=>`<a class="product product-${w.type}" href="${w.href}" rel="noopener noreferrer" target="_blank">
 <div class="productTop">${siteMarks[w.type]}<div class="productNames"><h3>${w.name}</h3><span>${w.domain}</span></div><div class="jump">${icon('corner')}<span class="sr">新窗口打开</span></div></div>
 <p>${esc(w.text)}</p></a>`).join('')}</div></section>`
}
function home(){
 return `${hero()}${projects()}<section class="homegrid"><div class="recs">
 ${band('挑几篇读',go('articles','所有文章'+icon('arrow'),'lean'))}
 <div class="filters ribbons" role="group" aria-label="精选分类">${features.map((t,i)=>acts('features',esc(t.name),'chip','aria-pressed="'+(!i)+'" data-tab="'+i+'"')).join('')}</div>
 <div id="features">${featureList()}</div>
 </div>
 <aside class="side">
 <div class="guidenote"><div class="topline"><span>${icon('tools')} 折腾指南</span>${go('guide',icon('arrow')+'<span class="sr">查看全部折腾指南</span>','iconBtn')}</div>
 <h2>你手边有什么？</h2><p>选一样，看看我拿它做过什么。</p>${deviceNav()}
 </div>
 ${go('phone-second-screen','<div class="powicon">'+icon('phone')+'</div><div><span>不用刷机</span><b>旧手机怎么当电脑副屏？</b></div>'+icon('arrow'),'screenlink')}
 </aside></section>
 ${homeTools()}
 ${tinyNotes(true)}
 <section class="recent">${band('最近写的',go('articles','翻翻 '+rows.length+' 篇文章'+icon('arrow'),'lean'))}
 <ul class="rows">${external.slice(0,5).map(r=>oneArticle(r)).join('')}</ul></section>
 <section class="themeBlock"><h2>按话题读文章</h2>${topicLinks()}</section>
 <section class="invitation"><div><h2>在微信里接着聊。</h2><p>我也在公众号「数字生活家」发文章。想问点什么，直接给我留言就好。</p></div>${contactCTA()}</section>`
}
function tinyNotes(few=false){
 const show=notes.slice(0,few?2:3);
 return show.length?`<section class="mininotes">${band('三言两语',notes.length>show.length?go('articles','所有随笔'+icon('arrow'),'lean',{q:'站内随笔'}):'')}${show.map(n=>`<article>${dateLabel(n.date)}<div><h3>${go(n.id,esc(n.title)+' '+icon('arrow'),'noteTitle')}</h3><p>${esc(excerpt(n.body))}</p></div></article>`).join('')}</section>`:''
}
function excerpt(text){const a=Array.from(text);return a.length>96?a.slice(0,96).join('')+'…':text}
function readNote(n){
 return `<article class="narrow story">${trail(n.id)}<div class="storytag">三言两语　 / 　${dateLabel(n.date)}</div><h1>${esc(n.title)}</h1><p class="opener noteText">${esc(n.body)}</p><div class="under"><b>期望氢气球</b>${bookMark(items.get(n.id))}</div><div class="nextstory">${back('index','回首页')}${go('articles','站内随笔'+icon('arrow'),'lean',{q:'站内随笔'})}</div></article>`
}
function guide(page){
 const d=rg.get(page);
 return `<div class="subpage guide">${titleBlock(d?esc(discoveries.guides[d.id][0]):'折腾指南',d?esc(discoveries.guides[d.id][2]):'看看手边有什么闲置设备，选一样开始。每个玩法都列了准备清单和原文。',trail(page))}
 ${d?deviceNav(d.id,'group'):''}
 ${d?`<div class="innerGrid"><div><h2 class="devheading">${marker(d.icon)} ${d.name}</h2><p class="lead">${d.subtitle}</p>
 <div class="filters levels" role="group" aria-label="筛选难度">${['全部','轻松','动手','进阶'].filter(l=>l==='全部'||d.options.some(t=>t.level===l)).map(l=>acts('level',l,'chip','data-lv="'+l+'" aria-pressed="'+(l==='全部')+'"')).join('')}</div>
 <div id="tasks">${d.options.map((job,i)=>taskRow(job,i)).join('')}</div></div>
 <aside class="guideSide"><h3>找一个合适的起点</h3><p><b>轻松</b>　先看经验，或装软件试试。</p><p><b>动手</b>　需要配置环境或准备零件。</p><p><b>进阶</b>　涉及硬件适配、代码或刷机。</p>
 <hr><p>记录写于当时的系统版本。动手前先确认型号、备份数据。老电池若有鼓包或异常发热，请停止使用。</p>
 ${go('power',icon('bolt')+'算一下常开电费'+icon('arrow'),'lean flexline')}</aside></div>`:
 `<div class="guideMenu">${devices.map(k=>go('guide-'+k.id,`<div>${marker(k.icon)}<h2>${k.name}</h2></div><p>${k.options.slice(0,3).map(o=>esc(o.title)).join(' · ')}</p><span class="lean">${k.options.length} 个选择 ${icon('arrow')}</span>`,'guideCard')).join('')}</div>`}
 ${d?moreOn(discoveries.guides[d.id][3],'接下去可以试试'):bookLinks()}
 ${!d?`<div class="invitation"><div><h2>先把电费算清楚</h2><p>旧电脑改成服务器，长期开机得花多少钱？拿自己的数字试一下。</p></div>${go('power',icon('bolt')+'电费计算器','pill dark')}</div>`:''}</div>`
}
function taskRow(job,i){
 const r=items.get(job.ref);
 return `<article class="task" data-level="${job.level}"><div class="taskpre"><span>${serial(i+1)}　/　${job.level}</span>${dateLabel(r.date)}</div><h3>${esc(job.title)}</h3><p>${esc(job.lead)}</p><p class="need">${esc(job.need)}</p><div class="actions">${openLink(r,'看原文'+icon('corner'),'lean')}${job.series?go(job.series,'连起来读'+icon('arrow'),'lean'):''}${bookMark(r)}</div></article>`
}
function story(s){
 return `<article class="narrow story">${trail(s.id)}<div class="storytag">${icon('book')}${s.kicker}　 / 　${s.parts.length} 篇连读</div><h1>${esc(s.title)}</h1>
 <p class="opener">${esc(s.preface)}</p>
 <ol class="parts">${s.parts.map((p,i)=>{const r=items.get(p.id);return `<li><span class="nstep">${serial(i+1)}</span><div class="part">
 ${dateLabel(r.date)}<h2>${esc(p.title)}</h2><p>${esc(p.body)}</p><div class="under">${openLink(r,esc(r.title)+icon('corner'),'source')}${bookMark(r)}</div></div></li>`}).join('')}</ol>
 <aside class="after"><p>${esc(s.end)}</p>${go(s.device?'guide-'+s.device:'guide','按设备找更多玩法'+icon('arrow'),'lean')}</aside>${moreOn(discoveries.series[s.id]?.[2]||[])}</article>`
}
function about(){
 return `<article class="narrow about">${trail('about')}<div class="identity">${MARK}<div><div class="eyebrow">Q W Q Q Q</div><h1>我是${esc(bio.name)}。</h1></div></div>
 ${bio.about.map(a=>'<p>'+esc(a)+'</p>').join('')}
 ${projects(true)}<h2>最近在折腾什么</h2><p>${esc(bio.now)}</p>
 ${bio.nowLink&&items.has(bio.nowLink)?openLink(items.get(bio.nowLink),'读这篇记录'+icon('corner'),'lean'):''}
 ${tinyNotes()}<h2>如果是第一次来</h2>
 ${[stories.has('le2')?go('le2','看看一部旧手机的几次改造'+icon('arrow'),'lineLink'):go('guide','翻翻折腾指南'+icon('arrow'),'lineLink'),go('articles','看看我对汽车的想法'+icon('arrow'),'lineLink',{c:'c'}),go('articles','找篇游戏评价'+icon('arrow'),'lineLink',{c:'g'}),go('articles','翻翻影评和读书笔记'+icon('arrow'),'lineLink',{c:'f'})].join('')}
 <h2>找到我</h2><p>${esc(bio.contact)}</p><div class="actions">${contactCTA()}${portable?acts('feed',icon('rss')+'订阅文章','pill plain'):('<a class="pill plain" href="feed.xml">'+icon('rss')+'RSS 订阅</a>')}</div>
 ${bio.qqInvite?`<div class="groupInvite"><h3>一起聊 AI</h3><p>最近在用什么模型，试了哪些新工具？欢迎来 QQ 群里聊聊。</p><div class="actions">${qqLink()}${acts('copyGroup',icon('copy')+'复制邀请链接','lean')}</div></div>`:''}
 <p class="quiet footnote">文章目录保留了「数字生活家」的原创文章标题和发表日期。文中的经验和看法写于当时，详细内容以原文为准。本站不需要登录，稍后读只保存在当前浏览器里。</p></article>`
}
function artList(v={},saved=new Set()){
 const list=filterRows(v,saved),len=list.length,total=Math.max(1,Math.ceil(len/articlesPerPage)),p=Math.min(total,Math.max(1,Number.parseInt(v.p)||1)),a=(p-1)*articlesPerPage,b=Math.min(p*articlesPerPage,len);
 const pages=new Set([1,total,p-1,p,p+1]);if(p<=2)pages.add(3);if(p>=total-1)pages.add(total-2);
 const numbers=[...pages].filter(i=>i>=1&&i<=total).sort((a,b)=>a-b);
 const pageLink=(n,k,alt)=>`<button type="button" ${n===p?'aria-current="page"':''} aria-label="${alt||'第 '+n+' 页'}" data-num="${n}">${k}</button>`;
 const extra=v.q&&!v.save&&!v.c&&!v.y&&p===1?discovered(v.q):'';
 if(!len&&extra)return extra+`<div class="summary resultHelp"><span role="status" aria-live="polite">已找到相关站内内容。文章目录中没有匹配的标题。</span>${acts('reset','显示全部文章','lean')}</div>`;
 return `${extra}<div class="summary"><span role="status" aria-live="polite">${len?'共 '+len+' 篇　·　第 '+(a+1)+'–'+b+' 篇':v.save&&!saved.size?'还没有标记文章':'没有符合条件的文章'}</span>${acts('order',icon('sort')+(v.old?'最早在前':'最新在前'),'lean')}</div>
 ${len?`<ul class="rows">${list.slice(a,b).map(r=>oneArticle(r,saved)).join('')}</ul>
 ${total>1?`<nav class="pagination" aria-label="文章翻页">${p>1?pageLink(p-1,icon('left'),'上一页'):''}${numbers.map((n,i)=>(i&&n-numbers[i-1]>1?'<span>…</span>':'')+pageLink(n,n)).join('')}${p<total?pageLink(p+1,icon('arrow'),'下一页'):''}</nav>`:''}`:
 `<div class="noresults">${icon(v.save?'bag':'search')}<h2>${v.save&&!saved.size?'喜欢的文章，先放在这里':'试个短一点的词？'}</h2><p>${v.save&&!saved.size?'点文章旁边的书签，就能留到以后再读。':'试试「旧手机」「Home Assistant」「智驾」或「洛基」。'}</p>${acts('reset','显示全部文章','pill plain')}</div>`}`
}
function articles(v={},saved=new Set()){
 const years=[...new Set(rows.map(o=>o.date.slice(0,4)))];
 return `<div class="subpage archive">${titleBlock('数字生活家文章目录',notes.length?'随笔和指南在本站读，公众号文章打开微信原文。':'搜文章、站内指南或计算器。点书签把喜欢的文章留到以后读。',trail('articles'))}
 <div class="searchbox">${icon('search')}<input id="term" type="search" aria-label="搜索文章" placeholder="搜文章和指南，试试旧手机副屏、NAS 电费……" maxlength="100" autocomplete="off" value="${esc(v.q)}">${acts('reset','清空','clear')}</div>
 <div class="filters topics" role="group" aria-label="文章分类">${[['','全部'],...labelCats].map(([c,t])=>acts('category',t,'chip','data-c="'+c+'" aria-pressed="'+((v.c||'')===c)+'"')).join('')}</div>
 <div class="filters refiners"><label><select id="year" aria-label="年份"><option value="">所有年份</option>${years.map(y=>'<option value="'+y+'" '+(v.y===y?'selected':'')+'>'+y+' 年</option>').join('')}</select>${icon('down')}</label>
 ${acts('saved',icon('bag')+'稍后读 <span id="scount">'+saved.size+'</span>','chip store','aria-pressed="'+!!v.save+'"')}${acts('random',icon('shuffle')+'随机翻一篇','lean')}</div>
 <div id="results">${artList(v,saved)}</div><section class="themeBlock"><h2>按话题读文章</h2>${topicLinks()}</section>${yearNav()}${bookLinks('all')}<p class="footnote quiet">文章索引更新至 ${day(rows[0].date)} · 微信可能要求在微信中打开原文。稍后读保存在这个浏览器里。</p></div>`
}
function yearNav(current=''){
 return `<nav class="yearNav" aria-label="按年浏览全部标题"><b>按月翻旧文</b>${[...yrMap].map(([k,y])=>k===current?'<span aria-current="page">'+y+' 年</span>':go(k,y+' 年'+icon('arrow'),'lean')).join('')}</nav>`
}
function yearView(k){
 const year=yrMap.get(k),yearRows=rows.filter(r=>r.date.startsWith(year)),months=new Map();
 for(const r of yearRows){const m=Number(r.date.slice(5,7));if(!months.has(m))months.set(m,[]);months.get(m).push(r)}
 const list=[...months].map(([m,rr])=>`<section class="month" id="m${m}"><h2>${m} 月 <small>${rr.length} 篇</small></h2><ul>${rr.map(r=>`<li><time datetime="${r.date}">${r.date.slice(5).replace('-','.')}</time>${openLink(r,esc(r.title)+(r.note?' <small>站内随笔</small>':''))}</li>`).join('')}</ul>${acts('top','回到顶部'+icon('up'),'lean')}</section>`).join('');
 return `<div class="subpage archive yearView">${titleBlock(year+' 年写过的文章','共 '+yearRows.length+' 篇。选一个月份，翻翻当时在想什么。',trail(k))}
 ${yearNav(k)}<nav class="monthNav" aria-label="跳到月份">${[...months.keys()].map(m=>'<a class="chip" href="#m'+m+'" data-month="m'+m+'">'+m+' 月</a>').join('')}</nav>
 ${list}${yearNav(k)}</div>`
}
function tally(w1,w2,h,p,c){
 const k1=w1*h*365/1000,k2=w2*h*365/1000,a=k1*p,b=k2*p,save=(w1-w2)*h*365/1000*p;
 let comment;
 if(save===0)comment='按这个用法，两台设备的电费相同。';
 else if(save<0)comment='换机后电费更高，靠省电收不回购机成本。';
 else if(c===0)comment='换机不额外花钱，从第一天起就省电费。';
 else if(c/save>100)comment='只看电费，要超过 100 年才能回本。';
 else if(c/save<1/365)comment='只看电费，一天内就能回本。';
 else if(c/save<1/12)comment='只看电费，大约 '+Math.ceil(c/save*365)+' 天能回本。';
 else if(c/save<1)comment='只看电费，大约 '+(c/save*12).toFixed(1)+' 个月能回本。';
 else comment='只看电费，大约 '+(c/save).toFixed(2)+' 年能回本。';
 return {k1,k2,a,b,save,comment}
}
function billEstimate(nums){
 const [w1,w2,h,p,c]=nums,{k1,k2,a,b,save,comment}=tally(...nums);
 const dec=x=>x>0&&x<.005?'不足 0.01':x.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
 const lines=[['现有设备',dec(k1)+' 度 / 年'],['每天用电',dec(k1/365)+' 度'],['每月电费（30 天）',dec(a/365*30)+' 元'],['每年电费',dec(a)+' 元'],['替代设备',dec(k2)+' 度 / 年'],['每天用电',dec(k2/365)+' 度'],['每月电费（30 天）',dec(b/365*30)+' 元'],['每年电费',dec(b)+' 元']];
 const summary=save<0?'换机后每年多花':'换机后每年可省';
 const html='<div class="unitpill">'+icon('bolt')+summary+'</div><strong class="big">¥ '+dec(Math.abs(save))+'</strong>'+lines.map(r=>'<div class="receiptRow"><span>'+r[0]+'</span><strong>'+r[1]+'</strong></div>').join('')+'<p class="explain">'+comment+'</p>';
 const text=['常开设备用电估算 · 365 天',w1+' W 换成 '+w2+' W，每天 '+h+' 小时，每度 '+p+' 元，另花 '+c+' 元。',...lines.map(x=>x.join(' ')),summary+' '+dec(Math.abs(save))+' 元。'+comment].join('\n');return {html,text}
}
function power(){
 const control=(name,label,unit,init,max,step='any')=>`<label for="${name}">${label}<span class="numeric"><input id="${name}" data-initial="${init}" type="number" min="0" max="${max}" step="${step}" inputmode="decimal" value="${init}"><span>${unit}</span></span></label>`;
 return `<div class="subpage power">${titleBlock('NAS 电费计算器','准备拿旧电脑当 NAS，还是再买台低功耗小主机？算算每天、每月和每年差多少电费。',trail('power'))}
 <div class="calculator"><div class="settings"><h2>换成你的数字</h2>
 <p class="subhint">示例数字可以改。功率填整机的平均功率，用计量插座实测更准。</p>
 <div class="inputs">${control('watts','现有设备功率','瓦',45,100000)}${control('watts2','替代设备功率','瓦',12,100000)}
 ${control('hours','每天开机时间','小时',24,24)}${control('price','每度电价','元',0.6,100)}
 </div>${control('cost','换设备额外花费（可抵扣旧机残值）','元',600,10000000)}
 <div class="actions">${acts('powerReset','恢复示例','lean')}${acts('copyBill',icon('copy')+'复制结果','pill plain','id="copyBill"')}</div>
 <p class="subhint" id="shareHint" hidden>链接包含上面五个数字。对方打开就能换成自己的数字算。</p><p class="warn" role="alert" id="powerErr"></p></div>
 <div id="powerResult" class="receipt" role="status" aria-live="polite">${billEstimate([45,12,24,0.6,600]).html}</div></div>
 <p class="footnote quiet">全年用电量 = 整机平均瓦数 × 每天开机小时 × 365 ÷ 1000。电费按同一电价估算，回本时间只比较电费差额。未计阶梯电价、停机、利息、维护和折旧。</p>
 ${powerDetails()}
 ${D.powerArticles.length?'<h2>也可以读读</h2><ul class="rows">'+D.powerArticles.map(id=>oneArticle(items.get(id))).join('')+'</ul>':''}</div>`
}
const documentTitle=searchTitle,describe=searchDescription;
function draw(k,v={},saved=new Set()){
 let content=k==='index'?home():k==='about'?about():k==='guide'||rg.has(k)?guide(k):handbooks.has(k)?handbookPage(handbooks.get(k)):topics.has(k)?topicView(topics.get(k)):k==='articles'?articles(v,saved):yrMap.has(k)?yearView(k):stories.has(k)?story(stories.get(k)):byNote.has(k)?readNote(byNote.get(k)):k==='power'?power():`<div class="narrow missing"><h1>没找到这一页。</h1>${back('index','去首页看看')}</div>`;
 return top(k)+`<main id="main" data-page="${esc(k)}" class="frame" tabindex="-1">${content}</main>`+footer()
}
return {known,rows,handbooks,topics,rg,yrMap,byNote,calcReport,calcFields,partTitle,crumbs,pageHeading,billEstimate,draw,artList,filterRows,featureList,url,icon,esc,items,stories,openLink,bookMark,go,acts,navName,key,documentTitle,describe,day,MARK,deviceNav};
}

function mountQSite(D,portable,initial){
'use strict';
const core=QWQQQ(D,portable);
const {known,draw,artList,filterRows,featureList,url,icon,esc,items,stories,openLink,bookMark,go,acts,key,documentTitle,day}=core;
const $=s=>document.getElementById(s);
const many=(s,orig=document)=>Array.from(orig.querySelectorAll(s));
const site=$('website'),dlg=$('dialog'),body=$('dbody'),modalTitle=$('modalTitle');
const saveKey='qwqqq-reading-list-v1',themeKey='qwqqq-theme-v1';
let saved=new Set(),toastTimeout=0,active=initial,opts={},currentRandom=null,billText='',scrollAfter=false;
try{const v=JSON.parse(localStorage.getItem(saveKey)||'[]');if(Array.isArray(v))saved=new Set(v.filter(s=>items.has(s)))}catch{}
function flash(s){clearTimeout(toastTimeout);$('toast').textContent=s;toastTimeout=setTimeout(()=>$('toast').textContent='',2800)}
function broadcast(text){if(dlg.open){const stat=$('msgNote');if(stat){stat.textContent=text;return}}flash(text)}
function dialog(title,html){
 modalTitle.textContent=title;
 body.innerHTML=html+'<p class="note" id="msgNote" role="status"></p>';
 if(!dlg.open){document.body.classList.add('locked');dlg.showModal()}dlg.scrollTop=0
}
function close(){if(dlg.open)dlg.close();document.body.classList.remove('locked')}
dlg.addEventListener('close',()=>{document.body.classList.remove('locked');body.replaceChildren()});
dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const rect=dlg.getBoundingClientRect();if(e.clientX<rect.left||e.clientY<rect.top||e.clientX>rect.right||e.clientY>rect.bottom)close()});
const readParams=()=>{
 const raw=portable?location.hash.slice(1):(initial+location.search),[page,query]=raw.split('?'),newOpts={};
 const params=new URLSearchParams(query||'');
 const q=params.get('q'),c=params.get('c'),y=params.get('y');
 if(q)newOpts.q=q.slice(0,100);
 if(c&&Object.hasOwn(D.categories,c))newOpts.c=c;
 if(y&&/^20\d{2}$/.test(y))newOpts.y=y;
 if(params.get('save')==='1')newOpts.save=1;
 if(params.get('old')==='1')newOpts.old=1;
 const num=parseInt(params.get('p'));if(num>=2&&num<100000)newOpts.p=num;
 return [known.includes(page)?page:page==='404'?'404':'index',newOpts];
};
const pushURL=(page,params={},replace=false)=>{
 const address=url(page,params);
 try{history[replace?'replaceState':'pushState'](null,'',address);return true}catch{return false}
};
function refreshMarks(){
 for(const b of many('button[data-act="save"]')){
  const it=items.get(b.dataset.id);if(!it)continue;
  const state=saved.has(key(it));b.setAttribute('aria-pressed',String(state));
  const title=(state?'取消稍后读':'加入稍后读')+' · '+it.title;
  b.title=title;b.setAttribute('aria-label',title)
 }
 if($('scount'))$('scount').textContent=saved.size;
}
function render(force=false,top=true){
 const [k,v]=readParams();active=k;opts=v;
 if(force||k!==initial||(k==='articles'&&Object.keys(v).length))site.innerHTML=draw(k,v,saved);
 document.title=documentTitle(k);refreshMarks();
 if(k==='power')prepareBill();
 if($('calcResult'))updateCalc();
 if(top){window.scrollTo({top:0,behavior:'instant'});$('main')?.focus({preventScroll:true})}
}
function navigate(page,args={},focusSearch=false){
 if(portable){
  if(!pushURL(page,args)&&location.hash!==url(page,args)){location.hash=url(page,args).slice(1);return}
  render(true,true);
  if(focusSearch)$('term')?.focus();
 }else location.assign(url(page,args)+(focusSearch?'#term':''))
}
function showList(updateHistory=true,up=false){
 if(!$('results'))return;
 if(updateHistory)pushURL('articles',opts,!up);
 $('results').innerHTML=artList(opts,saved);
 if($('scount'))$('scount').textContent=saved.size;
 for(const b of many('[data-act="category"]'))b.setAttribute('aria-pressed',String(b.dataset.c===(opts.c||'')));
 many('[data-act="saved"]').forEach(b=>b.setAttribute('aria-pressed',String(Boolean(opts.save))));
 if(up){$('results').scrollIntoView({block:'start'});const first=document.querySelector('#results .articlelink');first?.focus({preventScroll:true})}
}
function updateQuery(k,val){
 if(val)opts[k]=val;else delete opts[k];
 delete opts.p;showList();
}
function search(){
 if(active==='articles'){$('term').focus();$('term').select();$('term').scrollIntoView({block:'center'});return}
 navigate('articles',{},true)
}
function randomRow(){
 const list=(active==='articles'?filterRows(opts,saved):core.rows);
 if(!list.length){flash('这里没有文章，换个筛选条件试试。');return}
 let r=list[Math.floor(Math.random()*list.length)];
 if(list.length>1&&r===currentRandom)r=list[(list.indexOf(r)+1)%list.length];currentRandom=r;
 dialog('随机翻到这一篇',`<div class="articlemeta"><span>${day(r.date)}　·　${esc(D.categories[r.category])}</span>${bookMark(r,saved)}</div>
 <h3>${esc(r.title)}</h3><p class="note">${r.note?'站内随笔 · 期望氢气球':'微信原文 · 数字生活家'}</p><div class="actions">${openLink(r,'读这篇'+icon(r.note?'arrow':'corner'),'pill dark')}${list.length>1?acts('random',icon('shuffle')+'再翻一篇','pill plain'):''}</div>`)
}
function mark(id){
 if(!items.has(id))return;
 const current=saved.has(id);
 if(current)saved.delete(id);else saved.add(id);
 let success=true;
 try{localStorage.setItem(saveKey,JSON.stringify([...saved]))}catch{success=false}
 broadcast((current?'已从稍后读移除':'已加入稍后读')+(success?'':'，本次打开期间有效'));
 refreshMarks();if(active==='articles'&&opts.save)showList()
}
async function copyText(t){
 if(!t)return;
 try{await navigator.clipboard.writeText(t);broadcast('已复制')}
 catch{
  if(!dlg.open)dialog('手动复制','<p>长按或按快捷键复制选中的文字。</p>');
  let area=$('fallback');
  if(!area){area=document.createElement('textarea');area.readOnly=true;area.className='backup';area.id='fallback';area.setAttribute('aria-label','要复制的内容');body.append(area)}
  area.value=t;area.focus();area.select();area.setSelectionRange(0,t.length)
 }
}
function contact(){
 dialog('在微信里找到我',`<p>${esc(D.profile.contact)}</p>
 <div class="helper">${esc(D.profile.account)}</div>
 <div class="actions">${acts('copyName',icon('copy')+'复制公众号名','pill dark')}${openLink(D.rows[0],'打开一篇原文'+icon('corner'),'pill plain')}</div>
 <p class="note">也可以打开原文，点文章顶部的「数字生活家」。</p>`)
}
function feed(){dialog('RSS 订阅','<p>网站上线后，把下面的网址粘贴到 RSS 阅读器里，就能订阅最新文章。当前是本地预览。</p><div class="helper">https://qwqqq.me/feed.xml</div><div class="actions">'+acts('copyFeed',icon('copy')+'复制订阅地址','pill dark')+'</div>')}
function theme(){
 const next=document.documentElement.dataset.mode==='dark'?'light':'dark';
 document.documentElement.dataset.mode=next;try{localStorage.setItem(themeKey,next)}catch{}
}
const fieldNames=['watts','watts2','hours','price','cost'];
const shareable=!portable&&/^https?:$/.test(location.protocol);
function prepareBill(){
 const fields=fieldNames.map($);
 if(shareable){
  $('copyBill').innerHTML=icon('copy')+'复制结果和链接';
  $('shareHint').hidden=false;
  const hash=location.hash;
  if(hash.startsWith('#bill=')){
   const raw=hash.slice(6).split(',');
   const valid=raw.length===5&&raw.every((val,i)=>/^(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(val)&&val.length<=30&&Number.isFinite(+val)&&+val>=0&&+val<=Number(fields[i].max));
   if(valid){
    fields.forEach((el,i)=>el.value=String(+raw[i]));
    document.querySelector('.settings>.subhint').textContent='已填入链接里的数字，换成你的实际功率和电价试试。'
   }else flash('这个链接里的数字不完整，已使用默认示例。')
  }
 }
 powerUpdate()
}
function powerUpdate(){
 const fields=fieldNames.map($), nums=fields.map(x=>x.valueAsNumber);
 const invalid=fields.find(x=>x.value.trim()===''||!Number.isFinite(x.valueAsNumber)||!x.validity.valid);
 $('copyBill').disabled=!!invalid;
 if(invalid){
  $('powerErr').textContent=invalid.id==='hours'?'每天开机时间要在 0 到 24 小时之间。':'请把各项填完整，输入合理的非负数。';
  $('powerResult').innerHTML='<div class="unitpill">等你填好数字</div><h2>再算算这一年的电费。</h2>';
  billText='';return
 }
 $('powerErr').textContent='';
 const result=core.billEstimate(nums);
 $('powerResult').innerHTML=result.html;
 billText=result.text+(shareable?'\n换成你的数字算算\n'+location.origin+location.pathname+'#bill='+nums.join(','):'')
}
let calcText='';
function updateCalc(reset=false){
 const box=document.querySelector('[data-calc]');if(!box)return;
 const type=box.dataset.calc,ids=core.calcFields[type],nums=[];
 let warning='';
 for(const [k,label,unit,init,min,max,step] of ids){
  const el=$('estimate-'+k);if(reset)el.value=init;
  const num=el.valueAsNumber;
  const ok=el.validity.valid&&Number.isFinite(num)&&num>=min&&num<=max&&(step!==1||Number.isInteger(num));
  if(!ok&&!warning)warning=label+'请填 '+min+' 到 '+max+' 之间的'+(step===1?'整数':'数值')+'。';
  el.setAttribute('aria-invalid',String(!ok));nums.push(num)
 }
 $('copyCalc').disabled=!!warning;
 if(warning){$('calcResult').textContent=warning;calcText='';return}
 const estimate=core.calcReport(type,nums);
 $('calcResult').innerHTML=estimate.html;calcText=estimate.text+(shareable?'\n'+location.origin+location.pathname:'')
}
const run={
 calcReset:()=>updateCalc(true),copyCalc:()=>copyText(calcText),
 top:()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}),
 close,contact,theme,feed,random:randomRow,search,copyGroup:()=>copyText(D.profile.qqInvite),
 save:b=>mark(b.dataset.id),copyName:()=>copyText(D.profile.account),copyFeed:()=>copyText('https://qwqqq.me/feed.xml'),
 copyBill:()=>copyText(billText),powerReset:()=>{for(const inp of many('[data-initial]'))inp.value=inp.dataset.initial;if(shareable&&location.hash.startsWith('#bill=')){history.replaceState(null,'',location.pathname+location.search);document.querySelector('.settings>.subhint').textContent='已恢复演算示例。用计量插座测出平均功率，估算更准。'}powerUpdate()},
 features:b=>{
  many('[data-tab]').forEach(t=>t.setAttribute('aria-pressed',String(b===t)));$('features').innerHTML=featureList(+b.dataset.tab)
 },
 level:b=>{
  for(const e of many('[data-lv]'))e.setAttribute('aria-pressed',String(b===e));
  many('.task').forEach(t=>t.hidden=b.dataset.lv!=='全部'&&b.dataset.lv!==t.dataset.level)
 },
 category:b=>updateQuery('c',b.dataset.c),
 saved:()=>updateQuery('save',opts.save?0:1),order:()=>updateQuery('old',opts.old?0:1),
 reset:()=>{opts={};$('term').value='';$('year').value='';showList();$('term').focus()}
};
document.addEventListener('click',e=>{
 if(e.defaultPrevented)return;
 const b=e.target.closest('button[data-act]');if(b&&run[b.dataset.act]){run[b.dataset.act](b);return}
 const num=e.target.closest('button[data-num]');if(num){opts.p=+num.dataset.num;showList(true,true);return}
 const a=e.target.closest('a[href]');if(!a||e.metaKey||e.shiftKey||e.ctrlKey||e.altKey||e.button!==0)return;
 if(!portable&&location.protocol==='file:'&&a.getAttribute('href')==='./'){e.preventDefault();location.assign('index.html');return}
 if(a.dataset.month&&portable){e.preventDefault();$(a.dataset.month)?.scrollIntoView({block:'start'});return}
 if(a.classList.contains('skip')){e.preventDefault();$('main')?.focus();return}
 const ref=a.getAttribute('href')||'';
 if(portable&&ref.startsWith('#')&&ref!=='#main'){e.preventDefault();if(dlg.open)close();if(pushURL(ref.slice(1).split('?')[0],Object.fromEntries(new URLSearchParams(ref.split('?')[1]||''))))render(true,true);else location.hash=ref}
});
document.addEventListener('input',e=>{
 if(e.target.id==='term'&&!e.isComposing)updateQuery('q',e.target.value);
 if(e.target.dataset.initial!==undefined)powerUpdate();
 if(e.target.closest('[data-calc]'))updateCalc()
});
document.addEventListener('compositionend',e=>{if(e.target.id==='term')updateQuery('q',e.target.value)});
document.addEventListener('change',e=>{if(e.target.id==='year')updateQuery('y',e.target.value)});
document.addEventListener('keydown',e=>{
 if(dlg.open||e.isComposing||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
 if(e.key==='/'){e.preventDefault();search()}
});
window.addEventListener('storage',e=>{if(e.key===saveKey||e.key===null)try{saved=new Set(JSON.parse(e.newValue||'[]').filter(id=>items.has(id)));refreshMarks();if(opts.save)showList(false)}catch{}});
window.addEventListener('popstate',()=>{if(dlg.open)close();render(true,false)});
window.addEventListener('pageshow',e=>{if(e.persisted){try{saved=new Set(JSON.parse(localStorage.getItem(saveKey)||'[]'));refreshMarks();if(opts.save)showList(false)}catch{}}});
render(false,false);if(active==='articles'&&!portable&&location.hash==='#term')$('term')?.focus();
}
