import React from "react";
import { DataGrid } from "@mui/x-data-grid";

const RideTable = ({ rides }) => {
  const columns = [
    { field: "id", headerName: "Ride ID", width: 250 },
    { field: "userId", headerName: "User", width: 150 },
    { field: "driverId", headerName: "Driver", width: 150 },
    { field: "status", headerName: "Status", width: 120 },
    { field: "fare", headerName: "Fare", width: 120 },
  ];

  return <DataGrid rows={rides} columns={columns} pageSize={5} autoHeight />;
};

export default RideTable;
