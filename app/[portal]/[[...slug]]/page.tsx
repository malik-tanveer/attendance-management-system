import PortalShell from '@/components/portal/portal-shell'

export default async function PortalPage({params}:{params:Promise<{portal:string;slug?:string[]}>}) {
 const {portal,slug}=await params
 return <PortalShell role={portal} page={slug?.[0]||'overview'}/>
}
