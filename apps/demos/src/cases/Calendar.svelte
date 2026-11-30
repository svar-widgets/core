<script lang="ts">
	import { Calendar, Locale } from "@svar-ui/svelte-core";
	import { de, cn } from "@svar-ui/core-locales";

	const markLine = (v: Date) =>
		v >= new Date(2022, 2, 13) && v <= new Date(2022, 2, 19)
			? "wx-inrange"
			: "";

	const markLine2 = (v: Date) =>
		v >= new Date(2022, 2, 8) && v <= new Date(2022, 2, 29)
			? "wx-inrange"
			: "";
</script>

<div class="demo-box">
	<h3>Calendar</h3>
	<div class="calendars">
		<Calendar value={new Date(2022, 2, 18)} />
		<Calendar current={new Date(2022, 2, 18)} markers={markLine} />
		<Calendar current={new Date(2022, 2, 18)} markers={markLine2} />
	</div>
</div>

<div class="demo-box">
	<h3>Calendar with Locale and Format</h3>
	<div class="calendars">
		<Locale words={de}>
			<Calendar value={new Date(2022, 2, 18)} />
		</Locale>
		<Locale words={cn}>
			<Calendar value={new Date(2022, 2, 18)} />
		</Locale>
		<Locale
			words={{
				...cn,
				formats: {
					...cn.formats,
					monthYearFormat: "%Y年%F",
					yearFormat: "%Y年",
				},
			}}
		>
			<Calendar value={new Date(2022, 2, 18)} />
		</Locale>
	</div>
</div>

<div class="calendars">
	<div class="demo-box">
		<h3>Calendar without buttons</h3>
		<Calendar value={new Date(2022, 2, 18)} buttons={false} />
	</div>
	<div class="demo-box" style="width: 300px; margin-top: 20px">
		<h3>Calendar with Today button only</h3>
		<Calendar value={new Date(2022, 2, 18)} buttons={["today"]} />
	</div>
</div>

<style>
	.calendars {
		display: flex;
		flex-direction: row;
		justify-content: flex-start;
		gap: 4px;
		flex-wrap: wrap;
	}

	.calendars > :global(*) {
		max-width: 300px;
	}
</style>
