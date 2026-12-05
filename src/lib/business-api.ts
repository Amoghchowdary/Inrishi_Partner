import{appsScriptCall}from"@/lib/apps-script-api";
export const registerPartner=(input:{name:string;email:string;phone:string;company:string;city:string;experience:string;note:string;termsAccepted:boolean;privacyAccepted:boolean})=>appsScriptCall<{ok:boolean;message?:string;status?:string;acknowledgementSent?:boolean}>("partner.register",input,{role:"public"});
export const recordPartnerAdvancePayment=(input:{leadId:string;amount:number;reference:string})=>appsScriptCall<{ok:boolean;requiredAdvance:number}>("partner.recordAdvance",input,{role:"partner"});
export const convertPartnerLead=(input:{leadId:string})=>appsScriptCall<{ok:boolean;customerId:string;projectId:string;loginId:string;emailSent?:boolean;emailError?:string}>("partner.convertLead",input,{role:"partner",timeoutMs:60000});
export const sendPartnerCustomerLogin=(input:{id:string;customerId:string})=>appsScriptCall<{ok:boolean;message:string}>("partner.sendCustomerLogin",input,{role:"partner",timeoutMs:60000});
