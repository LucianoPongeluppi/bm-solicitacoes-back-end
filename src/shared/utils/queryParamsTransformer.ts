interface TransformOptions {
  dateFields?: string[];
  excludeFields?: string[];
}

/**
 * Transforms Express query parameters to handle:
 * - Array parameters: param[0], param[1] → ['value1', 'value2']
 * - Array parameters with empty brackets: param[] → ['value1', 'value2'] (keeps original array)
 * - Range parameters: param[min], param[max] → { min: value1, max: value2 }
 * - Nested object parameters: obj.prop → { prop: value }
 * - Date string conversion
 * - Numeric string conversion
 * - Object parameters: { min: 1, max: 2 }
 *
 * @example
 * // Input: { 'workers[min]': '1', 'workers[max]': '30' }
 * // Output: { workers: { min: 1, max: 30 } }
 *
 * // Input: { 'param[0]': 'value1', 'param[1]': 'value2' }
 * // Output: { param: ['value1', 'value2'] }
 *
 * // Input: { 'cropTypeIds[]': ['id1', 'id2'] }
 * // Output: { cropTypeIds: ['id1', 'id2'] }
 */
export function transformQueryParams(
  queryParams: Record<string, unknown>,
  options: TransformOptions = {}
): Record<string, unknown> {
  const { dateFields = [], excludeFields = [] } = options;
  const transformed: Record<string, unknown> = {};

  Object.keys(queryParams).forEach(key => {
    const value = queryParams[key];

    if (value === undefined || excludeFields.includes(key)) {
      return;
    }

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      transformed[key] = value;

      return;
    }

    if (key.includes('[') && key.includes(']')) {
      const baseKey = key.substring(0, key.indexOf('['));
      const bracketContent = key.substring(key.indexOf('[') + 1, key.indexOf(']'));

      if (bracketContent === 'min' || bracketContent === 'max') {
        if (!transformed[baseKey]) {
          transformed[baseKey] = {};
        }

        const numericValue = Number(value);
        const finalValue = !isNaN(numericValue) && typeof value === 'string' && value.trim() !== ''
          ? numericValue
          : value;

        (transformed[baseKey] as Record<string, unknown>)[bracketContent] = finalValue;

        return;
      }

      if (bracketContent === '') {
        if (Array.isArray(value)) {
          transformed[baseKey] = value;
        } else {
          transformed[baseKey] = [value];
        }

        return;
      }

      if (!transformed[baseKey]) {
        transformed[baseKey] = [];
      }

      if (Array.isArray(transformed[baseKey])) {
        (transformed[baseKey] as unknown[]).push(value);
      }

      return;
    }

    if (key.includes('.')) {
      const [baseKey, nestedKey] = key.split('.');

      if (!transformed[baseKey]) {
        transformed[baseKey] = {};
      }

      const numericValue = Number(value);
      const finalValue = !isNaN(numericValue) && typeof value === 'string' && value.trim() !== ''
        ? numericValue
        : value;

      (transformed[baseKey] as Record<string, unknown>)[nestedKey] = finalValue;

      return;
    }

    if (dateFields.includes(key) && typeof value === 'string') {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        transformed[key] = date;

        return;
      }
    }

    transformed[key] = value;
  });

  return transformed;
}
