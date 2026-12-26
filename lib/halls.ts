import wardens from "@/content/services/council-of-wardens.json";
import hec from "@/content/halls/hec.json";

type Member = { name: string; role: string; email?: string; phone?: string };
type HallDetails = { description?: string; website?: string; image?: string; imageAlt?: string; imageFocus?: string };
const details: Record<string, HallDetails> = {
  "hall-2": { description: "Hall 2 is one of IIT Kanpur’s oldest Halls of Residence and is located in the central zone of campus.", website: "https://www.iitk.ac.in/hall2/", image: "/content/images/gallery/campus-hall-2.jpg", imageAlt: "Hall 2 at IIT Kanpur" },
  "hall-3": { description: "Hall 3 was completed in 1964–65 as a hall for undergraduate students.", website: "https://iitk.ac.in/dora/spark/issue-13/the-spark-26th-aug-2025.pdf", image: "/content/images/gallery/campus-hall-3-gate.webp", imageAlt: "The entrance to Hall 3", imageFocus: "50% 62%" },
  "hall-4": { description: "Hall 4 is centrally located among IIT Kanpur’s student halls.", website: "https://iitk.ac.in/hall4/" },
  "hall-8": { description: "Hall 8 is a residential community for postgraduate and research students.", website: "https://www.iitk.ac.in/hall8/" },
  "hall-10": { description: "Hall 10, also known as Somesh Vas, is a residence for postgraduate students.", website: "https://www.iitk.ac.in/hall10/" },
  "hall-11": { description: "Hall 11 is a Hall of Residence at IIT Kanpur.", website: "https://www.iitk.ac.in/student-campus-life", image: "/content/images/gallery/campus-hall-11.webp", imageAlt: "Hall 11 at IIT Kanpur" },
  "hall-12": { description: "Hall 12 is located in the north-west zone of the IIT Kanpur campus.", website: "https://www.iitk.ac.in/hall12/" },
  "hall-13": { description: "Hall 13 is a Hall of Residence at IIT Kanpur.", website: "https://www.iitk.ac.in/student-campus-life", image: "/content/images/gallery/campus-hall-13.webp", imageAlt: "Hall 13 at IIT Kanpur", imageFocus: "50% 65%" },
};
const members = hec.halls as Record<string, Member[]>;
export const halls = wardens.sections.filter(section => section.table).map(section => ({
  ...section, members: members[section.id] ?? [], details: details[section.id],
}));
export const hallBySlug = (slug: string) => halls.find(hall => hall.id === slug);
export const hecTerm = hec.term;
