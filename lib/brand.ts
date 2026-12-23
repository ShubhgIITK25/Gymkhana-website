/** The logo shown in the nav bar and page banner: the council's own on its pages, the Gymkhana's everywhere else. */
export const brandLogo = (council?: string) =>
  `/content/images/brand/${council && ["snt", "anc", "mnc", "gns"].includes(council) ? council : "gymkhana"}.png`;
