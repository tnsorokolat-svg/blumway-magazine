import EditorialSection from "@/components/EditorialSection";
const allowed = ["inside","women","culture","living","work-money","between-the-lines"];
export function generateStaticParams(){ return allowed.map(section=>({section})); }
export default async function SectionPage({params}:{params:Promise<{section:string}>}) {
  const {section}=await params;
  if(!allowed.includes(section)) return <EditorialSection locale="uk" slug="not-found"/>;
  return <EditorialSection locale="uk" slug={section}/>;
}
