import { createFileRoute } from "@tanstack/react-router";
import { PartnerWebsite } from "@/components/partner/partner-home";
export const Route=createFileRoute("/")({head:()=>({meta:[{title:"INRISHI Partner Network | The Art of Storytelling"},{name:"description",content:"Join the INRISHI Partner Network to identify genuine business needs, refer opportunities and track them privately while INRISHI handles the digital solution."}]}),component:PartnerWebsite});
