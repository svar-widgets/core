<script lang="ts" generics="T extends IOption">
	import { getInputId } from "./helpers/getInputId.js";
	import { getOptionText } from "./helpers/options.js";
	import type { IOption, TID } from "../types.js";

	type Props = {
		value?: TID | null;
		options?: T[];
		placeholder?: string;
		title?: string;
		tooltip?: string;
		disabled?: boolean;
		error?: boolean;
		textField?: string;
		clear?: boolean;
		id?: TID;
		css?: string;
		onchange?: (ev: { value: TID }) => void;
	};

	let {
		value = $bindable(""),
		options = [],
		placeholder = "",
		title = "",
		tooltip,
		disabled = false,
		error = false,
		textField = "label",
		clear = false,
		id,
		css = "",
		onchange,
	}: Props = $props();

	// svelte-ignore state_referenced_locally
	const inputId = $state(getInputId(id));

	function unselect() {
		value = "";
		onchange?.({ value });
	}

	function handleChange() {
		onchange?.({ value: value as TID });
	}
</script>

<div class="wx-select {css}" data-tooltip-text={tooltip}>
	<select
		id={inputId}
		bind:value
		{disabled}
		class:wx-error={error}
		{title}
		onchange={handleChange}
	>
		{#each options as option (option.id)}
			<option value={option.id}>{getOptionText(option, textField)}</option
			>
		{/each}
	</select>
	{#if !value && value !== 0}
		<div class="wx-placeholder">{placeholder}</div>
	{/if}

	{#if clear && !disabled && value}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<i class="wx-icon wxi-close" onclick={unselect}></i>
	{:else}<i class="wx-icon wxi-angle-down"></i>{/if}
</div>

<style>
	.wx-select {
		position: relative;
		width: var(--wx-input-width);
	}

	select {
		appearance: none;
		display: block;
		width: 100%;
		height: var(--wx-input-height);
		outline: none;
		background: var(--wx-input-background);
		border: var(--wx-input-border);
		border-radius: var(--wx-input-border-radius);
		font-family: var(--wx-input-font-family);
		font-size: var(--wx-input-font-size);
		line-height: var(--wx-input-line-height);
		font-weight: var(--wx-input-font-weight);
		text-align: var(--wx-input-text-align);
		color: var(--wx-input-font-color);
		padding: var(--wx-input-padding);
		padding-right: calc(
			var(--wx-input-icon-size) + var(--wx-input-icon-indent) * 2
		);
		overflow: hidden !important;
		text-overflow: ellipsis;
		cursor: pointer;
	}
	select:focus {
		border: var(--wx-input-border-focus);
	}
	select[disabled] {
		cursor: not-allowed;
		border: var(--wx-input-border-disabled);
		color: var(--wx-color-font-disabled);
		background: var(--wx-input-background-disabled);
	}
	select[disabled] ~ .wx-placeholder {
		color: var(--wx-color-font-disabled);
	}
	select[disabled] ~ .wx-icon {
		color: var(--wx-color-font-disabled);
	}
	select.wx-error {
		border-color: var(--wx-color-danger);
		color: var(--wx-color-danger);
	}
	select.wx-error option {
		color: var(--wx-input-font-color);
	}
	select.wx-error ~ .wx-icon {
		color: var(--wx-color-danger);
	}

	.wx-placeholder {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		border: var(--wx-input-border);
		border-color: transparent;
		font-family: var(--wx-input-font-family);
		font-size: var(--wx-input-font-size);
		line-height: var(--wx-input-line-height);
		font-weight: var(--wx-input-font-weight);
		text-align: var(--wx-input-text-align);
		color: var(--wx-input-placeholder-color);
		padding: var(--wx-input-padding);
		padding-right: calc(
			var(--wx-input-icon-size) + var(--wx-input-icon-indent) * 2
		);
		white-space: nowrap;
		overflow: hidden !important;
		text-overflow: ellipsis;
		cursor: pointer;
		pointer-events: none;
	}

	.wx-icon {
		position: absolute;
		right: var(--wx-input-icon-indent);
		top: 50%;
		transform: translateY(-50%);
		font-size: var(--wx-input-icon-size);
		line-height: 1;
		width: var(--wx-input-icon-size);
		height: var(--wx-input-icon-size);
		display: flex;
		justify-content: center;
		align-items: center;
		pointer-events: none;
		user-select: none;
		color: var(--wx-input-icon-color);
	}
	.wx-icon:before {
		display: block;
	}
	.wx-icon.wxi-close {
		pointer-events: all;
		cursor: pointer;
	}
	.wx-icon.wxi-close:hover {
		background: var(--wx-background-hover);
		border-radius: var(--wx-icon-border-radius);
	}
</style>
