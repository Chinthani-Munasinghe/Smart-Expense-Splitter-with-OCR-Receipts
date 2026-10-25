/**
 * Centralized Currency Utilities for SmartSplit
 * Standard currency: LKR (Sri Lankan Rupee)
 */

/**
 * Format an amount into standard LKR display
 * @param {number|string} amount - Numerical or string amount
 * @param {object} options
 * @param {boolean} [options.showDecimals=true] - Whether to show .00 decimals
 * @param {boolean} [options.showPrefix=true] - Whether to include 'LKR ' prefix
 * @param {boolean} [options.showSign=false] - Whether to explicitly include + for positive values
 * @returns {string} Formatted string, e.g. "LKR 1,450.00", "+LKR 7,500.00", "-LKR 2,850.00"
 */
export function formatLKR(amount, options = {}) {
  const { showDecimals = true, showPrefix = true, showSign = false } = options;

  if (amount === null || amount === undefined || amount === '' || isNaN(Number(amount))) {
    return showPrefix ? (showDecimals ? 'LKR 0.00' : 'LKR 0') : (showDecimals ? '0.00' : '0');
  }

  const num = Number(amount);
  const isNegative = num < 0;
  const abs = Math.abs(num);

  const formattedNum = abs.toLocaleString('en-US', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });

  const prefix = showPrefix ? 'LKR ' : '';

  if (isNegative) {
    return `-${prefix}${formattedNum}`;
  }
  if (showSign && num > 0) {
    return `+${prefix}${formattedNum}`;
  }
  return `${prefix}${formattedNum}`;
}

export const formatCurrency = formatLKR;

export default formatLKR;
