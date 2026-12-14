// import React from "react";
// import { useTheme } from "../../../context/ThemeContext";

// interface PaginationProps {
//   currentPage: number;
//   totalItems: number;
//   pageSize: number;
//   onPageChange: (page: number) => void;
//   onPageSizeChange?: (size: number) => void;
//   pageSizeOptions?: number[];
//   currentCount: number;
// }

// function getPageNumbers(
//   currentPage: number,
//   totalPages: number,
// ): (number | "ellipsis")[] {
//   if (totalPages <= 7) {
//     return Array.from({ length: totalPages }, (_, idx) => idx + 1);
//   }

//   if (currentPage <= 4) {
//     return [1, 2, 3, 4, 5, "ellipsis", totalPages];
//   }

//   if (currentPage >= totalPages - 3) {
//     return [
//       1,
//       "ellipsis",
//       totalPages - 4,
//       totalPages - 3,
//       totalPages - 2,
//       totalPages - 1,
//       totalPages,
//     ];
//   }

//   return [
//     1,
//     "ellipsis",
//     currentPage - 1,
//     currentPage,
//     currentPage + 1,
//     "ellipsis",
//     totalPages,
//   ];
// }

// export const Pagination: React.FC<PaginationProps> = ({
//   currentPage,
//   totalItems,
//   pageSize,
//   onPageChange,
//   onPageSizeChange,
//   currentCount,
//   pageSizeOptions = [5, 10, 20, 50],
// }) => {
//   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);
//   console.log("total pages", totalPages);
//   const { isDark, tokens } = useTheme();
//   if (totalItems === 0) return null;

//   const startItem = (safePage - 1) * pageSize + 1;
//   const endItem = Math.min(safePage * pageSize, totalItems);
//   const pageNumbers = getPageNumbers(safePage, totalPages);

//   const activeBtnStyle: React.CSSProperties = {
//     backgroundColor: isDark ? "#5EEAD4" : "#115E59",
//     borderColor: isDark ? "#5EEAD4" : "#115E59",
//     color: isDark ? "#042F2E" : "#FFFFFF",
//   };

//   const idleBtnStyle: React.CSSProperties = {
//     backgroundColor: tokens.cardBg,
//     borderColor: tokens.border,
//   };

//   return (
//     <nav
//       aria-label="Pagination"
//       style={{
//         backgroundColor: tokens.cardBg,
//         borderColor: tokens.border,
//       }}
//       className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border px-4 py-3 text-sm"
//     >
//       {/* Count & optional page size */}
//       <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3">
//         <p
//           style={{ color: tokens.textSecondary }}
//           className="text-xs sm:text-sm"
//         >
//           Showing <span className="font-semibold">{startItem}</span>–
//           <span className="font-semibold">{endItem}</span> of{" "}
//           <span className="font-semibold">{totalItems}</span> links
//         </p>

//         {onPageSizeChange && (
//           <label className="inline-flex items-center gap-1.5 text-xs">
//             <span style={{ color: tokens.textSecondary }}>Per page:</span>

//             <select
//               value={pageSize}
//               onChange={(e) => {
//                 onPageSizeChange(Number(e.target.value));
//                 onPageChange(1);
//               }}
//               style={{
//                 backgroundColor: tokens.cardBg,
//                 borderColor: tokens.border,
//               }}
//               className="rounded-lg border px-2 py-1 font-medium focus:outline-none"
//             >
//               {(pageSizeOptions ?? [5, 10, 20, 50]).map((size) => (
//                 <option key={size} value={size}>
//                   {size}
//                 </option>
//               ))}
//             </select>
//           </label>
//         )}
//       </div>

//       {/* Page controls */}
//       <div className="flex items-center justify-between sm:justify-end gap-1.5">
//         <button
//           type="button"
//           onClick={() => onPageChange(safePage - 1)}
//           disabled={safePage <= 1}
//           style={idleBtnStyle}
//           className="rounded-lg border px-3 sm:px-2.5 py-1.5 text-xs font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
//         >
//           Previous
//         </button>

