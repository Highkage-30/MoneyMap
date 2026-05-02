import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
} from "@mui/material";
import { useMenu } from "../../core/providers/MenuProvider";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import React from "react";

const drawerWidth = 220;

function buildTree(menu: string[]) {
  const root: any = {};

  menu.forEach((path) => {
    const parts = path.split("/");
    let current = root;

    parts.forEach((part) => {
      if (!current[part]) current[part] = {};
      current = current[part];
    });
  });

  return root;
}

export default function Sidebar() {
  const { menu } = useMenu();
  const navigate = useNavigate();
  const [open, setOpen] = useState<any>({});

  const tree = buildTree(menu);

  const toggle = (key: string) => {
    setOpen((prev: any) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const renderTree = (node: any, parentPath = "") =>
    Object.keys(node).map((key) => {
      const fullPath = `${parentPath}/${key}`;
      const isLeaf = Object.keys(node[key]).length === 0;

      if (isLeaf) {
        return (
          <ListItemButton
            key={fullPath}
            onClick={() => navigate(`/${key.replaceAll("_", "-")}`)}
          >
            <ListItemText primary={formatLabel(key)} />
          </ListItemButton>
        );
      }

      return (
        <div key={fullPath}>
          <ListItemButton onClick={() => toggle(fullPath)}>
            <ListItemText primary={formatLabel(key)} />

            {/* 🔥 ARROW ICON */}
            <ExpandMoreIcon
              sx={{
                transform: open[fullPath]
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
                transition: "0.3s",
              }}
            />
          </ListItemButton>

          <Collapse in={open[fullPath]} timeout="auto" unmountOnExit>
            <List sx={{ pl: 2 }}>
              {renderTree(node[key], fullPath)}
            </List>
          </Collapse>
        </div>
      );
    });

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          top: "64px",
          height: "calc(100% - 64px)",
        },
      }}
    >
      <List>{renderTree(tree)}</List>
    </Drawer>
  );
}

const formatLabel = (text: string) =>
  text
    .replaceAll("_", " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());