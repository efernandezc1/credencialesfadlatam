export type SceneFx =
  | 'deep'
  | 'iris'
  | 'warp'
  | 'curtain'
  | 'slices'
  | 'flip'
  | 'arrival';

export interface Scene {
  id: string;
  weight: number;
  fx: SceneFx;
}

export interface Service {
  n: string;
  t: string;
  d: string;
  tags: string[];
  /** Poster carrusel — colocar archivo en public/images/servicios/ */
  image?: string;
  /** Video popup al clic — colocar archivo en public/video/servicios/ */
  video?: string;
}

export interface NavLink {
  href: string;
  label: string;
}