//         {/* Compact indicator on mobile */}
//         <span
//           style={{ color: tokens.textSecondary }}
//           className="sm:hidden text-xs font-medium px-2"
//         >
//           Page <span className="font-semibold">{safePage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </span>

//         {/* Full numbered buttons on desktop */}
//         <div className="hidden sm:flex items-center gap-1.5">
//           <div className="hidden sm:flex items-center gap-1.5">
//             {pageNumbers.map((item, idx) =>
//               item === "ellipsis" ? (
//                 <span key={`ellipsis-${idx}`}>...</span>
//               ) : (
//                 <button
//                   key={item}
//                   type="button"
//                   aria-current={item === safePage ? "page" : undefined}
//                   onClick={() => onPageChange(item)}
//                   style={item === safePage ? activeBtnStyle : idleBtnStyle}
//                   className="min-w-8 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
//                 >
//                   {item}
//                 </button>
//               ),
//             )}
//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={() => onPageChange(safePage + 1)}
//           disabled={safePage >= totalPages}
//           style={idleBtnStyle}
//           className="rounded-lg border px-3 sm:px-2.5 py-1.5 text-xs font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
//         >
//           Next
//         </button>
//       </div>
//     </nav>
//   );
// };


// import React from "react";
// import { useTheme } from "../../../context/ThemeContext";

// interface PaginationProps {
//   currentPage: number;
//   totalItems: number;
//   pageSize: number;
//   onPageChange: (page: number) => void;
//   onPageSizeChange?: (size: number) => void;
//   pageSizeOptions?: number[];
//   /** Label for the items being paginated, e.g. "links" */
//   itemLabel?: string;
// }

// type PageItem = number | "ellipsis-start" | "ellipsis-end";

// function getPageNumbers(currentPage: number, totalPages: number): PageItem[] {
//   if (totalPages <= 7) {
//     return Array.from({ length: totalPages }, (_, idx) => idx + 1);
//   }

//   if (currentPage <= 4) {
//     return [1, 2, 3, 4, 5, "ellipsis-end", totalPages];
//   }

//   if (currentPage >= totalPages - 3) {
//     return [
//       1,
//       "ellipsis-start",
//       totalPages - 4,
//       totalPages - 3,
//       totalPages - 2,
//       totalPages - 1,
//       totalPages,
//     ];
//   }

//   return [
//     1,
//     "ellipsis-start",
//     currentPage - 1,
//     currentPage,
//     currentPage + 1,
//     "ellipsis-end",
//     totalPages,
//   ];
// }

// export const Pagination: React.FC<PaginationProps> = ({
//   currentPage,
//   totalItems,
//   pageSize,
//   onPageChange,
//   onPageSizeChange,
//   pageSizeOptions = [5, 10, 20, 50],
//   itemLabel = "links",
// }) => {
//   // Hooks must run before any early return.
//   const { isDark, tokens } = useTheme();

//   if (totalItems === 0) return null;

//   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
//   const safePage = Math.min(Math.max(1, currentPage), totalPages);
//   const startItem = (safePage - 1) * pageSize + 1;
//   const endItem = Math.min(safePage * pageSize, totalItems);
//   const pageNumbers = getPageNumbers(safePage, totalPages);

//   const activeBtnStyle: React.CSSProperties = {
//     backgroundColor: isDark ? "#5EEAD4" : "#115E59",
//     borderColor: isDark ? "#5EEAD4" : "#115E59",
//     color: isDark ? "#042F2E" : "#FFFFFF",
//   };

//   const idleBtnStyle: React.CSSProperties = {
//     backgroundColor: tokens.cardBg,
//     borderColor: tokens.border,
//     color: tokens.primary ?? "inherit",
//   };

//   const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     onPageSizeChange?.(Number(e.target.value));
//     onPageChange(1);
//   };

//   return (
//     <nav
//       aria-label="Pagination"
//       style={{ backgroundColor: tokens.cardBg, borderColor: tokens.border }}
//       className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border px-4 py-3 text-sm"
//     >
//       {/* Count & optional page size */}
//       <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3">
//         <p
//           style={{ color: tokens.textSecondary }}
//           className="text-xs sm:text-sm"
//         >
//           Showing <span className="font-semibold">{startItem}</span>–
//           <span className="font-semibold">{endItem}</span> of{" "}
//           <span className="font-semibold">{totalItems}</span> {itemLabel}
//         </p>

