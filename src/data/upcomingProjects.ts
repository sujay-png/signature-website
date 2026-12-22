export interface UpcomingProject {
  id: string;
  name: string;
  location: string;
  image: { src: string; alt: string; width: number; height: number };
  /** Karnataka RERA registration number. Hidden on the site while empty. */
  reraNumber: string;
}

/** Add an entry here and it appears on /upcoming-projects automatically. */
export const upcomingProjects: UpcomingProject[] = [
  {
    id: 'signature-ora',
    name: 'Signature Ora',
    location: 'Subhash Nagar, Mangaluru',
    image: {
      src: '/images/upcoming/signature-ora.webp',
      alt: 'Signature Ora, Subhash Nagar, Mangaluru: architectural visualisation of the building at dusk',
      width: 1600,
      height: 1093,
    },
    reraNumber: '',
  },
];
