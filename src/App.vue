<script setup lang="ts">
import components from "@/components";
import { RouterLink, RouterView } from "vue-router";
import { useColorScheme, type ColorScheme } from "@/composables/useColorScheme";

const { scheme } = useColorScheme();
const schemes: { value: ColorScheme; label: string }[] = [
    { value: "auto", label: "Auto" },
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
];
</script>

<template>
    <div id="app">
        <aside id="nav">
            <RouterLink to="/" class="theme-label">
                <img
                    class="image__oruga"
                    src="../../oruga-tailwind.png"
                    alt="Logo Oruga Theme Tailwind" />
                <b>Oruga Tailwind Theme</b>
            </RouterLink>

            <hr />

            <div
                class="scheme-switch"
                role="radiogroup"
                aria-label="Color scheme">
                <button
                    v-for="item in schemes"
                    :key="item.value"
                    type="button"
                    role="radio"
                    :aria-checked="scheme === item.value"
                    :class="{ active: scheme === item.value }"
                    @click="scheme = item.value">
                    {{ item.label }}
                </button>
            </div>

            <RouterLink
                v-for="component in components"
                :key="component"
                :to="{ name: component }">
                {{ component }}
            </RouterLink>
        </aside>

        <main class="main">
            <RouterView />
        </main>
    </div>
</template>

<style lang="scss">
@import "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&amp;display=swap";

* {
    font-family:
        "Inter", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol",
        "Noto Color Emoji";
}

#app {
    display: flex;
    width: 100%;

    main {
        flex-grow: 1;
        width: 100%;
        height: 100vh;
        padding: 2rem;
        padding-bottom: 6rem;
        padding-left: calc(var(--vp-sidebar-width) + 2rem);

        > section {
            padding: 1rem 0;

            h3 {
                font-size: 1.75rem;
            }

            .buttons > * {
                margin-right: 0.5rem;
                margin-bottom: 0.5rem;
            }
        }
    }

    #nav {
        position: fixed;
        left: 0;
        display: flex;
        flex-direction: column;
        height: 100vh;
        min-width: var(--vp-sidebar-width);
        padding: 20px;
        padding-top: 0px;
        overflow-y: scroll;
        background-color: var(--vp-sidebar-bg-color);

        .theme-label {
            font-size: 1.25rem;
            text-align: center;
            padding: 1rem 0;
        }

        hr {
            width: 100%;
            margin-top: 0;
        }

        .scheme-switch {
            display: flex;
            flex-shrink: 0;
            margin-bottom: 0.75rem;
            overflow: hidden;
            border: 1px solid var(--vp-c-divider);
            border-radius: 6px;

            button {
                flex: 1;
                padding: 4px 0;
                font-size: 0.8rem;
                font-weight: 500;
                cursor: pointer;
                color: var(--vp-c-text-2);
                background: transparent;
                border: 0;

                &:hover {
                    color: var(--vp-c-text-1);
                }

                &.active {
                    color: var(--vp-c-brand-1);
                    background-color: var(--vp-c-bg-soft);
                }
            }
        }

        a {
            font-weight: 500;
            color: var(--vp-c-text-1);
            text-decoration: none;
            padding: 5px;
            font-size: 1rem;

            &.router-link-exact-active {
                color: var(--vp-c-brand-1);
            }
        }
    }
}

.image__oruga {
    height: 64px;
    display: flex;
    margin: 0 auto;
}

@media (max-width: 576px) {
    #app {
        #nav {
            display: none;
        }
    }
}
</style>
