import Image from "next/image";
import Link from "next/link";
export function Brand(){return <Link prefetch={false} className="brand" href="/"><Image src="/media/logo.webp" alt="" width={57} height={60} sizes="(max-width: 760px) 48px, 57px"/><span><strong>Rhino Spot</strong><small>RESORT & KALIJ FARM</small></span></Link>}
