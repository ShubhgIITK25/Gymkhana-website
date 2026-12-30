import index from "@/content/services/index.json";
import academicAffairs from "@/content/services/academic-affairs.json";
import antiRagging from "@/content/services/anti-ragging.json";
import campusFacilities from "@/content/services/campus-facilities.json";
import campusSecurity from "@/content/services/campus-security.json";
import casteDiscrimination from "@/content/services/caste-discrimination.json";
import computerCentre from "@/content/services/computer-centre.json";
import councilOfWardens from "@/content/services/council-of-wardens.json";
import gymkhanaForms from "@/content/services/gymkhana-forms.json";
import harassmentSupport from "@/content/services/harassment-support.json";
import healthCentre from "@/content/services/health-centre.json";
import iitKanpur from "@/content/services/iit-kanpur.json";
import library from "@/content/services/library.json";
import medicalInsurance from "@/content/services/medical-insurance.json";
import newStudents from "@/content/services/new-students.json";
import nss from "@/content/services/nss.json";
import ombudsperson from "@/content/services/ombudsperson.json";
import pingala from "@/content/services/pingala.json";
import shikshaSopan from "@/content/services/shiksha-sopan.json";
import sportsFacilities from "@/content/services/sports-facilities.json";
import studentAffairs from "@/content/services/student-affairs.json";
import webmail from "@/content/services/webmail.json";
import wellbeing from "@/content/services/wellbeing.json";

export type ServiceContact = { name: string; detail?: string; phones?: string[]; emails?: string[] };
export type ServiceLink = { title: string; text: string; href: string; label?: string };

/** One part of a service page. Every block is optional and they are shown in this order. */
export type ServiceSection = {
  id: string; heading: string;
  lead?: { label: string; phones: string[]; email?: string };
  text?: string[];
  image?: { src: string; alt: string; width: number; height: number; credit?: string };
  facts?: [string, string][];
  table?: { columns: string[]; rows: string[][] };
  list?: string[];
  steps?: string[];
  files?: { title: string; text: string; file: string }[];
  faqs?: { q: string; a: string }[];
  contacts?: ServiceContact[];
  links?: ServiceLink[];
  note?: string;
};
export type ServicePage = {
  short: string; title: string; description: string; checked: string; source: string;
  image?: string; imageAlt?: string; imageFocus?: string;
  alert?: { text: string; phones: string[] };
  sections: ServiceSection[];
};

const pages: Record<string, unknown> = {
  "academic-affairs": academicAffairs, "anti-ragging": antiRagging, "campus-facilities": campusFacilities, "campus-security": campusSecurity,
  "caste-discrimination": casteDiscrimination, "computer-centre": computerCentre, "council-of-wardens": councilOfWardens, "gymkhana-forms": gymkhanaForms,
  "harassment-support": harassmentSupport, "health-centre": healthCentre, "iit-kanpur": iitKanpur, library, "medical-insurance": medicalInsurance,
  "new-students": newStudents, nss, ombudsperson, pingala, "shiksha-sopan": shikshaSopan,
  "sports-facilities": sportsFacilities, "student-affairs": studentAffairs, webmail, wellbeing,
};

export const servicesIndex = index;
export const serviceSlugs = index.groups.flatMap(group => group.pages.map(page => page.slug));

export function serviceBySlug(slug: string): ServicePage {
  const page = pages[slug] as ServicePage | undefined;
  if (!page) throw new Error(`No content file is registered for the service page "${slug}" in lib/services.ts`);
  return page;
}

/** One contact from a service page, by name, so other pages can show it without storing the number again. */
export function serviceContact(slug: string, name: string): ServiceContact {
  const contact = serviceBySlug(slug).sections.flatMap(section => section.contacts ?? []).find(item => item.name === name);
  if (!contact) throw new Error(`The service page "${slug}" has no contact called "${name}"`);
  return contact;
}

export const serviceGroupOf = (slug: string) => index.groups.find(group => group.pages.some(page => page.slug === slug))!;
