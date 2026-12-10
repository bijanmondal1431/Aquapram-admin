import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { BrocherListt } from "../../components/Brocher/BrocherList";
import { ProductListt } from "../../components/product/product-list";

const ProductList = () => (
  <>
    <Head>
      <title>Product List | Admin Panel</title>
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
            <ProductListt />
            {/* <BrocherListt /> */}
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

ProductList.getLayout = (ProductList) => <DashboardLayout>{ProductList}</DashboardLayout>;

export default ProductList;
