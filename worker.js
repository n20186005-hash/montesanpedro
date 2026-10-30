const APEX='montesanpedro.com';
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if((url.hostname===APEX||url.hostname==='www.'+APEX)&&(url.protocol==='http:'||url.hostname==='www.'+APEX)){
   url.protocol='https:';url.hostname=APEX;return Response.redirect(url.toString(),301);
  }
  const errorAlias=/^\/404(?:\.html|\/)?$/.test(url.pathname);
  const assetRequest=errorAlias?new Request(new URL('/404',url),request):request;
  const response=await env.ASSETS.fetch(assetRequest);const headers=new Headers(response.headers);
  const status=errorAlias?404:response.status;
  if(status===404)headers.set('X-Robots-Tag','noindex, follow');
  return new Response(response.body,{status,headers});
 }
};
