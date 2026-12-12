import { defineInterface } from '@directus/extensions-sdk';
import InterfaceComponent from './interface.vue';

export default defineInterface({
	id: 'tub-volume',
	name: 'Tub Volume',
	icon: 'water_full',
	description: 'Work out the water volume of a round, rectangular or oval tub from its inside size and save it in gallons or liters.',
	component: InterfaceComponent,
	types: ['integer', 'bigInteger', 'float', 'decimal'],
	group: 'standard',
	recommendedDisplays: ['formatted-value'],
	options: [
		{
			field: 'unit',
			name: 'Saved unit',
			type: 'string',
			meta: {
				width: 'half',
				interface: 'select-dropdown',
				options: { choices: [ { text: 'US gallons', value: 'gallons' }, { text: 'Liters', value: 'liters' } ] },
			},
			schema: { default_value: 'gallons' },
		},
		{
			field: 'lengthUnit',
			name: 'Size entered in',
			type: 'string',
			meta: {
				width: 'half',
				interface: 'select-dropdown',
				options: { choices: [ { text: 'Inches', value: 'in' }, { text: 'Centimeters', value: 'cm' } ] },
			},
			schema: { default_value: 'in' },
		},
		{
			field: 'defaultShape',
			name: 'Default shape',
			type: 'string',
			meta: {
				width: 'half',
				interface: 'select-dropdown',
				options: { choices: [ { text: 'Round (barrel)', value: 'round' }, { text: 'Rectangular', value: 'rectangular' }, { text: 'Oval', value: 'oval' } ] },
			},
			schema: { default_value: 'round' },
		},
		{
			field: 'decimals',
			name: 'Decimals',
			type: 'integer',
			meta: { width: 'half', interface: 'input', options: { min: 0, max: 4 } },
			schema: { default_value: 1 },
		},
		{
			field: 'bodyWeight',
			name: 'Body weight for the fill-line hint',
			type: 'float',
			meta: {
				width: 'half',
				interface: 'input',
				note: 'lb when sizes are in inches, kg when in centimeters. Leave empty to hide the hint.',
			},
		},
	],
});
