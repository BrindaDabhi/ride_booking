import React from "react";
import { DataGrid } from "@mui/x-data-grid";

const UserTable = ({ users }) => {
  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "name", headerName: "Name", width: 200 },
    { field: "email", headerName: "Email", width: 250 },
    { field: "phone", headerName: "Phone", width: 200 },
  ];

  return <DataGrid rows={users} columns={columns} pageSize={5} autoHeight />;
};

export default UserTable;
