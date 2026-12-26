import { notFound } from "next/navigation";
import EditorialArticle from "@/components/EditorialArticle";
import { articles, getArticle } from "@/data/articles";
export function generateStaticParams(){ return articles.map(({slug})=>({slug})); }
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; const article=getArticle(slug); if(!article) notFound(); return <EditorialArticle article={article} locale="ru"/>; }
