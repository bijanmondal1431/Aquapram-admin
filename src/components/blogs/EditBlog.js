import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import webApi from "../../service/webApi/webApi";
import { makeStyles } from "@mui/styles";
import { editBlog, postBlog } from "../../service/blog";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

const states = [
  {
    value: 0,
    label: "No",
  },
  {
    value: 1,
    label: "Yes",
  },
];
const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

const startYear = 2020;
const endYear = new Date().getFullYear() + 5;
export const EditBlog = (props) => {
  const token = localStorage.getItem("token");
  const router = useRouter();
  const years = [];
  for (let year = startYear; year <= endYear; year++) {
    years.push({
      label: year,
      value: year,
    });
  }
  const months = [
    { value: "JAN", label: "January" },
    { value: "FAB", label: "February" },
    { value: "MAR", label: "March" },
    { value: "APR", label: "April" },
    { value: "MAY", label: "May" },
    { value: "JUN", label: "June" },
    { value: "JUL", label: "July" },
    { value: "AUG", label: "August" },
    { value: "SEP", label: "September" },
    { value: "OCT", label: "October" },
    { value: "NOV", label: "November" },
    { value: "DEC", label: "December" },
  ];
  const Richtext = useMemo(() => dynamic(() => import("react-quill"), { ssr: false }), []);
  const classes = useStyles();
  const [values, setValues] = useState({
    title: "",
    slug: "",
    category: "",
    priority: null,
    intro: "",
    description: "",
    exlink: "",
    published: "",
    publishedMonth: "",
    publishedYear: "",
    author: "",
    image: "",
    imageAlt: "",
    metaDescription: "",
    metaKeywords: "",
    metaTitle: "",
    canonicalLink: "",
  });
  console.log(values);
  const [imageUp, setImageUp] = useState(null);
  const [loader, setLoader] = useState(false);

  const getBlogEdit = async () => {
    try {
      const res = await webApi.get(`/get/blog/${localStorage.getItem("rowdata")}`);
      setValues({
        title: res.data.title,
        slug: res.data.slug,
        category: res.data.category,
        // priority: res.data.priority,
        intro: res.data.intro,
        exlink: res.data.exlink,
        published: res.data.published ? 1 : 0,
        publishedMonth: res.data.pub_month,
        publishedYear: res.data.pub_year,
        author: res.data.author,
        image: res.data.image,
        imageAlt: res.data.image_alt,
        metaDescription: res.data.meta_desc,
        metaKeywords: res.data.meta_keyword,
        metaTitle: res.data.meta_title,
        canonicalLink: res.data.canonicalLink,
      });
      setTimeout(() => {
        setValues((prevValues) => ({
          ...prevValues,
          description: res.data.description,
        }));
      }, 500);
    } catch (error) {
      console.log(error.response ? error.response.data : error.message);
    }
  };

  useEffect(() => {
    getBlogEdit();
  }, []);

  const handleChange = (event) => {
    if (event.target.name === "image") {
      // console.log(event.target.files[0].type)
      if (
        event.target.files[0].type === "image/jpeg" ||
        event.target.files[0].type === "image/jpg" ||
        event.target.files[0].type === "image/png" ||
        event.target.files[0].type === "image/webp"
      ) {
        setImageUp(event.target.files[0]);
      } else {
        toast.error("Please!! Select JPG or JPEG or PNG or WEBP File", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    } else if (event.target.name === "category") {
      setValues({
        ...values,
        [`${event.target.name}_id`]: Number(event.target.value),
        [event.target.name]: event.target[event.target.selectedIndex].text,
      });
    } else {
      setValues({
        ...values,
        [event.target.name]: event.target.value,
      });
    }
  };
  const handleReachTextChange = (event) => {
    setValues({
      ...values,
      description: event,
    });
  };
  const onClickSubmit = async (event) => {
    event.preventDefault();

    if (!values.title) {
      toast.error("title is required");
      return;
    }
    // if (!values.priority) {
    //   toast.error("priority is required");
    //   return;
    // }
    if (!values.slug) {
      toast.error("slug is required");
      return;
    }
    if (!values.intro) {
      toast.error("Introductory is required");
      return;
    }
    if (!values.description) {
      toast.error("description is required");
      return;
    }
    if (!values.published) {
      toast.error("published is required");
      return;
    }
    if (!values.publishedMonth) {
      toast.error("publishedMonth is required");
      return;
    }
    if (!values.publishedYear) {
      toast.error("publishedYear is required");
      return;
    }
    if (!values.imageAlt) {
      toast.error("imageAlt is required");
      return;
    }

    if (!values.image) {
      if (!imageUp) {
        toast.error("Image is required");
        return;
      }
      toast.error("Image is required");
      return;
    }
    setLoader(true);
    const formData = new FormData();
    formData.append("image", imageUp);

    await editBlog(formData, values, token, imageUp);
    router.push("/blogs/blogs-list");
    localStorage.removeItem("rowdata");
    toast.success("Blog Edited!!", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 2000,
    });
    setLoader(false);
    setValues({
      title: "",
      slug: "",
      category: "",
      priority: null,
      category_id: "",
      intro: "",
      description: "",
      exlink: "",
      published: "",
      publishedMonth: "",
      publishedYear: "",
      author: "",
      image: "",
      imageAlt: "",
      metaDescription: "",
      metaKeywords: "",
      metaTitle: "",
      canonicalLink: "",
    });
    (err) => {
      setLoader(false);
      toast.error(err, {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
      });
    };
  };

  return (
    <>
      {loader ? (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(10px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div className="text-center">
            <div
              className="spinner-border"
              role="status"
              style={{ width: "6rem", height: "6rem", color: "#fff" }}
            ></div>
          </div>
        </div>
      ) : (
        <form autoComplete="off" noValidate {...props} onSubmit={onClickSubmit}>
          <Card>
            <CardHeader
              title="Edit Blog"
              style={{
                background: "#2e5cb8",
                color: "white",
                height: 10,
              }}
            />

            <CardContent>
              <Grid container spacing={3}>
                <Grid item md={12} xs={12}>
                  <Typography variant="h6">Basic Info</Typography>
                  <Divider />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    label="Title"
                    name="title"
                    onChange={handleChange}
                    required
                    value={values.title}
                    variant="outlined"
                  />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    label="Slug"
                    name="slug"
                    onChange={handleChange}
                    required
                    value={values.slug}
                    variant="outlined"
                  />
                </Grid>
                {/* <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    label="Priority"
                    name="priority"
                    onChange={handleChange}
                    required
                    type="number"
                    value={values.priority}
                    variant="outlined"
                    helperText="Only Nubers allowed"
                  />
                </Grid> */}
                <Grid item md={12} xs={12}>
                  <Typography variant="h6">About</Typography>
                  <Divider />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    label="Introductory"
                    name="intro"
                    onChange={handleChange}
                    required
                    value={values.intro}
                    variant="outlined"
                    multiline={true}
                  />
                </Grid>
                <Grid item md={12} xs={12}>
                  <h4>Description *</h4>
                  {/* <Richtext value={values.description} onChange={handleReachTextChange} /> */}
                  <Richtext
                    value={values.description}
                    onChange={handleReachTextChange}
                    modules={{
                      toolbar: {
                        container: [
                          [{ header: "1" }, { header: "2" }, { font: [] }],
                          [{ size: [] }],
                          ["bold", "italic", "underline", "strike", "blockquote"],
                          [
                            { list: "ordered" },
                            { list: "bullet" },
                            { indent: "-1" },
                            { indent: "+1" },
                          ],
                          ["link", "image", "video"],
                          ["clean"],
                        ],
                      },
                      clipboard: {
                        matchVisual: false,
                      },
                    }}
                    formats={[
                      "header",
                      "font",
                      "size",
                      "bold",
                      "italic",
                      "underline",
                      "strike",
                      "blockquote",
                      "list",
                      "bullet",
                      "indent",
                      "link",
                      "image",
                      "video",
                    ]}
                  />
                </Grid>
                <Grid item md={12} xs={12}>
                  <Typography variant="h6">Publish info</Typography>
                  <Divider />
                </Grid>
                <Grid item md={4} xs={12}>
                  <TextField
                    fullWidth
                    label="Published"
                    name="published"
                    onChange={handleChange}
                    required
                    select
                    SelectProps={{ native: true }}
                    value={values.published}
                    variant="outlined"
                    InputLabelProps={{ classes: { outlined: classes.label } }}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {states.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </TextField>
                </Grid>
                <Grid item md={4} xs={12}>
                  <TextField
                    fullWidth
                    label="Published Month"
                    name="publishedMonth"
                    onChange={handleChange}
                    required
                    select
                    SelectProps={{ native: true }}
                    value={values.publishedMonth}
                    variant="outlined"
                    InputLabelProps={{ classes: { outlined: classes.label } }}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {months.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </TextField>
                </Grid>
                <Grid item md={4} xs={12}>
                  <TextField
                    fullWidth
                    label="Published Year"
                    name="publishedYear"
                    onChange={handleChange}
                    required
                    select
                    SelectProps={{ native: true }}
                    value={values.publishedYear}
                    variant="outlined"
                    InputLabelProps={{ classes: { outlined: classes.label } }}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {years.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </TextField>
                </Grid>
                <Grid item md={12} xs={12}>
                  <Typography variant="h6">Thumbnail Image *</Typography>
                  <Divider />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    name="image"
                    type="file"
                    onChange={handleChange}
                    required
                    helperText="File should not exceed 2MB"
                  />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    label="Image Alt"
                    name="imageAlt"
                    onChange={handleChange}
                    required
                    value={values.imageAlt}
                    variant="outlined"
                  />
                </Grid>

                <Grid item md={12} xs={12}>
                  <Typography variant="h6">SEO</Typography>
                  <Divider />
                </Grid>
                <Grid item md={6} xs={12}>
                  <TextField
                    fullWidth
                    label="Meta Title"
                    name="metaTitle"
                    onChange={handleChange}
                    // required
                    value={values.metaTitle}
                    variant="outlined"
                  />
                </Grid>
                <Grid item md={6} xs={12}>
                  <TextField
                    fullWidth
                    label="Meta Keywords"
                    name="metaKeywords"
                    onChange={handleChange}
                    // required
                    value={values.metaKeywords}
                    variant="outlined"
                  />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    label="Meta Description"
                    name="metaDescription"
                    onChange={handleChange}
                    type="text"
                    value={values.metaDescription}
                    variant="outlined"
                    multiline={true}
                  />
                </Grid>
              </Grid>
            </CardContent>
            <Divider />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-evenly",
                p: 2,
              }}
            >
              <Button color="primary" variant="contained" type="submit">
                Save details
              </Button>
            </Box>
          </Card>
        </form>
      )}
    </>
  );
};
