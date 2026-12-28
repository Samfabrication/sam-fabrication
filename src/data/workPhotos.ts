// Real site photos supplied by SAM Fabrication (not AI-generated).
// Each photo links to the service page it best represents.
export interface WorkPhoto {
  file: string; // base name in /images/work/ (has .webp and .jpg)
  width: number;
  height: number;
  title: string;
  alt: string;
  serviceSlug: string;
  serviceLabel: string;
}

export const workPhotosData: WorkPhoto[] = [
  {
    file: 'yellow-ms-staircase-railing',
    width: 1068,
    height: 1428,
    title: 'MS staircase railing with ball details',
    alt: 'Yellow painted MS staircase railing with vertical bars and ball details, fitted along a building staircase',
    serviceSlug: 'ms-railings',
    serviceLabel: 'MS Railings',
  },
  {
    file: 'white-ms-balcony-grill',
    width: 1068,
    height: 800,
    title: 'Modern MS balcony grill',
    alt: 'White MS balcony grill with a modern staggered vertical bar design on an upper floor',
    serviceSlug: 'window-grills',
    serviceLabel: 'Window & Balcony Grills',
  },
  {
    file: 'ms-window-grills-new-building',
    width: 1068,
    height: 1418,
    title: 'MS window grills on a new building',
    alt: 'MS window grills fixed in the window openings of a new building under construction',
    serviceSlug: 'window-grills',
    serviceLabel: 'Window & Balcony Grills',
  },
  {
    file: 'terrace-roofing-sheet-shed',
    width: 1068,
    height: 794,
    title: 'Terrace roofing sheet shed',
    alt: 'Metal roofing sheet shed built over a terrace area between building walls',
    serviceSlug: 'metal-sheds',
    serviceLabel: 'Metal Sheds',
  },
  {
    file: 'roofing-sheet-shed-turbo-ventilator',
    width: 1068,
    height: 1423,
    title: 'Roofing sheet shed with turbo ventilator',
    alt: 'Blue metal roofing sheet shed with a stainless turbo ventilator fitted on the roof',
    serviceSlug: 'metal-sheds',
    serviceLabel: 'Metal Sheds',
  },
  {
    file: 'metal-roofing-shed-steel-frame',
    width: 1068,
    height: 792,
    title: 'Metal roofing shed on a steel frame',
    alt: 'Underside view of a metal roofing sheet shed showing the steel frame and purlins',
    serviceSlug: 'metal-sheds',
    serviceLabel: 'Metal Sheds',
  },
  {
    file: 'black-ms-staircase-partition',
    width: 1068,
    height: 1416,
    title: 'Black MS staircase partition',
    alt: 'Black MS vertical rectangular frame partition fitted alongside an indoor staircase',
    serviceSlug: 'staircase-fabrication',
    serviceLabel: 'Staircase Fabrication',
  },
  {
    file: 'ms-frame-fluted-glass-kitchen-partition',
    width: 1068,
    height: 1381,
    title: 'MS frame partition with fluted glass',
    alt: 'Black MS frame kitchen partition with a geometric design holding fluted glass panels',
    serviceSlug: 'custom-welding-fabrication',
    serviceLabel: 'Custom Welding & Fabrication',
  },
];
