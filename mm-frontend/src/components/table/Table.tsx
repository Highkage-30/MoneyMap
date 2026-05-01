import {
  MaterialReactTable,
  type MRT_ColumnDef,
  type MRT_RowData,
  type MRT_TableOptions,
} from "material-react-table";
import type { ColumnConfig } from "@/types/table.types";
import ColumnRenderer from "./ColumnRenderer";
import React from "react";

import {
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DownloadIcon from "@mui/icons-material/Download";
import DescriptionIcon from "@mui/icons-material/Description";

interface Props<T extends MRT_RowData> {
  columns: ColumnConfig<T>[];
  data: T[];

  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;

  onUpload?: () => void;
  onDownloadPage?: () => void;
  onDownloadAll?: () => void;

  // 🔥 EXTENSIBILITY

  // Add extra toolbar UI (from BankTable etc.)
  renderExtraToolbarActions?: () => React.ReactNode;

  // Pass MRT overrides
  tableProps?: Partial<MRT_TableOptions<T>>;
}

export default function Table<T extends Record<string, any>>({
  columns,
  data,
  onEdit,
  onDelete,
  onUpload,
  onDownloadPage,
  onDownloadAll,
  renderExtraToolbarActions,
  tableProps,
}: Props<T>) {

  // 🔥 Convert ColumnConfig → MRT
  const mrtColumns: MRT_ColumnDef<T>[] = columns.map((col) => ({
    accessorKey: col.field as string,
    header: col.header,

    enableSorting: col.enableSorting ?? true,
    enableColumnFilter: col.enableFiltering ?? true,

    // 🔥 Column sizing
    size: col.size ?? 150,
    minSize: col.minSize ?? 50,
    maxSize: col.maxSize ?? 400,

    Cell: ({ row }) => (
      <ColumnRenderer column={col} row={row.original} />
    ),
  }));

  return (
    <MaterialReactTable
      columns={mrtColumns}
      data={data}

      // 🔥 Core Features
      enableColumnFilters
      enableSorting
      enablePagination
      enableGlobalFilter

      // 🔥 Row Actions
      enableRowActions={!!onEdit || !!onDelete}
      renderRowActions={({ row }) => (
        <Box sx={{ display: "flex", gap: "8px" }}>
          {onEdit && (
            <Tooltip title="Edit">
              <IconButton
                color="primary"
                onClick={() => onEdit(row.original)}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
          )}

          {onDelete && (
            <Tooltip title="Delete">
              <IconButton
                color="error"
                onClick={() => onDelete(row.original)}
              >
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      )}

      // 🔥 TOP TOOLBAR (EXTENSIBLE)
      renderTopToolbarCustomActions={() => (
        <Box sx={{ display: "flex", gap: "8px", p: "8px" }}>
          
          {/* Default Actions */}

          {onUpload && (
            <Tooltip title="Upload Excel / CSV">
              <IconButton color="primary" onClick={onUpload}>
                <UploadFileIcon />
              </IconButton>
            </Tooltip>
          )}

          {onDownloadPage && (
            <Tooltip title="Download Current Page (Excel)">
              <IconButton color="secondary" onClick={onDownloadPage}>
                <DownloadIcon />
              </IconButton>
            </Tooltip>
          )}

          {onDownloadAll && (
            <Tooltip title="Download All Data (Excel)">
              <IconButton color="success" onClick={onDownloadAll}>
                <DescriptionIcon />
              </IconButton>
            </Tooltip>
          )}

          {/* 🔥 EXTRA ACTIONS FROM FEATURE TABLE */}
          {renderExtraToolbarActions && renderExtraToolbarActions()}

        </Box>
      )}

      // 🔥 Styling
      muiTableHeadCellProps={{
        sx: {
          backgroundColor: "#1976d2",
          color: "#fff",
          fontWeight: "bold",
          border: "1px solid #e0e0e0",
        },
      }}

      muiTableBodyCellProps={{
        sx: {
          border: "1px solid #e0e0e0",
        },
      }}

      muiTableContainerProps={{
        sx: {
          border: "1px solid #e0e0e0",
          borderRadius: "8px",
        },
      }}

      muiTableHeadRowProps={{
        sx: {
          borderBottom: "2px solid #1976d2",
        },
      }}

      muiTableBodyRowProps={{
        sx: {
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        },
      }}

      // 🔥 Initial State
      initialState={{
        pagination: { pageSize: 5, pageIndex: 0 },
        showGlobalFilter: true,
      }}

      // 🔥 EXTENSION POINT (VERY IMPORTANT)
      {...tableProps}
    />
  );
}