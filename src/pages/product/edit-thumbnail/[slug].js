import Head from "next/head";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { DashboardLayout } from "../../../components/dashboard-layout";
import { ThumbnailEdit } from "../../../components/product/product-thumbnail-edit";

import { useRouter } from "next/router";

const EditBrocher = () => {
  const router = useRouter();
  const product_id = router.query.slug;

  return (
    <>
      <Head>
        <title>Edit Product Thumbnail | Admin Panel</title>
      </Head>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 2,
        }}
      >
        <Container maxWidth="lg" style={{ maxWidth: "100%" }}>
          <Grid container spacing={3}>
            <Grid item lg={12} md={6} xs={12}>
              <Typography sx={{ mb: 3 }} variant="h5">
                Product Thumbnail
              </Typography>
            </Grid>
          </Grid>
          <Grid container spacing={3}>
            <Grid item lg={12} md={12} xs={12}>
              <ThumbnailEdit productId={product_id} />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

EditBrocher.getLayout = (EditBrocher) => <DashboardLayout>{EditBrocher}</DashboardLayout>;

export default EditBrocher;
