import { loadPortalStore, portalStoreEventName } from "./lib/portal-store";
export function initCinematic(){
 const banner=document.getElementById("cinematic-announcement");
 const sync=()=>{const store=loadPortalStore();const c=store.partnerWebsiteControls;
 if(banner){banner.hidden=!c.announcementEnabled||!c.announcementText;banner.textContent=c.announcementText||"";}
document.querySelectorAll<HTMLElement>("[data-partner-login]").forEach(el=>el.hidden=c.loginVisible===false);
 document.querySelectorAll<HTMLElement>("[data-partner-register]").forEach(el=>el.hidden=c.registrationOpen===false);
};sync();window.addEventListener(portalStoreEventName(),sync);
}
