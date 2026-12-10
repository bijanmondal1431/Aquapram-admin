import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { BrocherListt } from "../../components/Brocher/BrocherList";

const BrocherList = () => (
  <>
    <Head>
      <title>Brochure List | Admin Panel</title>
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
          Brochure List
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <BrocherListt />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

BrocherList.getLayout = (BrocherList) => <DashboardLayout>{BrocherList}</DashboardLayout>;

export default BrocherList;
