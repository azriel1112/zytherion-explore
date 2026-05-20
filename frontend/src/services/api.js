const BASE='http://localhost:3724/api';
async function req(path,opt={}){ const r=await fetch(BASE+path,{...opt,headers:{'Content-Type':'application/json',Authorization:localStorage.token?`Bearer ${localStorage.token}`:'',...(opt.headers||{})}}); const data=await r.json(); if(!r.ok) throw new Error(data.message||'API error'); return data; }
export const login=(email,password)=>req('/auth/login',{method:'POST',body:JSON.stringify({email,password})});
export const me=()=>req('/auth/me');
export const blocks=()=>req('/blocks');
export const block=(id)=>req('/blocks/'+id);
export const search=(q)=>req('/blocks/search/'+q);
export const wallet=(a)=>req('/wallet/'+a);
export const transfer=(body)=>req('/transactions/transfer',{method:'POST',body:JSON.stringify(body)});
export const mine=()=>req('/blocks/mine',{method:'POST'});
