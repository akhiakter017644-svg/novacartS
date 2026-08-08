 "use client";
import {createContext,useContext,useEffect,useState} from "react";
type Item={id:number;name:string;price:number;emoji:string;qty:number};
const Ctx=createContext<any>(null);
export function CartProvider({children}:{children:React.ReactNode}){
 const [cart,setCart]=useState<Item[]>([]);
 useEffect(()=>{try{setCart(JSON.parse(localStorage.getItem("novacart")||"[]"))}catch{}},[]);
 useEffect(()=>{localStorage.setItem("novacart",JSON.stringify(cart))},[cart]);
 const add=(p:any)=>setCart((c:Item[])=>{const x=c.find(i=>i.id===p.id);return x?c.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...c,{...p,qty:1}]});
 const remove=(id:number)=>setCart(c=>c.filter(i=>i.id!==id));
 const change=(id:number,n:number)=>setCart(c=>c.map(i=>i.id===id?{...i,qty:Math.max(1,n)}:i));
 return <Ctx.Provider value={{cart,add,remove,change}}>{children}</Ctx.Provider>
}
export const useCart=()=>useContext(Ctx);