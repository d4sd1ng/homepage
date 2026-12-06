import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const html=readFileSync(new URL('../homepage/analyse.html',import.meta.url),'utf8');
const prefill=html.slice(html.indexOf('function prefillFromQuery(form)'),html.indexOf('function hasRequiredFormData(form)'));
function fixture(raw,search=''){
 const store=new Map(raw===null?[]:[['nurovelle-analyse-uebergabe',raw]]);
 const fields={email:{value:'',type:'email',dispatchEvent(){}},privacy_consent:{checked:false,type:'checkbox',dispatchEvent(){}},herausforderung:{value:'',type:'textarea',dispatchEvent(){}}};
 let status='';
 const c=vm.createContext({URLSearchParams,Event,window:{location:{search}},sessionStorage:{getItem:k=>store.get(k)??null,removeItem:k=>store.delete(k)},setAnalysisStatus:s=>status=s});
 vm.runInContext(prefill,c);
 return{run:()=>c.prefillFromQuery({elements:{namedItem:k=>fields[k]}}),store,fields,status:()=>status};
}
test('homepage transfer preserves long text and consent and is consumed once',()=>{
 const text='Prozessbeschreibung '.repeat(400);const f=fixture(JSON.stringify({email:'test@example.invalid',herausforderung:text,privacy_consent:'yes'}));
 assert.equal(f.run().transferred,true);assert.equal(f.fields.herausforderung.value,text);assert.equal(f.fields.privacy_consent.checked,true);assert.equal(f.store.size,0);assert.equal(f.run().prefilled,false);
});
test('query prefill remains available without a homepage transfer',()=>{
 const f=fixture(null,'?email=test%40example.invalid&privacy_consent=yes');const r=f.run();assert.equal(r.prefilled,true);assert.equal(r.transferred,false);assert.equal(f.fields.email.value,'test@example.invalid');assert.equal(f.fields.privacy_consent.checked,true);
});
test('invalid transfer reports an error without throwing or starting an analysis',()=>{
 const f=fixture('{broken');assert.equal(f.run().prefilled,false);assert.match(f.status(),/nicht übernommen/);
});
test('parallel starts are suppressed and submit is restored after completion',async()=>{
 const start=html.slice(html.indexOf('async function startAnalysis(form)'),html.indexOf('\nif (analysisForm)',html.indexOf('async function startAnalysis(form)')));
 let release;let calls=0;let outcomes=[];let leadPayload;
 const context=vm.createContext({FormData:class{get(){return ''}},branchToIndustry:{Test:'service'},sizeToApiValue:{},NUROVELLE_RESULT_BASE:'https://example.invalid/results/',analysisInFlight:false,analysisSubmit:{disabled:false},window:{NurovelleEngagement:{attempt(){},formOutcome:(f,o)=>outcomes.push(o)}},getFormState:()=>({branche:'Test',unternehmen:'Test',mitarbeiteranzahl:'',vorname:'Form',nachname:'Test',email:'test@example.invalid',herausforderung:'Test process',newsletter:false}),setAnalysisStatus(){},setResultState(){},buildAnswers:()=>[],postLeadWithRetry:async payload=>{leadPayload=payload;return{};},apiRequest:async path=>{calls++;if(path.startsWith('/questions'))return new Promise(resolve=>{release=()=>resolve({questions:[{id:'one'}]})});if(path==='/analysis/start')return{analysis_id:'test'};return{};}});
 vm.runInContext(start,context);const form={reportValidity:()=>true};const pending=context.startAnalysis(form);await context.startAnalysis(form);assert.equal(calls,1);assert.equal(context.analysisSubmit.disabled,true);release();await pending;assert.equal(context.analysisSubmit.disabled,false);assert.equal(context.analysisInFlight,false);assert.deepEqual(outcomes,['success']);assert.equal(leadPayload.analysis_id,'test');assert.equal(leadPayload.result_url,'https://example.invalid/results/test');assert.equal(leadPayload.industry,'service');assert.equal(leadPayload.source,'nurovelle_homepage_analysis');
});
