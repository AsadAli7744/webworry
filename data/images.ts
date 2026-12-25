/** Images in public/images. `small` and `tiny` are the widths of the "-sm" and "-xs" versions, where there are any. */
export const images = {
  about: { width: 1600, height: 946, small: 800, tiny: 400 },
  "barber-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "barber-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  "clinic-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "clinic-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  contact: { width: 1100, height: 922, small: 800, tiny: 400 },
  faq: { width: 1000, height: 667, small: undefined, tiny: 400 },
  "florist-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "florist-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  founders: { width: 809, height: 676, small: 560 },
  "furniture-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "furniture-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  "hero-cafe": { width: 1700, height: 1288, small: 800, tiny: 400 },
  "hero-founder": { width: 1700, height: 1304, small: 800, tiny: 400 },
  "hero-maker": { width: 1700, height: 1288, small: 800, tiny: 400 },
  "law-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "law-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  logo: { width: 640, height: 131, small: 420 },
  "logo-full": { width: 1000, height: 222, small: 680 },
  maker: { width: 1100, height: 1187, small: 800, tiny: 400 },
  planning: { width: 900, height: 703, small: undefined, tiny: 400 },
  "restaurant-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "restaurant-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  "startup-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "startup-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
  "store-desk": { width: 1600, height: 1000, small: 800, tiny: 400 },
  "store-phone": { width: 585, height: 1266, small: 420, tiny: 200 },
} as const satisfies Record<
  string,
  { width: number; height: number; small?: number; tiny?: number }
>;

export type ImageName = keyof typeof images;
