import { robustJsonFetch, okJson, errJson } from './_utils.js';
export default async function handler(req,res){
 try{ const qs=req.url.includes('?')?req.url.slice(req.url.indexOf('?')):'';
 const data=await robustJsonFetch(`https://fantasy.premierleague.com/api/fixtures/${qs}`);
 okJson(res,data,"s-maxage=20"); } catch(e){ errJson(res,502,e); }
}