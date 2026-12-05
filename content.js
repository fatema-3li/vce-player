import {repairEncoding} from './text-encoding.js?v=introduction-native-fix-20261124';
import {imageIssue,diagramFallback} from './image-integrity.js?v=risk-diagrams-20261205';
export function imageTokens(value){return String(value??'').match(/\[\[VCE_IMAGE:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+={0,2}\]\]/g)||[];}
// Exam content remains escaped text; only bounded raster-image tokens render.
export function renderContent(value) {
 const escape=s=>repairEncoding(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const parts=String(value??'').split(/(\[\[VCE_IMAGE:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+={0,2}\]\])/g);
 return parts.map((part,i)=>{
  if(!(i%2))return escape(part);
  const data=part.slice(12,-2),[mime,encoded]=data.split(';base64,'),issue=imageIssue(mime,encoded);
  const fallback=issue&&diagramFallback(mime,encoded);
  const img=`<img class="exam-image" src="${fallback||`data:${data}`}" alt="Exam diagram" loading="lazy">`;
  return issue&&!fallback?`<span class="diagram-warning" role="note">${escape(issue)}</span><details class="damaged-diagram"><summary>View extracted image anyway</summary>${img}</details>`:img;
 }).join('');
}
