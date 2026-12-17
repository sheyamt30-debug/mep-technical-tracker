/* Microsoft sign-in: fill in after the app registration (see the setup guide). These are not secrets.
   While empty, the site works in "shared OneDrive folder" mode: each person opens the same shared,
   synced OneDrive folder in Edge or Chrome on a Windows/Mac computer. */
window.MTT_CONFIG={clientId:'',tenantId:''};
if(!window.MTT_CONFIG.clientId&&typeof window.showDirectoryPicker!=='function'&&location.protocol!=='file:'){
  document.addEventListener('DOMContentLoaded',function(){
    document.body.innerHTML='<div style="font-family:Tahoma,Arial,sans-serif;max-width:560px;margin:10vh auto;padding:28px;border:2px solid #AE9751;border-radius:10px;background:#fff;color:#111">'+
    '<h2 style="color:#AE9751;margin-top:0;text-align:center">MEP Technical Tracker</h2>'+
    '<p style="font-size:16px;line-height:1.5"><b>Please open this website on a computer.</b></p>'+
    '<p style="font-size:15px;line-height:1.5">The team data is kept in a shared OneDrive folder. A phone, an iPad or Safari cannot open that folder from a website.</p>'+
    '<ol style="font-size:15px;line-height:1.7"><li>Use <b>Microsoft Edge</b> or <b>Google Chrome</b> on your Windows laptop.</li>'+
    '<li>Make sure the shared folder <b>MEP Technical Tracker</b> shows in OneDrive on that laptop (File Explorer › OneDrive).</li>'+
    '<li>Open this same link there and choose that folder.</li></ol></div>';
  });
}
