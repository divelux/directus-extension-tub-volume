// Mounts the BUILT interface (dist/index.js) with stand-ins for v-input / v-button. Run `npm run build` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { GlobalRegistrator } from '@happy-dom/global-registrator';
GlobalRegistrator.register();
const { mount } = await import('@vue/test-utils');
const { defineComponent, h, nextTick } = await import('vue');
const ext = (await import('../dist/index.js')).default;
const VInput = defineComponent({ props: { modelValue: [String, Number], disabled: Boolean, type: String, float: Boolean, min: Number }, emits: ['update:modelValue'],
	setup: (p, { emit }) => () => h('input', { class: 'vi', value: p.modelValue ?? '', onInput: (e) => emit('update:modelValue', e.target.value === '' ? null : Number(e.target.value)) }) });
const VButton = defineComponent({ props: { disabled: Boolean, small: Boolean, secondary: Boolean }, emits: ['click'],
	setup: (p, { emit, slots }) => () => h('button', { class: 'vb', disabled: p.disabled, onClick: () => emit('click') }, slots.default?.()) });
const make = (props) => mount(ext.component, { props: { type: 'float', ...props }, global: { components: { VInput, VButton } } });

test('id and types', () => { assert.equal(ext.id, 'tub-volume'); assert.ok(ext.types.includes('float')); });
test('rectangular tub saves gallons, shows weight and fill line', async () => {
	const w = make({ unit: 'gallons', lengthUnit: 'in', defaultShape: 'rectangular', bodyWeight: 180 });
	const [L, W, D] = w.findAll('input.vi');
	await L.setValue('60'); await W.setValue('24'); await D.setValue('24'); await nextTick();
	assert.match(w.text(), /1248 lb/);
	assert.match(w.text(), /about 3\.1 in/);
	await w.find('button.vb').trigger('click');
	assert.deepEqual(w.emitted('input')[0], [149.6]);
});
test('round metric in liters, integer field rounds', async () => {
	const w = make({ unit: 'liters', lengthUnit: 'cm', type: 'integer' });
	const [L, D] = w.findAll('input.vi');
	await L.setValue('75'); await D.setValue('70'); await nextTick();
	await w.find('button.vb').trigger('click');
	assert.deepEqual(w.emitted('input')[0], [309]);
});
test('saved value shows other unit', () => { const w = make({ value: 100, unit: 'gallons' }); assert.match(w.text(), /Saved: 100 gal \(= 378\.5 L\)/); });
