/**
 * Jedno wejście do danych przykładowych. JSON nie zna typów literalnych (`'ok' | 'soon'`),
 * więc rzutujemy tutaj, w jednym miejscu. Poprawność kształtu pilnują `evals/`.
 * W produkcji ten moduł zastąpią narzędzia Adama (`src/lib/adam-tools.ts`).
 */
import type {
  DriveContext,
  Order,
  Part,
  PartCategory,
  Repair,
  ServiceRule,
  Symptom,
  Vehicle,
} from '@/types/domain';

import ordersJson from './orders.json';
import partsJson from './parts.json';
import repairsJson from './repairs.json';
import serviceJson from './service.json';
import symptomsJson from './symptoms.json';
import vehicleJson from './vehicle.json';

export const vehicle = vehicleJson.vehicle as Vehicle;
export const driveContext = vehicleJson.context as DriveContext;
export const labourRatePln = vehicleJson.labourRatePln as [number, number];

export const symptoms = symptomsJson as Symptom[];
export const repairs = repairsJson as Repair[];
export const parts = partsJson.parts as Part[];
export const partCategories = partsJson.categories as PartCategory[];
export const orders = ordersJson as Order[];
export const serviceRules = serviceJson as ServiceRule[];

export const findSymptom = (id: string) => symptoms.find((s) => s.id === id);
export const findRepair = (id: string | undefined) => (id ? repairs.find((r) => r.id === id) : undefined);
export const findPartForCategory = (category: string) => parts.find((p) => p.category === category);
