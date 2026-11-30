<script lang="ts">
    import type { Icon as TablerIcon } from "@tabler/icons-svelte";
    import IconBrandTwitch from "@tabler/icons-svelte/icons/brand-twitch";
    import IconBrandX from "@tabler/icons-svelte/icons/brand-x";
    import IconMicrophone from "@tabler/icons-svelte/icons/microphone";
    import type { CasterData } from "../types/CasterData";

    let { caster = $bindable() }: { caster: CasterData } = $props();
</script>

<!-- Each box starts with an icon that says what it is, and stays once the box is filled in. -->
{#snippet field(Icon: TablerIcon, label: string, placeholder: string, value: string, set: (v: string) => void)}
    <label class="field" style:--pad-start="calc(var(--spacing) + 1.25rem)" title={label}>
        <span class="adornment start" aria-hidden="true"><Icon size={20} /></span>
        <input type="text" {placeholder} aria-label={label} {value} oninput={(e) => set(e.currentTarget.value)} />
    </label>
{/snippet}

<section class="panel">
    {@render field(IconMicrophone, "Broadcaster Name", "Broadcaster", caster.name, (v) => (caster.name = v))}
    <div class="row" role="group" aria-label="Social media">
        {@render field(IconBrandX, "Twitter Handle", "Handle", caster.twitter, (v) => (caster.twitter = v))}
        {@render field(IconBrandTwitch, "Twitch Handle", "Handle", caster.twitch, (v) => (caster.twitch = v))}
    </div>
</section>
