import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
const sans=DM_Sans({subsets:["latin"],variable:"--sans",display:"swap"});
const serif=Playfair_Display({subsets:["latin"],variable:"--serif",display:"swap"});
export const metadata:Metadata={title:"Meu nome não é Bibi — Afeganistão",description:"Uma campanha pela identidade, dignidade e pelos direitos das mulheres e meninas afegãs.",openGraph:{title:"Meu nome não é Bibi",description:"Nenhuma mulher deveria precisar lutar para ser chamada pelo próprio nome.",type:"website",locale:"pt_BR"}};
export const viewport:Viewport={themeColor:"#090b0e",width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;}
