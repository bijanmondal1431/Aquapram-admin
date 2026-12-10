import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { Userlist } from "../../components/users/UserList";

const UserList = () => (
  <>
    <Head>
      <title>User List | Admin Panel</title>
    </Head>
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        py: 2,
      }}
    >
      <Container maxWidth="lg" style={{ maxWidth: "100%" }}>
        <Typography sx={{ mb: 3 }} variant="h4">
          User List
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <Userlist />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

UserList.getLayout = (UserList) => <DashboardLayout>{UserList}</DashboardLayout>;

export default UserList;
