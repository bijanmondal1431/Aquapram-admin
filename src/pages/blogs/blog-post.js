import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { AddBlog } from "../../components/blogs/AddBlog";

const postBlogs = () => (
  <>
    <Head>
      <title>Blog Post | Admin Panel</title>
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
          Blog Post
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <AddBlog />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

postBlogs.getLayout = (postBlogs) => <DashboardLayout>{postBlogs}</DashboardLayout>;

export default postBlogs;
