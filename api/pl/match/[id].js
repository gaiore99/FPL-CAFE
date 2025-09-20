import { robustJsonFetch, okJson, errJson } from '../../../_utils.js';
export default async function handler(req,res){
 const {id}=req.query; if(!id) return errJson(res,400,'Missing id');
 try{ const data=await robustJsonFetch(`https://footballapi.pulselive.com/football/stats/match/${id}`,{headers:{Origin:'https://www.premierleague.com',Referer:'https://www.premierleague.com/'}});
 okJson(res,data,"s-maxage=5"); } catch(e){ errJson(res,502,e); }
}