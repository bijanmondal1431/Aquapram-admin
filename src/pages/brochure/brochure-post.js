import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { AddBrocher } from "../../components/Brocher/AddBrocher";

const BrocherVedios = () => (
  <>
    <Head>
      <title>Brochure Post | Admin Panel</title>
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
          Brochure Post
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <AddBrocher />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

BrocherVedios.getLayout = (BrocherVedios) => <DashboardLayout>{BrocherVedios}</DashboardLayout>;

export default BrocherVedios;
