import Image from "next/image";
import { BodiesShell } from "@/components/bodies-shell";
import { FairyLights } from "@/components/fairy-lights";
import { FestPasses } from "@/components/fest-passes";
import { InstagramIcon } from "@/components/icons";
import { PoolBanners } from "@/components/interhall";
import { InterhallEvents } from "@/components/interhall-events";
import { festPage, fests, type Fest } from "@/lib/fests";

/** A dark glass card on squared paper; the photo changes side from card to card, as on the cells page. */
function Festival({ fest }: { fest: Fest }) {
  const [photo] = fest.photos;
  return <section className="senate-band fest" id={fest.id}>
    <div className="fest-card">
      <div className="fest-photo">
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 899px) 92vw, 44vw" style={{ objectPosition: photo.focus }} />
      </div>
      <div className="fest-copy">
        <p className="fest-label">{fest.category}</p>
        <h2><span className="fest-logo"><Image src={fest.badge} alt="" width={192} height={192} /></span>{fest.title}</h2>
        <p className="fest-about">{fest.description}</p>
        <div className="fest-links">
          <a className="campus-button" href={fest.href} rel="noopener">Visit {fest.title}</a>
          <a className="fest-instagram" href={fest.instagram} target="_blank" rel="noopener noreferrer" title="Instagram" aria-label={`Instagram of ${fest.title} (opens in a new tab)`}><InstagramIcon /></a>
        </div>
      </div>
    </div>
  </section>;
}

export function FestsPage() {
  return <BodiesShell title={festPage.title} description="" hideBanner>
    <div className="senate-bands fests">
      <section className="fest-hero" id="passes">
        <FairyLights className="fest-lights" />
        <div className="fest-stage">
          <div className="fest-hero-copy">
            <h1>{festPage.title}</h1>
            <p>{festPage.description}</p>
          </div>
          <FestPasses fests={fests} />
        </div>
      </section>

      <div className="fest-board">{fests.map(fest => <Festival key={fest.id} fest={fest} />)}</div>

      <section className="senate-band" id="interhall">
        <h2>Interhall events</h2>
        <div className="ih">
          <InterhallEvents />
          <PoolBanners />
        </div>
      </section>
    </div>
  </BodiesShell>;
}
