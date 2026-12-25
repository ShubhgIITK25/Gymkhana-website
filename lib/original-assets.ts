// A plain address does not get the GitHub Pages folder added by Next, so it is added here.
const folder = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/content/images/original/`;

/** An image that came with usf_homepage.html, by the name it has there. The files are unchanged. */
export const asset = (name: string) => folder + encodeURI(name);
