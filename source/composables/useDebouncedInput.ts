import { ref, watch, onUnmounted, type Ref } from "vue";
import { SEARCH_DEBOUNCE_MS } from "@/constants/search";

export function useDebouncedInput(
  committed: Ref<string>,
  commit: (text: string) => void
) {
  const input = ref(committed.value);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastCommitted = input.value.trim();

  watch(input, (value) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const text = value.trim();
      if (text === committed.value) return;
      lastCommitted = text;
      commit(text);
    }, SEARCH_DEBOUNCE_MS);
  });

  watch(committed, (text) => {
    if (text !== lastCommitted) input.value = text;
  });

  function reset() {
    clearTimeout(timer);
    lastCommitted = "";
    input.value = "";
  }

  onUnmounted(() => clearTimeout(timer));

  return { input, reset };
}