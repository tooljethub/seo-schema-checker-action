'use strict';
function stripTags(s){return s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();}
function attr(tag,name){const m=tag.match(new RegExp(name+'\\s*=\\s*["\']([^"\']*)["\']','i'));return m?m[1]:'';}
function checkHtml(html,url,status){
  const errors=[],warnings=[],info={url,status};
  if(status>=400)errors.push(`HTTP status ${status}`);
  const title=(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1];
  info.title=title?stripTags(title):'';
  if(!info.title)errors.push('Missing <title>');
  else if(info.title.length>60)warnings.push(`Title ${info.title.length} chars (>60)`);
  let meta='';
  for(const m of html.matchAll(/<meta\b[^>]*>/gi)){if(/name\s*=\s*["']description["']/i.test(m[0]))meta=attr(m[0],'content');}
  info.metaDescription=meta;
  if(!meta)errors.push('Missing meta description');
  else if(meta.length>160)warnings.push(`Meta description ${meta.length} chars (>160)`);
  const h1s=[...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>stripTags(m[1]));
  info.h1=h1s;
  if(h1s.length===0)errors.push('Missing H1');
  if(h1s.length>1)warnings.push(`${h1s.length} H1 headings found`);
  let canonical='';
  for(const m of html.matchAll(/<link\b[^>]*>/gi)){if(/rel\s*=\s*["']canonical["']/i.test(m[0]))canonical=attr(m[0],'href');}
  info.canonical=canonical;
  if(!canonical)warnings.push('Missing canonical link');
  const blocks=[...html.matchAll(/<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1].trim());
  info.jsonLdBlocks=blocks.length; info.schemaTypes=[]; info.faqQuestions=0; info.hasOffers=false;
  blocks.forEach((b,i)=>{
    let data; try{data=JSON.parse(b);}catch(e){errors.push(`JSON-LD block ${i+1} is invalid JSON`);return;}
    const nodes=Array.isArray(data)?data:(data['@graph']||[data]);
    for(const n of nodes){
      if(!n||typeof n!=='object')continue;
      const t=n['@type']; if(t)info.schemaTypes.push(...(Array.isArray(t)?t:[t]));
      if(n.offers!==undefined)info.hasOffers=true;
      if(t==='FAQPage'&&Array.isArray(n.mainEntity))info.faqQuestions+=n.mainEntity.length;
    }
  });
  if(blocks.length===0)warnings.push('No JSON-LD schema found');
  if(info.hasOffers)warnings.push('Schema contains an "offers" block — verify it is intentional (calculator/tool pages should not use price offers)');
  const visibleFaq=(html.match(/class\s*=\s*["'][^"']*faq[^"']*["']/gi)||[]).length;
  info.faqSchemaQuestions=info.faqQuestions;
  return {url,status,info,errors,warnings,ok:errors.length===0};
}
async function checkUrl(url,timeoutMs){
  const ctrl=new AbortController(); const t=setTimeout(()=>ctrl.abort(),timeoutMs);
  try{
    const res=await fetch(url,{signal:ctrl.signal,redirect:'follow',headers:{'user-agent':'ToolJetHub-SEO-Schema-Checker/1.0 (+https://tooljethub.com)'}});
    const html=await res.text();
    return checkHtml(html,url,res.status);
  }catch(e){
    return {url,status:0,info:{url,status:0},errors:[`Fetch failed: ${e.message}`],warnings:[],ok:false};
  }finally{clearTimeout(t);}
}
module.exports={checkHtml,checkUrl};
