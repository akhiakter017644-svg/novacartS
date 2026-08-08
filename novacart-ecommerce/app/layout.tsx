import "./globals.css";
import type { Metadata } from "next";
import { CartProvider } from "./store";
export const metadata: Metadata = {
  title: "NovaCart — Modern Shopping",
  description: "A premium responsive e-commerce storefront."
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><CartProvider>{children}</CartProvider></body></html>
}