// schema.org Place for a session venue, so search and AI answers can tell
// where each session runs. The area is stated per venue, never as Empowr's
// own location (owner 2026-12-18: Empowr is not a one-area organisation).
//
// Venue strings come from Members/KB in the pages' style:
//   "Honor Oak Community Centre, 50 Turnham Road, London, SE4 2JD"
//   "Sports Field, SE4 2HU"
// The local authority area is looked up from the postcode (postcodes.io,
// public, no key). A lookup failure only drops containedInPlace; it never
// fails a build, because the address alone is still correct.

const POSTCODE = /^([A-Z]{1,2}\d[\dA-Z]?) ?(\d[A-Z]{2})$/i;
const LOOKUP_REVALIDATE = 86400;

interface Parsed {
  name: string;
  street: string;
  locality: string;
  postcode: string | null;
}

export function parseVenue(venue: string): Parsed {
  const parts = venue.split(',').map((p) => p.trim()).filter(Boolean);
  const name = parts.shift() ?? venue;
  let postcode: string | null = null;
  let locality = '';
  // The postcode is the last part, or the tail of it ("London SE4 2JD").
  const last = parts[parts.length - 1] ?? '';
  const tail = last.match(/([A-Z]{1,2}\d[\dA-Z]? ?\d[A-Z]{2})$/i);
  if (tail) {
    const m = tail[1].match(POSTCODE)!;
    postcode = `${m[1]} ${m[2]}`.toUpperCase();
    const rest = last.slice(0, -tail[1].length).trim();
    parts.pop();
    if (rest) parts.push(rest);
  }
  if (parts.length && /^london$/i.test(parts[parts.length - 1])) locality = parts.pop()!;
  return { name, street: parts.join(', '), locality, postcode };
}

// Postcode → local authority district ("Lewisham"), one bulk call per page.
export async function districts(postcodes: string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const unique = [...new Set(postcodes)];
  if (!unique.length) return out;
  try {
    const res = await fetch('https://api.postcodes.io/postcodes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postcodes: unique }),
      next: { revalidate: LOOKUP_REVALIDATE },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { result: { query: string; result: { admin_district?: string } | null }[] };
    for (const r of body.result) {
      const d = r.result?.admin_district;
      if (d) out.set(r.query.toUpperCase(), d);
    }
  } catch (e) {
    console.warn(`venue-place: area lookup failed (${(e as Error).message}); address only`);
  }
  return out;
}

export function placeFor(venue: string, area: Map<string, string>) {
  const v = parseVenue(venue);
  const district = v.postcode ? area.get(v.postcode) : undefined;
  return {
    '@type': 'Place',
    name: v.name,
    address: {
      '@type': 'PostalAddress',
      ...(v.street ? { streetAddress: v.street } : {}),
      ...(v.locality ? { addressLocality: v.locality } : {}),
      ...(v.postcode ? { postalCode: v.postcode } : {}),
      addressCountry: 'GB',
    },
    ...(district ? { containedInPlace: { '@type': 'AdministrativeArea', name: district } } : {}),
  };
}
