/**
 * Reduce a free-text date to its year, keeping any qualifier or range.
 *
 *   '1730-11-16'       -> '1730'
 *   '1693-07'          -> '1693'
 *   'March 4, 1823'    -> '1823'
 *   '4 March 1823'     -> '1823'
 *   'c. 1640'          -> 'c. 1640'        (unchanged)
 *   'c. 1782–1788'     -> 'c. 1782–1788'   (unchanged)
 *   'Unknown'          -> 'Unknown'        (unchanged)
 */
const MONTH =
  '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|' +
  'Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';

const ISO_DATE  = /(\d{4})-\d{1,2}(?:-\d{1,2})?/g;                                  // 1730-11-16, 1693-07
const WORD_DATE = new RegExp(`(?:\\d{1,2}(?:st|nd|rd|th)?\\s+)?${MONTH}\\.?\\s*(?:\\d{1,2}(?:st|nd|rd|th)?,?\\s*)?(\\d{4})`, 'gi'); // March 4, 1823 / 4 Mar 1823 / Mar 1823

export function yearOnly(value?: string | null): string {
  if (!value) return '';
  return value.replace(ISO_DATE, '$1').replace(WORD_DATE, '$1').trim();
}
