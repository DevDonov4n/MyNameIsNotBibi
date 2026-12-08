import { ArrowUpRight } from "lucide-react";
import type { Resource } from "@/data/content";
export function Cards({items,compact=false}:{items:Resource[];compact?:boolean}) {
 return <div className={compact?"cards cards--compact":"cards"}>{items.map((item,i)=><a className="card" key={item.href} href={item.href} target="_blank" rel="noopener noreferrer"><div className="meta"><b>{item.source}</b><span>{item.category}</span></div><h3>{item.title}</h3><p>{item.description}</p><footer>{compact?"Conhecer organização":"Ler fonte"} <ArrowUpRight size={16}/><small>{String(i+1).padStart(2,"0")}</small></footer></a>)}</div>;
}
