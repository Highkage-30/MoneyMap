import { Route } from "react-router-dom";
import { useMenu } from "../core/providers/MenuProvider";
import { lazy } from "react";
import React from "react";

// 🔥 VITE DYNAMIC IMPORT MAP
const pages = import.meta.glob("/src/pages/**/index.tsx");
export default function DynamicRoutes() {
  const { menu } = useMenu();

  return (
    <>
      {menu.map((item) => {
        const last = item.split("/").pop()!;
        const path = last.replaceAll("_", "-");

        const componentName = toPascalCase(last);

        // 🔥 BUILD PATH
        const modulePath = `/src/pages/${componentName}/index.tsx`;

        const importer = pages[modulePath];

        if (!importer) {
          console.error("Page not found:", modulePath);
          return null;
        }

        const Component = lazy(importer as any);

        return (
          <Route
            key={path}
            path={`/${path}`}
            element={<Component />}
          />
        );
      })}
    </>
  );
}

const toPascalCase = (str: string) =>
  str
    .split("_")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("");