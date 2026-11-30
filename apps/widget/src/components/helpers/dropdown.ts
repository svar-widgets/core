import type { DropdownOptions } from "../../types.js";

export function toDateDropdown(dropdown?: DropdownOptions) {
	if (!dropdown) dropdown = {};
	if (!dropdown.width) dropdown.width = "unset";
	return dropdown;
}
