import { createPinia, setActivePinia } from "pinia";
import { nextTick } from "vue";
import { beforeEach, describe, expect, it } from "vitest";

import { useFavoritosStore } from "../favoritos";

describe("useFavoritosStore", () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it("alternar marca y desmarca", () => {
    const favoritos = useFavoritosStore();
    favoritos.alternar(4);
    expect(favoritos.esFavorito(4)).toBe(true);
    expect(favoritos.total).toBe(1);

    favoritos.alternar(4);
    expect(favoritos.total).toBe(0);
  });

  it("recupera los favoritos guardados", async () => {
    useFavoritosStore().alternar(4);
    await nextTick();
    setActivePinia(createPinia());

    expect(useFavoritosStore().ids).toEqual([4]);
  });
});
