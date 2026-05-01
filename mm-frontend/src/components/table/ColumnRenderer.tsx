import { NumericFormat } from "react-number-format";
import type { ColumnConfig } from "../../types/table.types";
import React from "react";

interface Props<T> {
  column: ColumnConfig<T>;
  row: T;
}

export default function ColumnRenderer<T>({ column, row }: Props<T>) {
  const value = row[column.field];

  switch (column.type) {
    case "currency":
      return (
        <NumericFormat
          value={value as number}
          displayType="text"
          thousandSeparator
          prefix="₹ "
        />
      );

    case "number":
      return (
        <NumericFormat
          value={value as number}
          displayType="text"
          thousandSeparator
        />
      );

    case "date":
      return new Date(value as string).toLocaleDateString();

    case "status":
      return value ? "Active" : "Inactive";

    case "action":
      return column.render?.(row);

    default:
      return value as React.ReactNode;
  }
}