/**
 * Formats a view count string like "1,234,567 views" into "1.2M views" or "1M views".
 * @param {string} viewCountString
 * @returns {string}
 */
export const formatViewCount = (viewCountString) => {
    if (!viewCountString) return '0 views';

    // 1. Strip out "views" and extra whitespace -> "1,234,567"
    const cleaned = viewCountString.replace(/views/gi, '').trim();

    // 2. Split by comma -> ["1", "234", "567"]
    const parts = cleaned.split(',');
    const commaCount = parts.length - 1;

    const suffixes = ['', 'K', 'M', 'B', 'T'];
    const suffix = suffixes[commaCount] ?? '';

    // Number before the first comma
    const leadingDigits = parts[0];

    // Optional: include 1 decimal place if under 100 (e.g., "1.2M" instead of "1M")
    if (commaCount > 0 && leadingDigits.length < 3 && parts[1]?.[0] !== '0') {
        return `${leadingDigits}.${parts[1][0]}${suffix}`;
    }

    return `${leadingDigits}${suffix}`;
};
