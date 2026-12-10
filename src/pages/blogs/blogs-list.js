import Head from "next/head";
import { Box, Container, Grid, Typography } from "@mui/material";
import { Bloglist } from "../../components/blogs/BlogList";
import { DashboardLayout } from "../../components/dashboard-layout";

const Blogs = () => (
  <>
    <Head>
      <title>Blog List | Admin Panel</title>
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
          Blog List
        </Typography>
        <Grid container spacing={3}>
          <Grid item lg={12} md={12} xs={12}>
            <Bloglist />
          </Grid>
        </Grid>
      </Container>
    </Box>
  </>
);

Blogs.getLayout = (Blogs) => <DashboardLayout>{Blogs}</DashboardLayout>;

export default Blogs;
