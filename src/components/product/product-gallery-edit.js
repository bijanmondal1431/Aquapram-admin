import { useState, useEffect } from "react";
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
  Chip,
  Tooltip,
  Autocomplete,
  IconButton,
  Stack,
  Slider,
  CardMedia,
  CardActions,
} from "@mui/material";
import { Add, Delete, DeleteIcon } from "@mui/icons-material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
// import Autocomplete from "@mui/material/Autocomplete";

import Modal from "@mui/material/Modal";
import NextLink from "next/link";
import { ToastContainer, toast } from "react-toastify";
import { productGalleryEdit, getGalleryForEdit } from "../../service/product";
import Editor from "./CkEditor";
import { makeStyles } from "@mui/styles";
import { useRouter } from "next/router";
import { padding } from "@mui/system";
import Colorpicker from "../colorpicker";

const columns = [
  { field: "productModelName", headerName: "Model Name", width: 350 },
  { field: "features", headerName: "Features", width: 130 },
  { field: "unit", headerName: "unit", width: 90 },
  { field: "value", headerName: "Value", width: 90 },
];
const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

export const GalleryEdit = (props) => {
  const token = localStorage.getItem("token");
  const classes = useStyles();
  const router = useRouter();
  const productId = props.productId;

  const [values, setValues] = useState([]);
  const [error, setError] = useState({
    thumbnailImage: false,
  });

  const [galleryImage, setGalleryImage] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);

  useEffect(() => {
    console.log("galleryImage changed:", galleryImage);
    console.log("typeof:", typeof galleryImage);
    console.log("isArray:", Array.isArray(galleryImage));
    console.log("Removed Images:", removedImages);
  }, [galleryImage]);

  useEffect(() => {
    // fetch product Gallery
    getGalleryForEdit(
      productId,
      token,
      (r) => {
        // console.log("ss", r.galleryImages);
        setGalleryImage([...r.galleryImages]);
      },
      (err) => {
        toast.error("Failed to fetch Gallery images!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, []);

  const handleChange = (event) => {
    if (event.target.name === "galleryImages") {
      setValues({
        ...values,
        [event.target.name]: Object.values(event.target.files),
      });
    }
  };

  // Gallery image options
  const handleImageDelete = (id) => {
    setRemovedImages([...removedImages, galleryImage[id]]);
    // setGalleryImage(galleryImage.filter((image, index) => index !== id));
    setGalleryImage((galleryImage) => {
      const updated = [...galleryImage]; // create a shallow copy
      updated.splice(id, 1); // remove 1 item at index 1 (second item)
      return updated;
    });
  };

  const onClickSubmit = (event) => {
    event.preventDefault();
    console.log(removedImages);
    console.log(values.galleryImages);
    const formData = new FormData();
    if (removedImages) {
      removedImages.forEach((item, index) => {
        formData.append(`removeImages[${index}]`, item);
      });
    } else {
      formData.append(`removeImages`, []);
    }
    if (values.galleryImages) {
      values.galleryImages.forEach((item, index) => {
        formData.append(`galleryImages`, item);
      });
    } else {
      formData.append(`galleryImages`, "");
    }

    productGalleryEdit(
      productId,
      formData,
      token,
      (r) => {
        toast.success("Product Updated Successfully!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
        router.push(`/product/product-edit/${productId}`);
      },
      (err) => {
        toast.error(err, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  };

  return (
    <>
      <form autoComplete="off" noValidate onSubmit={onClickSubmit}>
        <Card
          style={
            {
              // borderRadius: "0px",
            }
          }
        >
          <CardHeader
            // subheader="The information can be edited"
            title="Edit Gallery image"
            style={{
              background: "#2e5cb8",
              color: "white",
              height: 10,
              // borderRadius: "0px",
            }}
          />
          <Divider />
          <CardContent>
            <Grid container spacing={3}>
              <Grid item md={12} xs={12} xl={12}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    p: 2,
                    border: "1px grey",
                    borderRadius: "6px",
                    gap: "20px",
                  }}
                >
                  {galleryImage.map((imageUrl, index) => (
                    <Card
                      key={index}
                      variant="outlined"
                      sx={{
                        maxWidth: 140,
                        minWidth: 140,
                        Width: 140,
                        height: 140,
                        aspectRatio: "1/1",
                        display: "grid",
                        placeItems: "center",
                        position: "relative",
                        overflow: "unset",
                        // "& img": {
                        //   overflow: "hidden",
                        // },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="auto"
                        image={imageUrl}
                        alt={`Image ${index + 1}`}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          overflow: "hidden",
                          borderRadius: "6px",
                        }}
                      />
                      {/* <CardActions> */}
                      <IconButton
                        onClick={() => handleImageDelete(index)}
                        aria-label="delete"
                        sx={{
                          position: "absolute",
                          top: "-10px",
                          right: "-10px",
                          padding: "6px",
                          backgroundColor: "#D14343",
                          "&:hover": {
                            backgroundColor: "#D14343", // same as default to disable change
                            boxShadow: "none", // remove shadow if any
                          },
                        }}
                      >
                        <Delete
                          sx={{
                            color: "#fff",
                            fontSize: "18px",
                          }}
                        />
                      </IconButton>
                      {/* </CardActions> */}
                    </Card>
                  ))}
                </Box>
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  // label="Thumbnail Image"
                  name="galleryImages"
                  type="file"
                  onChange={handleChange}
                  inputProps={{
                    multiple: true,
                    accept: ".jpg,.jpeg,.png,.webp",
                  }}
                  helperText="Add images"
                  className="mt-3"
                  // required
                  // select
                  // SelectProps={{ native: true }}
                  // value={values.sin}
                  // variant="outlined"
                />
                {error.thumbnailImage ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>*Gallery Image is required</span>
                ) : (
                  ""
                )}
              </Grid>
            </Grid>
          </CardContent>
          <Divider />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-evenly",
              p: 2,
              py: 4,
            }}
          >
            <Button
              color="error"
              variant="contained"
              onClick={() => router.push(`/product/product-edit/${productId}`)}
            >
              Back
            </Button>
            <Button color="primary" variant="contained" type="submit">
              Update Thumbnail
            </Button>
          </Box>
        </Card>
      </form>
    </>
  );
};
