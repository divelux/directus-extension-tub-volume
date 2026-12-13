# Tub Volume — Directus interface

> Made by **DIVELUX Wellness** ([diveluxwellness.com](https://diveluxwellness.com/)) — a US store for portable cold plunge tubs, water chillers, portable saunas and red light therapy. Free tools: [diveluxwellness.com/tools](https://diveluxwellness.com/tools/).

A Directus interface for number fields that works out how much water a tub holds. Editors pick the shape (round/barrel, rectangular or oval), type the **inside** length, width (or diameter) and water depth, and save the result in US gallons or liters. Useful for product catalogs of cold plunge tubs, hot tubs, stock tanks or planters, and for spa or gym equipment records.

Below the inputs it also shows:

- the same volume in the other unit,
- the weight of that water (lb or kg), so you can check a deck or floor rating,
- an optional fill-line hint: how much the level rises when a person of a given weight sits in.

## Install

```bash
npm install directus-extension-tub-volume
```

Or install it from the Marketplace in Data Studio (Settings → Marketplace). Works with Directus 11 and 12.

## Use

1. Create a number field (integer, float or decimal).
2. Choose the **Tub Volume** interface.
3. Options: saved unit (gallons or liters), size entered in (inches or centimeters), default shape, decimals, and an optional body weight for the fill-line hint.

## The math

- Round: π × (diameter ÷ 2)² × depth
- Rectangular: length × width × depth
- Oval: π × (length ÷ 2) × (width ÷ 2) × depth
- Cubic inches ÷ 231 = US gallons; cubic centimeters ÷ 1000 = liters; 1 gallon = 3.785 liters; 1 gallon of water ≈ 8.34 lb.
- Fill line: the human body is close to the density of water, so a seated person displaces roughly 0.9 × body weight of water. Level rise = displaced volume ÷ floor area.

Example: a barrel 30 in across filled 28 in deep holds about 85.7 gallons (≈ 715 lb of water); a 180 lb person raises the level about 6.3 in.

The same formulas run in the free browser [cold plunge volume calculator](https://diveluxwellness.com/tools/cold-plunge-volume-calculator/) by DIVELUX Wellness.

## Safety note

For general education only, not medical advice. Talk to your doctor before cold or heat exposure, especially if you have a heart condition, high blood pressure, are pregnant, or have Raynaud's. Run chillers and heaters only as their manuals say, on a GFCI outlet.

## Development

```bash
npm install
npm run build
npm test
npx directus-extension validate
```

## License

MIT © DIVELUX
