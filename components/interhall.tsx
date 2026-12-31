import Image from "next/image";
import data from "@/content/events/interhall.json";

/** The pools as cloth flags, hung by tabs from a wooden rail. */
export function PoolBanners() {
  return <div className="ih-flags"><ul className="ih-pools">{data.pools.map(pool => <li key={pool.name} style={{ "--cloth": pool.cloth, "--thread": pool.thread } as React.CSSProperties}>
    <span className="ih-tabs" aria-hidden="true"><i /><i /></span>
    <span className="ih-hang"><span className="ih-flag">
      <span className="ih-seam" aria-hidden="true" />
      <Image src={pool.logo} alt="" width={640} height={640} sizes="(max-width: 900px) 30vw, 180px" />
      <b>{pool.name}</b>
    </span></span>
  </li>)}</ul></div>;
}
