import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Button } from "@mui/material";
import { approveDriver, blockDriver } from "../api/adminApi";

const DriverTable = ({ drivers, refresh }) => {
  const handleApprove = async (id) => {
    await approveDriver(id);
    refresh();
  };
  const handleBlock = async (id) => {
    await blockDriver(id);
    refresh();
  };

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "name", headerName: "Name", width: 200 },
    { field: "email", headerName: "Email", width: 250 },
    { field: "phone", headerName: "Phone", width: 200 },
    { field: "status", headerName: "Status", width: 120 },
    {
      field: "actions",
      headerName: "Actions",
      width: 250,
      renderCell: (params) => (
        <>
          <Button
            size="small"
            onClick={() => handleApprove(params.row.id)}
            disabled={params.row.status === "approved"}
          >
            Approve
          </Button>
          <Button
            size="small"
            color="error"
            onClick={() => handleBlock(params.row.id)}
            disabled={params.row.status === "blocked"}
          >
            Block
          </Button>
        </>
      ),
    },
  ];

  return <DataGrid rows={drivers} columns={columns} pageSize={5} autoHeight />;
};

export default DriverTable;
