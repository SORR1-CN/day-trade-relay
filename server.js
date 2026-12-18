const http=require('http');
const ORIGIN='https://day-trade-nocturne-84.sorrey189.chatgpt.site';
const ALLOWED=new Set(['/api/register','/api/login','/api/recover','/api/me','/api/logout','/api/import','/api/state','/api/act']);
http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://x');
  if(req.method==='GET'&&url.pathname==='/health'){res.writeHead(200,{'content-type':'application/json'});return res.end('{"ok":true}')}
  if(req.method!=='POST'||!ALLOWED.has(url.pathname)){res.writeHead(404,{'content-type':'application/json'});return res.end('{"error":"not found"}')}
  let body='';for await(const c of req){body+=c;if(body.length>600000){res.writeHead(413);return res.end()}}
  try{
    const r=await fetch(ORIGIN+url.pathname,{method:'POST',headers:{'content-type':'application/json','x-dt-session':req.headers['x-dt-session']||'','user-agent':req.headers['user-agent']||'Mozilla/5.0','accept':'application/json','accept-language':req.headers['accept-language']||'zh-CN'},body,signal:AbortSignal.timeout(15000)});
    const text=await r.text();
    res.writeHead(r.status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});
    res.end(text);
  }catch(e){res.writeHead(502,{'content-type':'application/json'});res.end('{"error":"relay upstream failed"}')}
}).listen(process.env.PORT||3000);
