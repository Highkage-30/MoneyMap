import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import {
  FormControlLabel,
  Radio,
  RadioGroup,
  Box,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { NumericFormat } from "react-number-format";
import type { FieldConfig, FieldOption } from "@/types/form.types";
import FormLabel from "../form/FormLabel";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Autocomplete } from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import React, { useState } from "react";

interface Props {
  field: FieldConfig;
  value: any;
  onChange: (name: string, value: any) => void;

  options?: FieldOption[];
  loading?: boolean;
}

export default function FieldRenderer({
  field,
  value,
  onChange,
  options,
  loading,
}: Props) {
  const handleChange = (val: any) => {
    onChange(field.name, val);
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box sx={{ width: "100%", mb: 2 }}>
      <FormLabel label={field.label} readOnly={field.readOnly} />

      {/* TEXT / EMAIL */}
      {(field.type === "text" || field.type === "email") && (
        <TextField
          type={field.type}
          value={value || ""}
          onChange={(e) => handleChange(e.target.value)}
          fullWidth
          size="small"
          disabled={field.readOnly}
          InputProps={{ readOnly: field.readOnly }}
        />
      )}

      {/* PASSWORD */}
      {field.type === "password" && (
        <TextField
          type={showPassword ? "text" : "password"}
          value={value || ""}
          onChange={(e) => handleChange(e.target.value)}
          fullWidth
          size="small"
          variant="outlined"
          sx={{
            backgroundColor: field.readOnly ? "#f5f5f5" : "inherit",
          }}
          InputProps={{
            readOnly: field.readOnly,
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      )}

      {/* NUMBER */}
      {field.type === "number" && (
        <NumericFormat
          value={value || ""}
          customInput={TextField}
          onValueChange={(v) => handleChange(v.floatValue)}
          fullWidth
          size="small"
          disabled={field.readOnly}
        />
      )}

      {/* CURRENCY */}
      {field.type === "currency" && (
        <NumericFormat
          value={value || ""}
          thousandSeparator
          prefix="₹ "
          customInput={TextField}
          onValueChange={(v) => handleChange(v.floatValue)}
          fullWidth
          size="small"
          disabled={field.readOnly}
        />
      )}

      {/* DATE */}
      {field.type === "date" && (
        <DatePicker
          value={value || null}
          onChange={(val) => handleChange(val)}
          disabled={field.readOnly}
        />
      )}

      {/* AUTOCOMPLETE */}
      {field.type === "autocomplete" && (
        <Autocomplete
          options={options || []}
          loading={loading}
          getOptionLabel={(opt) => opt.label}
          value={
            options?.find((o) => o.value === value) || null
          }
          onChange={(_, newVal) =>
            handleChange(newVal?.value)
          }
          disabled={field.readOnly || loading}
          renderInput={(params) => (
            <TextField
              {...params}
              size="small"
              placeholder={loading ? "Loading..." : ""}
            />
          )}
        />
      )}

      {/* RADIO */}
      {field.type === "radio" && (
        <RadioGroup
          row
          value={value || ""}
          onChange={(e) => handleChange(e.target.value)}
        >
          {(options || []).map((opt) => (
            <FormControlLabel
              key={opt.value}
              value={opt.value}
              control={<Radio />}
              label={opt.label}
              disabled={field.readOnly || loading}
            />
          ))}
        </RadioGroup>
      )}

      {/* CHECKBOX MULTI */}
      {field.type === "checkbox" && (
        <Box sx={{ display: "flex", gap: "12px" }}>
          {(options || []).map((opt) => {
            const selectedValues: any[] = value || [];
            const checked = selectedValues.includes(opt.value);

            return (
              <FormControlLabel
                key={opt.value}
                control={
                  <Checkbox
                    checked={checked}
                    disabled={field.readOnly || loading}
                    onChange={(e) => {
                      let newValues = [...selectedValues];

                      if (e.target.checked) {
                        newValues.push(opt.value);
                      } else {
                        newValues = newValues.filter(
                          (v) => v !== opt.value
                        );
                      }

                      handleChange(newValues);
                    }}
                  />
                }
                label={opt.label}
              />
            );
          })}
        </Box>
      )}
    </Box>
  );
}