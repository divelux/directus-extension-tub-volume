import { test } from 'node:test';
import assert from 'node:assert/strict';
import { volume, levelRise, convertVolume, waterWeight, area } from './load.js';

const near = (a, b, tol = 0.1) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('round barrel 30 in x 28 in ≈ 85.7 gal', () => near(volume({ shape: 'round', length: 30, width: null, depth: 28 }, 'in', 'gallons'), 85.68));
test('rectangle 60x24x24 in ≈ 149.6 gal', () => near(volume({ shape: 'rectangular', length: 60, width: 24, depth: 24 }, 'in', 'gallons'), 149.61));
test('oval 56x28x24 in ≈ 127.9 gal', () => near(volume({ shape: 'oval', length: 56, width: 28, depth: 24 }, 'in', 'gallons'), 127.95));
test('metric round 75 cm x 70 cm ≈ 309 L', () => near(volume({ shape: 'round', length: 75, width: null, depth: 70 }, 'cm', 'liters'), 309.25));
test('gallons <-> liters', () => { near(convertVolume(1, 'gallons', 'liters'), 3.785, 0.001); near(convertVolume(3.785411784, 'liters', 'gallons'), 1, 1e-9); });
test('water weight', () => { near(waterWeight(100, 'gallons'), 834, 0.01); near(waterWeight(100, 'liters'), 100, 0.01); });
test('level rise 180 lb in 30 in barrel ≈ 6.3 in', () => near(levelRise({ shape: 'round', length: 30, width: null, depth: 28 }, 'in', 180), 6.35));
test('level rise 80 kg in 150x60 cm ≈ 8 cm', () => near(levelRise({ shape: 'rectangular', length: 150, width: 60, depth: 60 }, 'cm', 80), 8.0));
test('missing or bad sizes give null', () => {
	assert.equal(volume({ shape: 'rectangular', length: 60, width: null, depth: 24 }, 'in', 'gallons'), null);
	assert.equal(volume({ shape: 'round', length: -1, width: null, depth: 24 }, 'in', 'gallons'), null);
	assert.equal(area({ shape: 'oval', length: 10, width: 0, depth: 1 }), null);
	assert.equal(levelRise({ shape: 'round', length: 30, width: null, depth: 28 }, 'in', null), null);
});
