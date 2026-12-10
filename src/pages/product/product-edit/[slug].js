import Head from "next/head";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { DashboardLayout } from "../../../components/dashboard-layout";
import { ProductEdit } from "../../../components/product/product-card-edit";
import { ThumbnailEdit } from "../../../components/product/product-thumbnail-edit";
import { useState, useEffect } from "react";

import { useRouter } from "next/router";

const EditBrocher = () => {
  const router = useRouter();
  const product_id = router.query.slug;

  return (
    <>
      <Head>
        <title>Edit Product | Admin Panel</title>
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
            <Grid item lg={5} md={6} xs={12}>
              <Typography sx={{ mb: 3 }} variant="h5">
                Product
              </Typography>
            </Grid>
            <Grid
              item
              lg={7}
              md={6}
              xs={12}
              className=" d-flex justify-content-end align-items-center gap-3 pe-3"
            >
              <Button
                color="primary"
                variant="outlined"
                type="button"
                onClick={() => router.push(`/product/edit-thumbnail/${product_id}`)}
              >
                Edit Thumbnail
              </Button>
              <Button
                color="primary"
                variant="outlined"
                type="button"
                onClick={() => router.push(`/product/edit-gallery/${product_id}`)}
              >
                Edit Gallery
              </Button>
            </Grid>
          </Grid>
          <Grid container spacing={3}>
            <Grid item lg={12} md={12} xs={12}>
              <ProductEdit productId={product_id} />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

EditBrocher.getLayout = (EditBrocher) => <DashboardLayout>{EditBrocher}</DashboardLayout>;

export default EditBrocher;
