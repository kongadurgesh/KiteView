import { fmtNumber } from "../../lib/format";
import {
  getQuantityOptions,
  getQuantityRanges,
} from "../../lib/quantityInvestment";

interface QuantityTableProps {
  buyPrice: number;
}

export function QuantityTable({ buyPrice }: QuantityTableProps) {
  const ranges = getQuantityRanges(buyPrice);

  return (
    <div>
      <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
        Quantity &amp; Investment
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ranges.map((range) => {
          const rows = getQuantityOptions(buyPrice, range);
          return (
            <div
              key={range.min}
              className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden"
            >
              <div className="bg-white dark:bg-gray-900 px-4 py-2 border-b border-gray-200 dark:border-gray-800">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  {fmtNumber(range.min)} &ndash; {fmtNumber(range.max)}
                </p>
              </div>
              {rows.length === 0 ? (
                <p className="px-4 py-3 text-sm text-gray-400 dark:text-gray-500 italic">
                  No quantity fits this range
                </p>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <th className="px-4 py-2 text-left text-gray-500 dark:text-gray-400 font-medium">
                        Qty
                      </th>
                      <th className="px-4 py-2 text-right text-gray-500 dark:text-gray-400 font-medium">
                        Required Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr
                        key={row.qty}
                        className="border-b border-gray-200 dark:border-gray-800 last:border-b-0"
                      >
                        <td className="px-4 py-2 font-mono font-semibold text-gray-800 dark:text-gray-200">
                          {row.qty}
                        </td>
                        <td className="px-4 py-2 text-right font-mono text-gray-700 dark:text-gray-300">
                          {fmtNumber(row.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
