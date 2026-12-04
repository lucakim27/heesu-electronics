import { ref, computed, watch, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SEARCH_DEBOUNCE_MS } from "@/constants/search";
import { buildProductsQuery, queryParamToString } from "@/utils/normalization";
import type { ProductsQuery } from "@/types/product";

export function useProductsQuery() {
  const route = useRoute();
  const router = useRouter();

  const selectedCategory = computed(() =>
    queryParamToString(route.query.category),
  );
  const activeQuery = computed(() => queryParamToString(route.query.q).trim());
  const currentPage = computed(() => {
    const page = Number.parseInt(queryParamToString(route.query.page), 10);
    return Number.isInteger(page) && page > 0 ? page : 1;
  });

  const searchInput = ref(queryParamToString(route.query.q));

  let debounceTimer: ReturnType<typeof setTimeout> | undefined;
  let lastPushedQuery = searchInput.value.trim();

  function updateQuery(next: ProductsQuery, replace = false) {
    const query = buildProductsQuery(next);
    return replace ? router.replace({ query }) : router.push({ query });
  }

  function setCategory(slug: string) {
    clearTimeout(debounceTimer);
    lastPushedQuery = "";
    searchInput.value = "";
    updateQuery({ category: slug });
  }

  function setPage(page: number, replace = false) {
    updateQuery(
      { category: selectedCategory.value, searchText: activeQuery.value, page },
      replace,
    );
  }

  watch(searchInput, (value) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const searchText = value.trim();
      if (searchText === activeQuery.value) return;
      lastPushedQuery = searchText;
      updateQuery({ searchText }, true);
    }, SEARCH_DEBOUNCE_MS);
  });

  watch(activeQuery, (searchText) => {
    if (searchText !== lastPushedQuery)
      searchInput.value = queryParamToString(route.query.q);
  });

  onUnmounted(() => clearTimeout(debounceTimer));

  return {
    searchInput,
    selectedCategory,
    activeQuery,
    currentPage,
    setCategory,
    setPage,
  };
}
