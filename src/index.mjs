export function articles(posts,asOf) {
  const ids=new Set();
  if(!Number.isFinite(Date.parse(asOf)))throw Error('asOf');
  return posts.filter(p=>{
    if(!/^[a-z0-9-]+$/.test(p.slug??'')||ids.has(p.slug)||!p.title?.trim())throw Error('metadata');
    ids.add(p.slug);
    if(!Number.isFinite(Date.parse(p.date)))throw Error('date');
    return p.draft===false && Date.parse(p.date)<=Date.parse(asOf);
  }).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
}
