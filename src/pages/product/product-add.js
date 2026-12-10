import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { Product } from "../../components/product/product-card";

const ProduuctAdd = () => (
  <>
    <Head>
      <title>Product add | Admin Panel</title>
    </Head>
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        py: 2,
      }}
    >
      <Container maxWidth="lg" style={{ maxWidth: "100%" }}>
        <Typography sx={{ mb: 3 }} variant="h5">
          Product
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <Product />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

ProduuctAdd.getLayout = (ProduuctAdd) => <DashboardLayout>{ProduuctAdd}</DashboardLayout>;

export default ProduuctAdd;
