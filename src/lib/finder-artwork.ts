interface FinderArtwork {
  path: string;
  alt: string;
  width: number;
  height: number;
  courseLabel?: RegExp;
}

// One entry per course type. Part and legacy Level labels come from Members.
export const FINDER_ARTWORK: Readonly<Partial<Record<string, readonly FinderArtwork[]>>> = {};

export function finderEventImagePath(offering: string, label: string | null): string {
  const art = FINDER_ARTWORK[offering]?.find(
    ({ courseLabel }) => !courseLabel || courseLabel.test(label?.trim() ?? ''),
  );
  return art?.path ?? '/og-image.png';
}
