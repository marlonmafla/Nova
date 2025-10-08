import React from 'react';

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

const shimmer = 'animate-pulse bg-gray-200 dark:bg-purple-900/30';

const TableSkeleton: React.FC<TableSkeletonProps> = ({ rows = 8, columns = 6 }) => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 dark:border-purple-300/20">
      <table className="min-w-full">
        <thead className="bg-gray-50 dark:bg-purple-900/20">
          <tr>
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="p-4">
                <div className={`h-4 w-24 rounded ${shimmer}`} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-transparent">
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r} className="border-t border-gray-100 dark:border-purple-300/20">
              {Array.from({ length: columns }).map((_, c) => (
                <td key={c} className="p-4">
                  <div className={`h-3 w-full rounded ${shimmer}`} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableSkeleton;