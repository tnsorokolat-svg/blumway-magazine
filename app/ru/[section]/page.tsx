import EditorialSection from "@/components/EditorialSection";
const allowed = ["inside","people","creative-world","places"];
export function generateStaticParams(){ return allowed.map(section=>({section})); }
export default async function RussianSectionPage({params}:{params:Promise<{section:string}>}) {
  const {section}=await params;
  if(!allowed.includes(section)) return <EditorialSection locale="ru" slug="not-found"/>;
  return <EditorialSection locale="ru" slug={section}/>;
}
