import { ref, watch } from "vue";

export type ColorScheme = "auto" | "light" | "dark";

export const STORAGE_KEY = "oruga-color-scheme";

const query = window.matchMedia("(prefers-color-scheme: dark)");

/**
 * Read the stored scheme.
 * @returns stored scheme or auto
 */
function read(): ColorScheme {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "auto";
}

/**
 * Apply the scheme to <html>: `dark` class (Tailwind variant + examples) and `color-scheme`.
 * @param value color scheme to apply
 */
function apply(value: ColorScheme): void {
    const dark = value === "dark" || (value === "auto" && query.matches);
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.classList.toggle("theme-light", !dark);
    root.style.colorScheme = dark ? "dark" : "light";
}

const scheme = ref<ColorScheme>(read());

watch(scheme, (value) => {
    if (value === "auto") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, value);
    apply(value);
});

// follow the system while in auto mode
query.addEventListener("change", () => apply(scheme.value));

apply(scheme.value);

/**
 * Shared color scheme state.
 * @returns reactive scheme ref
 */
export function useColorScheme(): { scheme: typeof scheme } {
    return { scheme };
}
