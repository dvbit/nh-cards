// @req ARC-013
// Safe registration of custom elements: never throws when a tag is already taken.

/** Registers `ctor` as `tag`; returns false when the tag was already registered (the first definition wins). */
export function define(tag: string, ctor: CustomElementConstructor): boolean {
  if (customElements.get(tag)) return false;
  customElements.define(tag, ctor);
  return true;
}

/** Tag of a card: `nh-<name>`. */
export const cardTag = (name: string): string => `nh-${name}`;

/** Tag of a style's part when it is a custom element: `nh-<style>-<part>`. */
export const partTag = (style: string, part: string): string => `nh-${style}-${part}`;
