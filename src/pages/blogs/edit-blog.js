import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { DashboardLayout } from "../../components/dashboard-layout";
import { EditBlog } from "../../components/blogs/EditBlog";

const EditBlogs = () => (
  <>
    <Head>
      <title>Edit Blogs | Admin Panel</title>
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
          Edit Blogs
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <EditBlog />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

EditBlogs.getLayout = (EditBlogs) => <DashboardLayout>{EditBlogs}</DashboardLayout>;

export default EditBlogs;
