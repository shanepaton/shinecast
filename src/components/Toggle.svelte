<script lang="ts">
    let { label, checked = $bindable(), disabled = false }: { label: string; checked: boolean; disabled?: boolean } = $props();
</script>

<button type="button" role="switch" aria-checked={checked} aria-label={label} {disabled} onclick={() => (checked = !checked)}>
    <span></span>
</button>

<style>
    /* A raised track with a knob. Switched on it sinks in and takes the accent colour, like a pressed button. */
    button {
        --track-width: 3.25rem;
        --track-height: 1.75rem;
        --knob: 1.25rem;
        --inset: calc((var(--track-height) - var(--knob)) / 2);

        width: var(--track-width);
        height: var(--track-height);
        padding: 0;
        border-radius: var(--track-height);
    }

    span {
        display: block;
        width: var(--knob);
        aspect-ratio: 1;
        margin: 0 var(--inset);
        border-radius: 50%;
        background: var(--text);
        transition: translate var(--press-time);
    }

    button[aria-checked="true"] {
        background: var(--fg);
    }

    button[aria-checked="true"] span {
        translate: calc(var(--track-width) - var(--knob) - 2 * var(--inset)) 0;
        background: var(--bg);
    }
</style>
