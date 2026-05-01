import FieldRenderer from "../fieldrenderer/FieldRenderer";
import type { FieldConfig, FieldOption } from "@/types/form.types";
import { Box, Button, Tooltip } from "@mui/material";
import type { BoxProps } from "@mui/material";
import React from "react";

interface Props<T> {
  fields: FieldConfig[];
  formData: T;
  setFormData: React.Dispatch<React.SetStateAction<T>>;

  onSearch?: (data: T) => void;
  onSubmit?: (data: T) => void;
  onReset?: () => void;
  onProcess?: (data: T) => void;

  renderActions?: () => React.ReactNode;
  renderFieldOverride?: (
    field: FieldConfig,
    value: any,
    onChange: (name: string, value: any) => void
  ) => React.ReactNode;

  formProps?: React.FormHTMLAttributes<HTMLFormElement>;
  containerProps?: BoxProps;

  optionsMap?: Record<string, FieldOption[]>;
  loadingMap?: Record<string, boolean>;
}

export default function Form<T>({
  fields,
  formData,
  setFormData,
  onSearch,
  onSubmit,
  onReset,
  onProcess,
  renderActions,
  renderFieldOverride,
  formProps,
  containerProps,
  optionsMap,
  loadingMap,
}: Props<T>) {
  const handleChange = (name: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔥 ALL OPTION LOGIC
  const getFinalOptions = (field: FieldConfig) => {
    const baseOptions =
      optionsMap?.[field.name] || field.options || [];

    if (!field.allOptions) return baseOptions;

    const hasAll = baseOptions.some((opt) => opt.value === "");

    return hasAll
      ? baseOptions
      : [{ label: "ALL", value: "" }, ...baseOptions];
  };

  return (
    <form
      {...formProps}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(formData);
      }}
    >
      <Box
        {...containerProps}
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          ...(containerProps?.sx || {}),
        }}
      >
        {fields.map((field) => (
          <Box
            key={field.name}
            sx={{
              flex: `0 0 ${field.width || 300}px`,
            }}
          >
            {renderFieldOverride ? (
              renderFieldOverride(
                field,
                (formData as any)[field.name],
                handleChange
              )
            ) : (
              <FieldRenderer
                field={field}
                value={(formData as any)[field.name]}
                onChange={handleChange}
                options={getFinalOptions(field)}
                loading={loadingMap?.[field.name]}
              />
            )}
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: 2, display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {renderActions ? (
          renderActions()
        ) : (
          <>
            {onSearch && (
              <Tooltip title="Search">
                <Button variant="outlined" onClick={() => onSearch(formData)}>
                  Search
                </Button>
              </Tooltip>
            )}

            {onSubmit && (
              <Tooltip title="Submit">
                <Button type="submit" variant="contained">
                  Submit
                </Button>
              </Tooltip>
            )}

            {onReset && (
              <Tooltip title="Reset">
                <Button variant="outlined" onClick={onReset}>
                  Reset
                </Button>
              </Tooltip>
            )}

            {onProcess && (
              <Tooltip title="Process">
                <Button
                  variant="contained"
                  color="warning"
                  onClick={() => onProcess(formData)}
                >
                  Process
                </Button>
              </Tooltip>
            )}
          </>
        )}
      </Box>
    </form>
  );
}