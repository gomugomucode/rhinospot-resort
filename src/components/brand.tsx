import Image from "next/image";
import Link from "next/link";
export function Brand(){return <Link prefetch={false} className="brand" href="/" aria-label="Rhino Spot Resort & Kalij Farm home"><Image src="/media/logo.webp" alt="Rhino Spot Resort and Kalij Farm official logo" width={57} height={60} sizes="(max-width: 760px) 48px, 57px"/><span><strong>Rhino Spot</strong><small>RESORT & KALIJ FARM</small></span></Link>}
