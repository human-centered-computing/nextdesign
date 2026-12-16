/** A locale-independent key for matching visible labels and technical identifiers.
 * Fold dotted and dotless Turkish I together without changing the displayed text.
 */
export function searchKey(value: string): string {
  return value.trim().normalize('NFC').replace(/[İı]/g, 'i').toLowerCase();
}
