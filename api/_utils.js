export async function robustJsonFetch(url, { headers = {}, retry = 2 } = {}) {
  const common = {
    headers: {
      "User-Agent": "Mozilla/5.0 FPLCafe",
      "Accept": "application/json, text/plain, */*",
      ...headers,
    },
    redirect: "follow",
    cache: "no-store",
  };
  let lastErr = null;
  for (let attempt=0; attempt<=retry; attempt++) {
    try {
      const res = await fetch(url, common);
      const text = await res.text();
      if (res.status<200 || res.status>=300) throw new Error(`Upstream ${res.status}: ${text}`);
      return JSON.parse(text);
    } catch(e){ lastErr=e; if(attempt<retry) await new Promise(r=>setTimeout(r,250*(attempt+1))); }
  }
  throw lastErr;
}
export function okJson(res,data,cache="s-maxage=30"){ res.setHeader("Cache-Control",cache);res.setHeader("Content-Type","application/json");res.status(200).send(JSON.stringify(data));}
export function errJson(res,code,msg){ res.status(code).json({error:"Upstream error", detail:String(msg)}); }