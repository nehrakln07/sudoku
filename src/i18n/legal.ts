import { format } from './format';

interface Section {
  heading: string;
  paragraphs: string[];
}

/** Fills `{email}` and `{site}` (and any other placeholder) in every heading and paragraph of a list of sections. */
export const formatSections = (sections: Section[], values: Record<string, string>): Section[] =>
  sections.map((s) => ({ heading: format(s.heading, values), paragraphs: s.paragraphs.map((p) => format(p, values)) }));
