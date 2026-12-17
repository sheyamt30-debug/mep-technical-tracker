/* Fill in after the Microsoft app registration (see the setup guide). These are not secrets. */
window.MTT_CONFIG={clientId:'',tenantId:''};
/* Until the IDs are filled in, show a notice instead of the single-person folder screen. */
if(!window.MTT_CONFIG.clientId&&location.protocol==='https:'){
  document.addEventListener('DOMContentLoaded',function(){
    document.body.innerHTML='<div style="font-family:Tahoma,Arial,sans-serif;max-width:520px;margin:12vh auto;padding:28px;border:2px solid #AE9751;border-radius:10px;background:#fff;color:#111;text-align:center">'+
    '<h2 style="color:#AE9751;margin-top:0">MEP Technical Tracker</h2>'+
    '<p style="font-size:16px;line-height:1.5">The website is not ready yet.<br>Microsoft sign-in is still being set up.</p>'+
    '<p style="font-size:14px;color:#555">Please come back after the setup is finished. Nothing has been saved here.</p></div>';
  });
}
