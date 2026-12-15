"use client";
import {measure} from "../lib/measurement";
import {useEffect} from "react";
export function Origin(){useEffect(()=>{const params=new URLSearchParams(location.search);const data=new URLSearchParams();for(const key of ["utm_source","utm_medium","utm_campaign"])if(params.has(key))data.set(key,(params.get(key)||"").slice(0,70));if(data.size)try{sessionStorage.setItem("zenith-origin",data.toString())}catch{};const clicked=(e:MouseEvent)=>{const a=(e.target as Element)?.closest?.("a");if(a && new URL(a.href).pathname==="/contato")measure("contato_clique")};document.addEventListener("click",clicked);return()=>document.removeEventListener("click",clicked)},[]);return null}
