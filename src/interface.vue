<template>
	<div class="tub-volume">
		<div class="row">
			<label class="field">
				<span class="label">Shape</span>
				<select v-model="shape" :disabled="disabled" class="select" aria-label="Tub shape">
					<option value="round">Round (barrel)</option>
					<option value="rectangular">Rectangular</option>
					<option value="oval">Oval</option>
				</select>
			</label>
			<label class="field">
				<span class="label">{{ shape === 'round' ? 'Diameter' : 'Length' }} ({{ lengthUnit }})</span>
				<v-input v-model="length" type="number" :float="true" :min="0" :disabled="disabled" />
			</label>
			<label v-if="shape !== 'round'" class="field">
				<span class="label">Width ({{ lengthUnit }})</span>
				<v-input v-model="width" type="number" :float="true" :min="0" :disabled="disabled" />
			</label>
			<label class="field">
				<span class="label">Water depth ({{ lengthUnit }})</span>
				<v-input v-model="depth" type="number" :float="true" :min="0" :disabled="disabled" />
			</label>
		</div>
		<div class="row actions">
			<v-button small secondary :disabled="disabled || computedVolume === null" @click="save">
				Save {{ computedText || 'volume' }}
			</v-button>
		</div>
		<p class="hint" aria-live="polite">{{ storedText }}</p>
		<p v-if="weightText" class="hint">{{ weightText }}</p>
		<p v-if="riseText" class="hint">{{ riseText }}</p>
	</div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from 'vue';
import type { PropType } from 'vue';
import { convertVolume, levelRise, round, storedDecimals, toNumber, volume, waterWeight } from './volume';
import type { Dims, LengthUnit, Shape, VolumeUnit } from './volume';

export default defineComponent({
	props: {
		value: { type: [Number, String] as PropType<number | string | null>, default: null },
		disabled: { type: Boolean, default: false },
		type: { type: String, default: 'float' },
		unit: { type: String, default: 'gallons' },
		lengthUnit: { type: String, default: 'in' },
		defaultShape: { type: String, default: 'round' },
		bodyWeight: { type: [Number, String] as PropType<number | string | null>, default: null },
		decimals: { type: Number, default: 1 },
	},
	emits: ['input'],
	setup(props, { emit }) {
		const vu = computed<VolumeUnit>(() => (props.unit === 'liters' ? 'liters' : 'gallons'));
		const lu = computed<LengthUnit>(() => (props.lengthUnit === 'cm' ? 'cm' : 'in'));
		const places = computed(() => Math.max(0, Math.min(4, Math.trunc(Number(props.decimals) || 0))));
		const shape = ref<Shape>(['round', 'rectangular', 'oval'].includes(props.defaultShape) ? (props.defaultShape as Shape) : 'round');
		const length = ref<string | number | null>(null);
		const width = ref<string | number | null>(null);
		const depth = ref<string | number | null>(null);

		const dims = computed<Dims>(() => ({
			shape: shape.value,
			length: toNumber(length.value),
			width: toNumber(width.value),
			depth: toNumber(depth.value),
		}));
		const computedVolume = computed(() => volume(dims.value, lu.value, vu.value));
		const sym = (u: VolumeUnit) => (u === 'gallons' ? 'gal' : 'L');
		const other = computed<VolumeUnit>(() => (vu.value === 'gallons' ? 'liters' : 'gallons'));

		const computedText = computed(() => {
			const v = computedVolume.value;
			return v === null ? '' : `${round(v, places.value)} ${sym(vu.value)}`;
		});

		const storedText = computed(() => {
			const n = toNumber(props.value);
			if (n === null) return 'Enter the inside size of the tub, then save the volume.';
			return `Saved: ${n} ${sym(vu.value)} (= ${round(convertVolume(n, vu.value, other.value), places.value)} ${sym(other.value)})`;
		});

		const weightText = computed(() => {
			const v = computedVolume.value;
			if (v === null) return '';
			const w = waterWeight(v, vu.value);
			const wu = vu.value === 'gallons' ? 'lb' : 'kg';
			return `Water weight about ${Math.round(w)} ${wu}, before the tub and a person.`;
		});

		const riseText = computed(() => {
			const r = levelRise(dims.value, lu.value, toNumber(props.bodyWeight));
			if (r === null) return '';
			return `A person of ${toNumber(props.bodyWeight)} ${lu.value === 'in' ? 'lb' : 'kg'} raises the level about ${round(r, 1)} ${lu.value}. Fill that much below where the water should end up.`;
		});

		function save(): void {
			const v = computedVolume.value;
			if (v === null) return;
			emit('input', round(v, storedDecimals(props.type, places.value)));
		}

		return { shape, length, width, depth, computedVolume, computedText, storedText, weightText, riseText, save };
	},
});
</script>

<style scoped>
.row {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
}
.field {
	display: flex;
	flex-direction: column;
	gap: 4px;
	flex: 1 1 140px;
	min-width: 0;
}
.label {
	color: var(--theme--foreground-subdued, #a2b5cd);
	font-size: 14px;
}
.select {
	height: var(--theme--form--field--input--height, 52px);
	padding: 0 12px;
	border: var(--theme--border-width, 2px) solid var(--theme--form--field--input--border-color, #e4eaf1);
	border-radius: var(--theme--border-radius, 6px);
	background: var(--theme--form--field--input--background, #fff);
	color: var(--theme--foreground, #4f5464);
	font: inherit;
}
.select:focus-visible {
	outline: 2px solid var(--theme--primary, #6644ff);
}
.actions {
	margin-top: 12px;
}
.hint {
	margin-top: 4px;
	color: var(--theme--foreground-subdued, #a2b5cd);
	font-size: 14px;
	line-height: 20px;
}
</style>
