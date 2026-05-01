import { Button as MUIButton, type ButtonProps } from "@mui/material";
import React from "react";

export default function Button(props: ButtonProps) {
  return <MUIButton {...props} />;
}