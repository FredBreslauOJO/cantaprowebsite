"use client";
import {usePlans} from "@/lib/plans";
import {useCopy} from "./Locale";
export default function FeatureMatrix(){
 const {t}=useCopy();
 return <div className="grid gap-5 md:grid-cols-2 my-8">{usePlans().map(([name,price,...features],i)=>
 <article key={name} className="border-2 rounded-2xl border-black p-6 bg-white text-black">
 <h3 className="font-black text-2xl mb-4">{name} · {price}{i>0&&t("/mês","/month","/mes")}</h3>
 <ul className="list-disc pl-4">{features.map(f=><li key={f}>{f}</li>)}</ul></article>)}</div>
}
