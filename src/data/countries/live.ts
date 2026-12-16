// Every live country outside Thailand. To add a country: write its module here
// (cities, regions, events), add its settings to ../lands.ts, list it below and
// set `live: true` on it in ../countries.ts.

import type { City } from '../cities';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { ENGLAND_CITIES, ENGLAND_EVENTS, ENGLAND_REGIONS } from './england';
import { SCOTWALES_CITIES, SCOTWALES_EVENTS, SCOTWALES_REGIONS } from './scotwales';
import { POLAND_CITIES, POLAND_EVENTS, POLAND_REGIONS } from './poland';
import { NETHERLANDS_CITIES, NETHERLANDS_EVENTS, NETHERLANDS_REGIONS } from './netherlands';
import { SPAIN_CITIES, SPAIN_EVENTS, SPAIN_REGIONS } from './spain';
import { UAE_CITIES, UAE_EVENTS, UAE_REGIONS } from './uae';
import { USA_CITIES, USA_EVENTS, USA_REGIONS } from './usa';
import { FRANCE_CITIES, FRANCE_EVENTS, FRANCE_REGIONS } from './france';
import { GREECE_CITIES, GREECE_EVENTS, GREECE_REGIONS } from './greece';
import { GERMANY_CITIES, GERMANY_EVENTS, GERMANY_REGIONS } from './germany';
import { PORTUGAL_CITIES, PORTUGAL_EVENTS, PORTUGAL_REGIONS } from './portugal';
import { ITALY_CITIES, ITALY_EVENTS, ITALY_REGIONS } from './italy';
import { JAPAN_CITIES, JAPAN_EVENTS, JAPAN_REGIONS } from './japan';
import { CHINA_CITIES, CHINA_EVENTS, CHINA_REGIONS } from './china';
import { RUSSIA_CITIES, RUSSIA_EVENTS, RUSSIA_REGIONS } from './russia';
import { TURKEY_CITIES, TURKEY_EVENTS, TURKEY_REGIONS } from './turkey';
import { INDONESIA_CITIES, INDONESIA_EVENTS, INDONESIA_REGIONS } from './indonesia';
import { SOUTH_KOREA_CITIES, SOUTH_KOREA_EVENTS, SOUTH_KOREA_REGIONS } from './southkorea';
import { VIETNAM_CITIES, VIETNAM_EVENTS, VIETNAM_REGIONS } from './vietnam';
import { AUSTRALIA_CITIES, AUSTRALIA_EVENTS, AUSTRALIA_REGIONS } from './australia';
import { MEXICO_CITIES, MEXICO_EVENTS, MEXICO_REGIONS } from './mexico';
import { EGYPT_CITIES, EGYPT_EVENTS, EGYPT_REGIONS } from './egypt';
import { CAMBODIA_CITIES, CAMBODIA_EVENTS, CAMBODIA_REGIONS } from './cambodia';
import { LAOS_CITIES, LAOS_EVENTS, LAOS_REGIONS } from './laos';
import { MALAYSIA_CITIES, MALAYSIA_EVENTS, MALAYSIA_REGIONS } from './malaysia';
import { SINGAPORE_CITIES, SINGAPORE_EVENTS, SINGAPORE_REGIONS } from './singapore';
import { PHILIPPINES_CITIES, PHILIPPINES_EVENTS, PHILIPPINES_REGIONS } from './philippines';
import { INDIA_CITIES, INDIA_EVENTS, INDIA_REGIONS } from './india';
import { PERU_CITIES, PERU_EVENTS, PERU_REGIONS } from './peru';
import { BOLIVIA_CITIES, BOLIVIA_EVENTS, BOLIVIA_REGIONS } from './bolivia';
import { ARGENTINA_CITIES, ARGENTINA_EVENTS, ARGENTINA_REGIONS } from './argentina';
import { BRAZIL_CITIES, BRAZIL_EVENTS, BRAZIL_REGIONS } from './brazil';
import { COLOMBIA_CITIES, COLOMBIA_EVENTS, COLOMBIA_REGIONS } from './colombia';
import { CHILE_CITIES, CHILE_EVENTS, CHILE_REGIONS } from './chile';
import { ECUADOR_CITIES, ECUADOR_EVENTS, ECUADOR_REGIONS } from './ecuador';
import { COSTA_RICA_CITIES, COSTA_RICA_EVENTS, COSTA_RICA_REGIONS } from './costarica';
import { SRI_LANKA_CITIES, SRI_LANKA_EVENTS, SRI_LANKA_REGIONS } from './srilanka';
import { NEPAL_CITIES, NEPAL_EVENTS, NEPAL_REGIONS } from './nepal';
import { MALDIVES_CITIES, MALDIVES_EVENTS, MALDIVES_REGIONS } from './maldives';
import { URUGUAY_CITIES, URUGUAY_EVENTS, URUGUAY_REGIONS } from './uruguay';

