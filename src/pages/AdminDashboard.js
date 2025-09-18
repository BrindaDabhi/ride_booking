import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, getDrivers, getRides } from "../store/adminSlice";
import { Container, Typography, Grid, Paper } from "@mui/material";
import UserTable from "../components/UserTable";
import DriverTable from "../components/DriverTable";
import RideTable from "../components/RideTable";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { users, drivers, rides } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getUsers());
    dispatch(getDrivers());
    dispatch(getRides());
  }, [dispatch]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Users</Typography>
            <UserTable users={users} />
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Drivers</Typography>
            <DriverTable
              drivers={drivers}
              refresh={() => dispatch(getDrivers())}
            />
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Rides</Typography>
            <RideTable rides={rides} />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
