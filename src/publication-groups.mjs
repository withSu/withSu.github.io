export function groupPublications(papers,education){
  const assigned=new Set();
  const groups=education.map(e=>{
    const slugs=new Set(e.publications??[]);
    const selected=papers.filter(p=>slugs.has(p.slug)).sort((a,b)=>Number(b.year)-Number(a.year)||String(b.date??'').localeCompare(String(a.date??'')));
    for(const paper of selected){
      if(assigned.has(paper.slug))throw new Error(`Publication belongs to multiple education stages: ${paper.slug}`);
      assigned.add(paper.slug);
    }
    return {id:e.publicationId,title:e.publicationHeading,institution:e.institution,papers:selected};
  }).filter(group=>group.papers.length);
  for(const paper of papers)if(!assigned.has(paper.slug))throw new Error(`Assign publication to an education stage: ${paper.slug}`);
  for(const group of groups)if(!group.id||!group.title)throw new Error('Missing publication stage heading');
  return groups;
}