const MODULES: { cities: City[]; regions: Region[]; events: SabaiEvent[] }[] = [
  { cities: ENGLAND_CITIES, regions: ENGLAND_REGIONS, events: ENGLAND_EVENTS },
  { cities: SCOTWALES_CITIES, regions: SCOTWALES_REGIONS, events: SCOTWALES_EVENTS },
  { cities: POLAND_CITIES, regions: POLAND_REGIONS, events: POLAND_EVENTS },
  { cities: NETHERLANDS_CITIES, regions: NETHERLANDS_REGIONS, events: NETHERLANDS_EVENTS },
  { cities: SPAIN_CITIES, regions: SPAIN_REGIONS, events: SPAIN_EVENTS },
  { cities: UAE_CITIES, regions: UAE_REGIONS, events: UAE_EVENTS },
  { cities: USA_CITIES, regions: USA_REGIONS, events: USA_EVENTS },
  { cities: FRANCE_CITIES, regions: FRANCE_REGIONS, events: FRANCE_EVENTS },
  { cities: GREECE_CITIES, regions: GREECE_REGIONS, events: GREECE_EVENTS },
  { cities: GERMANY_CITIES, regions: GERMANY_REGIONS, events: GERMANY_EVENTS },
  { cities: PORTUGAL_CITIES, regions: PORTUGAL_REGIONS, events: PORTUGAL_EVENTS },
  { cities: ITALY_CITIES, regions: ITALY_REGIONS, events: ITALY_EVENTS },
  { cities: JAPAN_CITIES, regions: JAPAN_REGIONS, events: JAPAN_EVENTS },
  { cities: CHINA_CITIES, regions: CHINA_REGIONS, events: CHINA_EVENTS },
  { cities: RUSSIA_CITIES, regions: RUSSIA_REGIONS, events: RUSSIA_EVENTS },
  { cities: TURKEY_CITIES, regions: TURKEY_REGIONS, events: TURKEY_EVENTS },
  { cities: INDONESIA_CITIES, regions: INDONESIA_REGIONS, events: INDONESIA_EVENTS },
  { cities: SOUTH_KOREA_CITIES, regions: SOUTH_KOREA_REGIONS, events: SOUTH_KOREA_EVENTS },
  { cities: MEXICO_CITIES, regions: MEXICO_REGIONS, events: MEXICO_EVENTS },
  { cities: VIETNAM_CITIES, regions: VIETNAM_REGIONS, events: VIETNAM_EVENTS },
  { cities: AUSTRALIA_CITIES, regions: AUSTRALIA_REGIONS, events: AUSTRALIA_EVENTS },
  { cities: EGYPT_CITIES, regions: EGYPT_REGIONS, events: EGYPT_EVENTS },
  { cities: CAMBODIA_CITIES, regions: CAMBODIA_REGIONS, events: CAMBODIA_EVENTS },
  { cities: LAOS_CITIES, regions: LAOS_REGIONS, events: LAOS_EVENTS },
  { cities: MALAYSIA_CITIES, regions: MALAYSIA_REGIONS, events: MALAYSIA_EVENTS },
  { cities: SINGAPORE_CITIES, regions: SINGAPORE_REGIONS, events: SINGAPORE_EVENTS },
  { cities: PHILIPPINES_CITIES, regions: PHILIPPINES_REGIONS, events: PHILIPPINES_EVENTS },
  { cities: INDIA_CITIES, regions: INDIA_REGIONS, events: INDIA_EVENTS },
  { cities: PERU_CITIES, regions: PERU_REGIONS, events: PERU_EVENTS },
  { cities: BOLIVIA_CITIES, regions: BOLIVIA_REGIONS, events: BOLIVIA_EVENTS },
  { cities: ARGENTINA_CITIES, regions: ARGENTINA_REGIONS, events: ARGENTINA_EVENTS },
  { cities: BRAZIL_CITIES, regions: BRAZIL_REGIONS, events: BRAZIL_EVENTS },
  { cities: COLOMBIA_CITIES, regions: COLOMBIA_REGIONS, events: COLOMBIA_EVENTS },
  { cities: CHILE_CITIES, regions: CHILE_REGIONS, events: CHILE_EVENTS },
  { cities: ECUADOR_CITIES, regions: ECUADOR_REGIONS, events: ECUADOR_EVENTS },
  { cities: COSTA_RICA_CITIES, regions: COSTA_RICA_REGIONS, events: COSTA_RICA_EVENTS },
  { cities: SRI_LANKA_CITIES, regions: SRI_LANKA_REGIONS, events: SRI_LANKA_EVENTS },
  { cities: NEPAL_CITIES, regions: NEPAL_REGIONS, events: NEPAL_EVENTS },
  { cities: MALDIVES_CITIES, regions: MALDIVES_REGIONS, events: MALDIVES_EVENTS },
  { cities: URUGUAY_CITIES, regions: URUGUAY_REGIONS, events: URUGUAY_EVENTS },
];

export const ABROAD_CITIES: City[] = MODULES.flatMap((m) => m.cities);
export const ABROAD_REGIONS: Region[] = MODULES.flatMap((m) => m.regions);
export const ABROAD_EVENTS: SabaiEvent[] = MODULES.flatMap((m) => m.events);
