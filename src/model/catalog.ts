// Temporary: both lists will be loaded from the database (GET /processes, GET /filtration-types).
// Process names come from the reference calculator. No technical coefficients belong here.

export type FiltrationType = 'cartridge' | 'disc';

export interface Option<K extends string = string> {
  key: K;
  name: string;
}

export const PROCESSES: Option[] = [
  { key: 'zinc-acid', name: 'Cynk słabokwaśny' },
  { key: 'zinc-alkaline', name: 'Cynk alkaliczny' },
  { key: 'nickel-bright', name: 'Nikiel błyszczący' },
  { key: 'nickel-satin', name: 'Nikiel satynowy' },
  { key: 'copper-acid', name: 'Miedź kwaśna' },
  { key: 'chrome-decorative-cr3', name: 'Chrom dekoracyjny Cr+3' },
  { key: 'tin-electrolytic', name: 'Cyna elektrolityczna' },
];

export const FILTRATION_TYPES: Option<FiltrationType>[] = [
  { key: 'cartridge', name: 'Wkłady filtracyjne' },
  { key: 'disc', name: 'Dyski filtracyjne' },
];
