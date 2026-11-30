<script lang="ts">
    // A square button holding just an icon, which takes the text colour. Pass a component from @tabler/icons-svelte.
    import type { Icon as TablerIcon } from "@tabler/icons-svelte";

    type Props = { icon: TablerIcon; label: string; onclick: () => void; disabled?: boolean };
    let { icon: Icon, label, onclick, disabled = false }: Props = $props();
</script>

<button type="button" class="center" aria-label={label} title={label} {onclick} {disabled}>
    <Icon size={24} />
</button>
