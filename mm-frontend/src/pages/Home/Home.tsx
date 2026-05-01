import React, { useEffect, useState } from "react";
import Form from "../../components/form/Form";
import Table from "../../components/table/Table";
import { useAlert } from "../../context/AlertContext";

import type { FieldConfig } from "../../types/form.types";
import type { ColumnConfig } from "../../types/table.types";

interface FormData {
  name: string;
  role: string;
  permissions: string[];
  gender: string;
  amount: number;
}

export default function Home() {
  const { showSuccess, showError, showConfirm } = useAlert();

  // 🔥 FORM STATE
  const [formData, setFormData] = useState<FormData>({
    name: "",
    role: "",
    permissions: [],
    gender: "",
    amount: 0,
  });

  // 🔥 OPTIONS (SIMULATING API)
  const [optionsMap, setOptionsMap] = useState<any>({});
  const [loadingMap, setLoadingMap] = useState<any>({});

  useEffect(() => {
    fetchRoles();
    fetchPermissions();
  }, []);

  const fetchRoles = async () => {
    setLoadingMap((prev: any) => ({ ...prev, role: true }));

    setTimeout(() => {
      setOptionsMap((prev: any) => ({
        ...prev,
        role: [
          { label: "Admin", value: "admin" },
          { label: "User", value: "user" },
        ],
      }));

      setLoadingMap((prev: any) => ({ ...prev, role: false }));
    }, 1000);
  };

  const fetchPermissions = async () => {
    setLoadingMap((prev: any) => ({ ...prev, permissions: true }));

    setTimeout(() => {
      setOptionsMap((prev: any) => ({
        ...prev,
        permissions: [
          { label: "Read", value: "read" },
          { label: "Write", value: "write" },
          { label: "Delete", value: "delete" },
        ],
      }));

      setLoadingMap((prev: any) => ({ ...prev, permissions: false }));
    }, 1000);
  };

  // 🔥 FORM CONFIG
  const fields: FieldConfig[] = [
    {
      type: "text",
      label: "Name",
      name: "name",
      width: 300,
    },
    {
      type: "autocomplete",
      label: "Role",
      name: "role",
      width: 300,
      allOptions: true,
    },
    {
      type: "checkbox",
      label: "Permissions",
      name: "permissions",
      width: 400,
    },
    {
      type: "radio",
      label: "Gender",
      name: "gender",
      width: 300,
      options: [
        { label: "Male", value: "male" },
        { label: "Female", value: "female" },
      ],
    },
    {
      type: "currency",
      label: "Amount",
      name: "amount",
      width: 200,
    },
  ];

  // 🔥 TABLE DATA
  const [tableData, setTableData] = useState<FormData[]>([]);

  const columns: ColumnConfig<FormData>[] = [
    {
      field: "name", header: "Name", size: 150,
      type: "text"
    },
    {
      field: "role", header: "Role", size: 120,
      type: "text"
    },
    {
      field: "gender", header: "Gender", size: 120,
      type: "text"
    },
    {
      field: "amount", header: "Amount", size: 120,
      type: "currency"
    },
  ];

  // 🔥 ACTIONS

  const handleSubmit = (data: FormData) => {
    setTableData((prev) => [...prev, data]);
    showSuccess("Data added successfully!");
  };

  const handleSearch = (data: FormData) => {
    showSuccess("Search triggered!");
    console.log("SEARCH:", data);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      role: "",
      permissions: [],
      gender: "",
      amount: 0,
    });
  };

  const handleDelete = (row: FormData) => {
    showConfirm("Delete this row?", () => {
      setTableData((prev) => prev.filter((r) => r !== row));
      showSuccess("Deleted successfully!");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔥 MoneyMap Playground</h2>

      {/* FORM */}
      <Form
        fields={fields}
        formData={formData}
        setFormData={setFormData}
        optionsMap={optionsMap}
        loadingMap={loadingMap}
        onSubmit={handleSubmit}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      {/* TABLE */}
      <div style={{ marginTop: "30px" }}>
        <Table
          columns={columns}
          data={tableData}
          onDelete={handleDelete}
          onUpload={() => showSuccess("Upload clicked")}
          onDownloadPage={() => showSuccess("Download page")}
          onDownloadAll={() => showSuccess("Download all")}
        />
      </div>
    </div>
  );
}