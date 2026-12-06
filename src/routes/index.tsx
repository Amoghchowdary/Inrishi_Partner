import { createFileRoute } from "@tanstack/react-router";
import { PartnerWebsite } from "@/components/partner/partner-home";
export const Route=createFileRoute("/")({head:()=>({meta:[{title:"INRISHI Partner Network Hyderabad | Website & Business Technology Referrals"},{name:"description",content:"Join the INRISHI Partner Network in Hyderabad to refer genuine website development, CRM, employee-management and AI-automation opportunities while INRISHI handles scope and delivery."}]}),component:PartnerWebsite});
