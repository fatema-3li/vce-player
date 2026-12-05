import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {repairEncoding} from '../text-encoding.js';import {imageIssue} from '../image-integrity.js';import {imageTokens,renderContent} from '../content.js';
const png='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4//8/AAX+Av4N70a4AAAAAElFTkSuQmCC';
test('encoding repair restores quotation marks and preserves ordinary Unicode',()=>{
 assert.equal(repairEncoding('â€œprocess improvement,â€\u009d'),'“process improvement,”');assert.equal(repairEncoding('Café — العربية'),'Café — العربية');assert.equal(repairEncoding('â not an encoded sequence'),'â not an encoded sequence');assert.ok(!renderContent('â€œ<hello>â€\u009d').includes('<hello>'));
});
test('image validation accepts complete PNGs and catches corruption before presenting a diagram',()=>{
 assert.equal(imageIssue('image/png',png),'');const damaged=Buffer.from(png,'base64');damaged[45]^=1;assert.match(imageIssue('image/png',damaged.toString('base64')),/damaged/);const token=`[[VCE_IMAGE:image/png;base64,${damaged.toString('base64')}]]`;assert.match(renderContent(token),/>This diagram could not be displayed from this VCE file\.<\/span>/);assert.match(renderContent(token,true),/>تعذّر عرض الرسم من ملف VCE هذا\.<\/span>/);assert.doesNotMatch(renderContent(token),/<details|<img/);assert.ok(!renderContent(`[[VCE_IMAGE:image/png;base64,${png}]]`).includes('diagram-warning'));
});
test('Risk displays original exhibits when its VCE image extraction fails',{skip:!process.env.VCE_RISK_TEST_FILE},async()=>{
 const {parseVce}=await import('../vce.js');
 const {questions}=parseVce(readFileSync(process.env.VCE_RISK_TEST_FILE));
 const issues=tokens=>tokens.map(token=>Boolean(imageIssue(...token.slice(12,-2).split(';base64,'))));
 const first=imageTokens(questions[76].caseStudy);
 const second=imageTokens(questions[77].caseStudy);
 assert.equal(first[0],second[0]);
 assert.deepEqual(issues(first),[false,true]);
 assert.deepEqual(issues(second),[false,true]);
 assert.deepEqual(issues(imageTokens(questions[86].prompt)),[true]);
 for(const {caseStudy} of questions.slice(76,78)){
  const html=renderContent(caseStudy);
  assert.match(html,/src="data:image\/jpeg;base64,/);
  assert.match(html,/src="diagrams\/risk-case-study.jpeg"/);
  assert.doesNotMatch(html,/diagram-warning/);
 }
 const prompt=renderContent(questions[86].prompt);
 assert.match(prompt,/src="diagrams\/risk-question-87.jpeg"/);
 assert.doesNotMatch(prompt,/diagram-warning/);
 for(const file of ['risk-case-study.jpeg','risk-question-87.jpeg']){
  const jpeg=readFileSync(new URL('../diagrams/'+file,import.meta.url));
  assert.equal(imageIssue('image/jpeg',jpeg.toString('base64')),'');
 }
});

for(const [exam,fixture,questions] of [
 ['Agile',process.env.VCE_AGILE_TEST_FILE,[[53,'agile-question-53.jpeg'],[60,'agile-question-60.jpeg']]],
 ['Schedule',process.env.VCE_SCHEDULE_TEST_FILE,[[18,'schedule-questions-18-52.jpeg'],[52,'schedule-questions-18-52.jpeg']]],
]){
 test(exam+' displays the original exhibits for extraction failures',{skip:!fixture},async()=>{
  const {parseVce}=await import('../vce.js');
  const {questions:imported}=parseVce(readFileSync(fixture));
  for(const [number,asset] of questions){
   const html=renderContent(imported[number-1].prompt);
   assert.ok(html.includes('src="diagrams/'+asset+'"'),`Question ${number} should render ${asset}`);
   assert.doesNotMatch(html,/diagram-warning/);
   const jpeg=readFileSync(new URL('../diagrams/'+asset,import.meta.url));
   assert.equal(imageIssue('image/jpeg',jpeg.toString('base64')),'');
  }
 });
}
