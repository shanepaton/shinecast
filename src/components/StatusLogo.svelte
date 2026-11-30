<script lang="ts">
    import type { ConnectionState } from "../types/ConnectionData";

    let { name, logo, state }: { name: string; logo: string; state: ConnectionState } = $props();

    // Grey until something happens, then the same amber, green and red the rest of the app uses.
    const colors: Record<ConnectionState, string> = {
        disconnected: "var(--border)", connecting: "#e8c33f", connected: "#3fb950", error: "#e5484d",
    };
</script>

<span class="logo" role="img" title="{name}: {state}" aria-label="{name}: {state}" style:--icon="url({logo})" style:--tint={colors[state]}></span>

<style>
    /* The logo is a mask over a flat colour, so the state can tint it. The width comes from the service row. */
    .logo {
        display: block;
        height: 1.5rem;
        background: var(--tint);
        -webkit-mask: var(--icon) center / contain no-repeat;
        mask: var(--icon) center / contain no-repeat;
        transition: background-color 150ms ease-out;
    }
</style>
