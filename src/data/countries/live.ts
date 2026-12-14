// Every live country outside Thailand. To add a country: write its module here
// (cities, regions, events), add its settings to ../lands.ts, and list it below.

import type { City } from '../cities';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { POLAND_CITIES, POLAND_EVENTS, POLAND_REGIONS } from './poland';
import { SCOTWALES_CITIES, SCOTWALES_EVENTS, SCOTWALES_REGIONS } from './scotwales';

export const ABROAD_CITIES: City[] = [...SCOTWALES_CITIES, ...POLAND_CITIES];
export const ABROAD_REGIONS: Region[] = [...SCOTWALES_REGIONS, ...POLAND_REGIONS];
export const ABROAD_EVENTS: SabaiEvent[] = [...SCOTWALES_EVENTS, ...POLAND_EVENTS];
