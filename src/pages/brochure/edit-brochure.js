import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { EditBrocherr } from "../../components/Brocher/EditBrocher";

const EditBrocher = () => (
  <>
    <Head>
      <title>Edit Brochure | Admin Panel</title>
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
          Edit Brochure
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <EditBrocherr />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

EditBrocher.getLayout = (EditBrocher) => <DashboardLayout>{EditBrocher}</DashboardLayout>;

export default EditBrocher;
