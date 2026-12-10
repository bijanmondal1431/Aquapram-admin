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
import { ToastContainer, toast } from "react-toastify";
import { makeStyles } from "@mui/styles";
import { EditBrochure, postBrochure } from "../../service/brocher.js";
import { useRouter } from "next/router.js";

const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

export const EditBrocherr = (props) => {
  const token = localStorage.getItem("token");
  const classes = useStyles();
  const [values, setValues] = useState({
    title: "",
    url: "",
    priority: null,
    image: "",
    image2: "",
  });
  const [imageUp, setImageUp] = useState(null);
  const [brocher, setBrocher] = useState(null);
  const [loader, setLoader] = useState(false);

  const getbrocherEdit = async () => {
    try {
      const res = await webApi.get(`/get/brocher/${localStorage.getItem("brocherid")}`);
      console.log(res);
      setValues({
        title: res.data.title,
        url: res.data.url,
        // priority: res.data.priority,
        image: res.data.image,
        image2: res.data.image2,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getbrocherEdit();
  }, []);

  // console.log(values)

  const handleChange = (event) => {
    if (event.target.name === "image") {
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
    }
    if (event.target.name === "image2") {
      if (event.target.files[0].type === "application/pdf") {
        setBrocher(event.target.files[0]);
      } else {
        toast.error("Please!! Select a PDF File", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    } else {
      setValues({
        ...values,
        [event.target.name]: event.target.value,
      });
    }
  };

  const router = useRouter();
  const onClickSubmit = async (event) => {
    event.preventDefault();
    if (!values.title) {
      toast.error("Title is required");
      return;
    }
    // if (!values.priority) {
    //   toast.error("priority is required");
    //   return;
    // }
    if (!values.image2) {
      if (!brocher) {
        toast.error("Brochure is required");
        return;
      }
      toast.error("Brochure is required");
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
    const formDataImg = new FormData();
    const formDataPdf = new FormData();
    formDataImg.append("image", imageUp);
    formDataPdf.append("image2", brocher);
    await EditBrochure(formDataImg, formDataPdf, values, token, imageUp, brocher);
    router.push("/brochure/brochure-list");
    localStorage.removeItem("brocherid");
    toast.success("Brocher Edited!!", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 2000,
    });
    setLoader(false);
    setValues({
      title: "",
      url: "",
      priority: null,
      image: "",
      image2: "",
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
              title="Edit Brochure"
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
                    label="Brochure url"
                    name="url"
                    onChange={handleChange}
                    // required
                    value={values.url}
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
                  <Typography variant="h6">Brochure *</Typography>
                  <Divider />
                </Grid>
                <Grid item md={12} xs={12}>
                  <TextField
                    fullWidth
                    name="image2"
                    type="file"
                    onChange={handleChange}
                    helperText="File should not exceed 40MB"
                  />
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
                    helperText="File should not exceed 2MB"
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
              {/* <Button color="error" variant="contained">
            Reset
          </Button> */}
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