//         {onPageSizeChange && (
//           <label className="inline-flex items-center gap-1.5 text-xs">
//             <span style={{ color: tokens.textSecondary }}>Per page:</span>
//             <select
//               value={pageSize}
//               onChange={handlePageSizeChange}
//               style={{
//                 backgroundColor: tokens.cardBg,
//                 borderColor: tokens.border,
//                 color: tokens.primary ?? "inherit",
//               }}
//               className="rounded-lg border px-2 py-1 font-medium focus:outline-none"
//             >
//               {pageSizeOptions.map((size) => (
//                 <option key={size} value={size}>
//                   {size}
//                 </option>
//               ))}
//             </select>
//           </label>
//         )}
//       </div>

//       {/* Page controls */}
//       <div className="flex items-center justify-between sm:justify-end gap-1.5">
//         <button
//           type="button"
//           onClick={() => onPageChange(safePage - 1)}
//           disabled={safePage <= 1}
//           style={idleBtnStyle}
//           className="rounded-lg border px-3 sm:px-2.5 py-1.5 text-xs font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
//         >
//           Previous
//         </button>

//         {/* Compact indicator on mobile */}
//         <span
//           style={{ color: tokens.textSecondary }}
//           className="sm:hidden text-xs font-medium px-2"
//         >
//           Page <span className="font-semibold">{safePage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </span>

//         {/* Full numbered buttons on desktop */}
//         <div className="hidden sm:flex items-center gap-1.5">
//           {pageNumbers.map((item) =>
//             typeof item === "string" ? (
//               <span
//                 key={item}
//                 aria-hidden="true"
//                 style={{ color: tokens.textSecondary }}
//                 className="px-1 text-xs"
//               >
//                 …
//               </span>
//             ) : (
//               <button
//                 key={item}
//                 type="button"
//                 aria-label={`Page ${item}`}
//                 aria-current={item === safePage ? "page" : undefined}
//                 onClick={() => onPageChange(item)}
//                 style={item === safePage ? activeBtnStyle : idleBtnStyle}
//                 className="min-w-8 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
//               >
//                 {item}
//               </button>
//             ),
//           )}
//         </div>

//         <button
//           type="button"
//           onClick={() => onPageChange(safePage + 1)}
//           disabled={safePage >= totalPages}
//           style={idleBtnStyle}
//           className="rounded-lg border px-3 sm:px-2.5 py-1.5 text-xs font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
//         >
//           Next
//         </button>
//       </div>
//     </nav>
//   );
// };

import React from "react";
import { useTheme } from "../../../context/ThemeContext";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  const { isDark, tokens } = useTheme();

  const items = Number(totalItems) || 0;
  const size = Number(pageSize) || 1;

  if (items === 0) return null;

  const totalPages = Math.max(1, Math.ceil(items / size));
  const safePage = Math.min(Math.max(1, Number(currentPage) || 1), totalPages);

  // Simple list: 1 2 3 4 5 6 ...
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const activeStyle: React.CSSProperties = {
    backgroundColor: isDark ? "#5EEAD4" : "#115E59",
    borderColor: isDark ? "#5EEAD4" : "#115E59",
    color: isDark ? "#042F2E" : "#FFFFFF",
  };

  const idleStyle: React.CSSProperties = {
    backgroundColor: tokens.cardBg,
    borderColor: tokens.border,
    color: tokens.primary ?? "inherit",
  };

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-1.5 py-3"
    >
      <button
        type="button"
        onClick={() => onPageChange(safePage - 1)}
        disabled={safePage <= 1}
        style={idleStyle}
        className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Previous
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-label={`Page ${p}`}
          aria-current={p === safePage ? "page" : undefined}
          onClick={() => onPageChange(p)}
          style={p === safePage ? activeStyle : idleStyle}
          className="min-w-8 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(safePage + 1)}
        disabled={safePage >= totalPages}
        style={idleStyle}
        className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </nav>
  );
};
