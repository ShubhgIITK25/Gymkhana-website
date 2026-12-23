import Image from "next/image";
import data from "@/content/events/interhall.json";

/** The pools as hanging pennants. */
export function PoolBanners() {
  return <ul className="ih-pools">{data.pools.map(pool => <li key={pool.name} style={{ "--pool": pool.colour } as React.CSSProperties}>
    <span className="ih-logo" aria-hidden="true">{pool.logo
      ? <Image src={pool.logo} alt="" width={600} height={600} sizes="(max-width: 900px) 30vw, 180px" />
      : pool.name.charAt(0)}</span>
    <b>{pool.name}</b>
  </li>)}</ul>;
}

