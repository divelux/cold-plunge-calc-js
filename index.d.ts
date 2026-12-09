export type Units = 'us' | 'metric';
export interface IceResult { ice: number; iceUnit: 'lb' | 'kg'; heatKJ: number; heatBTU: number; waterRise: number; waterRiseUnit: 'gal' | 'L'; belowIceLimit: boolean; bags: number | null; cost: number | null; }
export function iceNeeded(volume: number, start: number, target: number, opts?: { units?: Units; loss?: number; iceTemp?: number; bag?: number; pricePerBag?: number }): IceResult;
export interface TubResult { brim: number; fill: number; fillDepth: number; displaced: number; waterWeight: number; floorLoad: number; overflow: boolean; volumeUnit: string; lengthUnit: string; weightUnit: string; loadUnit: string; }
export function tubVolume(shape: 'round' | 'rect' | 'oval', height: number, waterDepth: number, opts?: { units?: Units; diameter?: number; length?: number; width?: number; bodyWeight?: number }): TubResult;
export interface ChillerResult { kwhDay: number; kwhMonth: number; costMonth: number; costYear: number; centsPerKwh: number; }
export function chillerCost(watts: number, hoursPerDay: number, opts?: { state?: string; centsPerKwh?: number; daysPerMonth?: number }): ChillerResult;
export function stateRates(): { source: string; url: string; unit: string; us_average: number; states: Record<string, number> };
export function fToC(f: number): number;
export function cToF(c: number): number;
