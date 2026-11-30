<script lang="ts">
	import { getInputId } from "./helpers/getInputId.js";
	import type { TID } from "../types.js";

	type Props = {
		id?: TID;
		label?: string;
		inputValue?: TID;
		value?: boolean;
		disabled?: boolean;
		css?: string;
		onchange?: (ev: { value: boolean; inputValue: TID }) => void;
	};

	let {
		id,
		label = "",
		inputValue = "",
		value = $bindable(false),
		disabled = false,
		css = "",
		onchange,
	}: Props = $props();

	// svelte-ignore state_referenced_locally
	const inputId = $state(getInputId(id));

	function handlerChange({ target }: Event) {
		value = (target as HTMLInputElement).checked;
		onchange?.({ value, inputValue });
	}
</script>

<div class="wx-checkbox {css}">
	<input
		type="checkbox"
		id={inputId}
		{disabled}
		checked={value}
		value={inputValue}
		onchange={handlerChange}
	/>
	<label for={inputId}>
		<span></span>
		{#if label}<span>{label}</span>{/if}
	</label>
</div>

<style>
	.wx-checkbox {
		position: relative;
		display: inline-block;
		vertical-align: top;
		max-width: var(--wx-input-width);
	}
	input {
		appearance: none;
		width: 0;
		height: 0;
		opacity: 0;
		position: absolute;
		left: 0;
		top: 0;
		margin: 0;
		padding: 0;
	}
	label {
		display: flex;
		flex-wrap: nowrap;
		align-items: flex-start;
		font-family: var(--wx-checkbox-font-family);
		font-size: var(--wx-checkbox-font-size);
		line-height: var(--wx-checkbox-line-height);
		font-weight: var(--wx-checkbox-font-weight);
		color: var(--wx-checkbox-font-color);
		cursor: pointer;
	}
	span {
		display: block;
	}
	span + span {
		margin-left: 8px;
		padding-top: calc(
			(var(--wx-checkbox-height) - var(--wx-checkbox-line-height)) / 2
		);
		padding-bottom: calc(
			(var(--wx-checkbox-height) - var(--wx-checkbox-line-height)) / 2
		);
	}
	span:first-child {
		position: relative;
		flex-shrink: 0;
		padding-top: calc(
			(var(--wx-checkbox-height) - var(--wx-checkbox-size)) / 2
		);
		padding-bottom: calc(
			(var(--wx-checkbox-height) - var(--wx-checkbox-size)) / 2
		);
	}
	span:first-child:before {
		content: "";
		display: block;
		width: var(--wx-checkbox-size);
		height: var(--wx-checkbox-size);
		border: var(--wx-checkbox-border-width) solid
			var(--wx-checkbox-border-color);
		border-radius: var(--wx-checkbox-border-radius);
		background: var(--wx-input-background);
	}
	span:first-child:after {
		content: "";
		position: absolute;
		display: none;
		left: 50%;
		top: 50%;
		width: calc(var(--wx-checkbox-size) * 0.56);
		height: calc(var(--wx-checkbox-size) * 0.32);
		border-style: solid;
		border-color: var(--wx-color-primary-font);
		border-width: 0 0 calc(var(--wx-checkbox-size) * 0.12)
			calc(var(--wx-checkbox-size) * 0.12);
		transform: rotate(-45deg);
		margin-left: calc(var(--wx-checkbox-size) * -0.26);
		margin-top: calc(var(--wx-checkbox-size) * -0.24);
	}
	input:checked ~ label span:first-child:before {
		background: var(--wx-color-primary);
		border-color: transparent;
	}
	input:checked ~ label span:first-child:after {
		display: block;
	}
	input[disabled] ~ label {
		color: var(--wx-checkbox-border-color-disabled);
		cursor: not-allowed;
	}
	input[disabled]:not(:global(:checked)) ~ label span:first-child:before {
		border-color: var(--wx-checkbox-border-color-disabled);
	}
	input[disabled]:checked ~ label span:first-child:before {
		background: var(--wx-checkbox-border-color-disabled);
	}
	input[disabled] ~ label span:first-child:after {
		border-color: var(--wx-input-background);
	}

	.wx-list-checkbox {
		margin-right: 8px;
		pointer-events: none;
	}
</style>
