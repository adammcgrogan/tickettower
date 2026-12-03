import { pages } from '$lib/pages';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => pages.map((p) => ({ slug: p.slug }));
