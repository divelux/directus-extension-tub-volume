// Tub volume math. Inside dimensions only.
export type Shape = 'round' | 'rectangular' | 'oval';
export type LengthUnit = 'in' | 'cm';
export type VolumeUnit = 'gallons' | 'liters';

export const IN3_PER_GALLON = 231; // US gallon
export const CM3_PER_LITER = 1000;
export const LITERS_PER_GALLON = 3.785411784;
export const LB_PER_GALLON = 8.34;
export const KG_PER_LITER = 1;

export interface Dims {
	shape: Shape;
	length: number | null; // diameter for round
	width: number | null; // ignored for round
	depth: number | null;
}

export function toNumber(v: unknown): number | null {
	if (v === null || v === undefined || v === '') return null;
	const n = typeof v === 'number' ? v : Number(String(v).replace(',', '.'));
	return Number.isFinite(n) ? n : null;
}

export function round(n: number, places: number): number {
	const p = Math.pow(10, places);
	return Math.round(n * p) / p;
}

/** Floor area in square units of the length unit. */
export function area(d: Dims): number | null {
	const L = d.length, W = d.width;
	if (L === null || L <= 0) return null;
	if (d.shape === 'round') return Math.PI * (L / 2) * (L / 2);
	if (W === null || W <= 0) return null;
	if (d.shape === 'oval') return Math.PI * (L / 2) * (W / 2);
	return L * W;
}

/** Volume to the given depth, in the volume unit. */
export function volume(d: Dims, lu: LengthUnit, vu: VolumeUnit): number | null {
	const a = area(d);
	if (a === null || d.depth === null || d.depth <= 0) return null;
	const cubic = a * d.depth;
	const liters = lu === 'in' ? (cubic / IN3_PER_GALLON) * LITERS_PER_GALLON : cubic / CM3_PER_LITER;
	return vu === 'liters' ? liters : liters / LITERS_PER_GALLON;
}

export function convertVolume(n: number, from: VolumeUnit, to: VolumeUnit): number {
	if (from === to) return n;
	return from === 'gallons' ? n * LITERS_PER_GALLON : n / LITERS_PER_GALLON;
}

/** Weight of the water: lb for gallons, kg for liters. */
export function waterWeight(n: number, vu: VolumeUnit): number {
	return vu === 'gallons' ? n * LB_PER_GALLON : n * KG_PER_LITER;
}

/**
 * How much the level rises when a person sits in, in the length unit.
 * Body density is close to water, so displaced water ≈ 0.9 × body weight.
 * bodyWeight is lb when lu = 'in', kg when lu = 'cm'.
 */
export function levelRise(d: Dims, lu: LengthUnit, bodyWeight: number | null): number | null {
	const a = area(d);
	if (a === null || bodyWeight === null || bodyWeight <= 0) return null;
	if (lu === 'in') {
		const gallons = (0.9 * bodyWeight) / LB_PER_GALLON;
		return (gallons * IN3_PER_GALLON) / a;
	}
	const liters = 0.9 * bodyWeight; // kg ≈ liters
	return (liters * CM3_PER_LITER) / a;
}

export function storedDecimals(type: string, places: number): number {
	return type === 'integer' || type === 'bigInteger' ? 0 : places;
}
