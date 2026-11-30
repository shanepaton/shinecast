<script lang="ts">
    import IconAlertTriangle from "@tabler/icons-svelte/icons/alert-triangle";
    import IconX from "@tabler/icons-svelte/icons/x";
    import IconButton from "./IconButton.svelte";
    import { notice } from "../lib/notice.svelte";

    // Takes the place of the buttons in the footer it is in while there is an error to show, at the same size, so nothing
    // on the page moves. It goes away after a while or when it is closed, and a new error brings it back.
    const SHOW_FOR = 8000;
    let visible = $state(false);

    $effect(() => {
        notice.count; // every new error restarts the timer, even one with the same message
        const hasError = notice.message !== "";
        visible = hasError;
        if (!hasError) return; // (reading `visible` here would make closing it re-run this and show it again)
        const timer = setTimeout(() => (visible = false), SHOW_FOR);
        return () => clearTimeout(timer);
    });
</script>

{#if visible}
    <div class="error" role="alert">
        <p class="line">
            <IconAlertTriangle size={24} />
            <span>{notice.message}</span>
        </p>
        <IconButton icon={IconX} label="Dismiss" onclick={() => (visible = false)} />
    </div>
{/if}

<style>
    /* The whole footer turns red. Inside, the message and the close button sit where the footer's own box and button
       were, at the same size, so nothing about the footer's size or layout changes. */
    .error {
        position: absolute;
        inset: 0;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        align-content: start;
        gap: var(--spacing);
        padding: var(--spacing) var(--spacing) calc(var(--spacing) + var(--press-depth));
        border-radius: inherit;
        background: var(--error);
        color: var(--bg);
        animation: fade-in var(--enter-time);
    }

    /* The close button is flat and part of the red: a slightly darker square with the same dark icon as the message. */
    .error :global(button) {
        background: color-mix(in srgb, var(--bg) 18%, transparent);
        box-shadow: none;
        color: var(--bg);
    }

    .error :global(button:hover) {
        background: color-mix(in srgb, var(--bg) 30%, transparent);
    }

    p {
        margin: 0;
        padding-inline: var(--spacing);
        font-weight: 700;
        line-height: 1.25;
    }

    p :global(svg) {
        flex: none;
    }

    span {
        display: -webkit-box;
        overflow: hidden;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2; /* the row is two lines tall at most */
        line-clamp: 2;
    }

    @keyframes fade-in {
        from {
            opacity: 0;
        }
    }
</style>
