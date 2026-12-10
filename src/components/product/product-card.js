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
} from "@mui/material";
import { Add, Delete } from "@mui/icons-material";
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
import { subCategoryDropdown, mainCategoryDropdown } from "../../service/category";
import { ToastContainer, toast } from "react-toastify";
import Editor from "./CkEditor";
import { makeStyles } from "@mui/styles";
import { postProduct, uploadImages } from "../../service/product";
import { useRouter } from "next/router";
import { padding } from "@mui/system";
import Colorpicker from "../colorpicker";
import MultiColorPicker from "../multi-colorpicker";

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
export const Product = (props) => {
  const token = localStorage.getItem("token");
  const classes = useStyles();
  const router = useRouter();

  const [values, setValues] = useState([]);
  const [error, setError] = useState({});

  const [mainCategory, setMainCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [description, setDescription] = useState("");
  const [disclaimer, setDisclaimer] = useState("");
  const [colors, setColors] = useState(["#2CA074"]);
  const [rating, setRating] = useState(0);
  const [isBtnDisabled, setIsBtnDisabled] = useState(false);

  // useEffect(() => {
  //   console.log("values =>", values);
  // }, [values, disclaimer, description]);

  // Get Main Category
  useEffect(() => {
    mainCategoryDropdown(
      token,
      (r) => {
        // console.log(r);
        setMainCategory(r);
      },
      (err) => {
        toast.error("No main Category  Found!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, []);

  // Get Sub Category
  useEffect(() => {
    subCategoryDropdown(
      token,
      (r) => {
        setSubCategory(r.filter((item) => item.mainCategory === values.mainCategory));
        setValues({
          ...values,
          ["subCategory"]: "",
        });
      },
      (err) => {
        // toast.error("No Sub Category  Found!!", {
        //   position: toast.POSITION.TOP_CENTER,
        //   autoClose: 2000,
        // });
      }
    );
  }, [values.mainCategory]);

  const handleChange = (event) => {
    // console.log("event name=>", event.target.name);
    // console.log("event value=>", event.target.value);

    if (event.target.name === "thumbnailImage") {
      setValues({
        ...values,
        [event.target.name]: event.target.files[0],
      });
      setError({
        ...error,
        [event.target.name]: false,
      });
    } else if (event.target.name === "galleryImages") {
      setValues({
        ...values,
        [event.target.name]: Object.values(event.target.files),
      });
    } else if (event.target.name === "rating") {
      setRating(event.target.value);
    } else if (event.target.name === "name") {
      setValues({
        ...values,
        [event.target.name]: event.target.value,
        ["slug"]: event.target.value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .replace(/-+/g, "-"),
      });
      setError({
        ...error,
        [event.target.name]: false,
      });
    } else {
      setValues({
        ...values,
        [event.target.name]: event.target.value,
      });
      setError({
        ...error,
        [event.target.name]: false,
      });
    }
    // console.log("event values=>", values[event.target.name]);
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name || values.name.trim() === "") {
      errors.name = "Product name is required.";
    }

    if (!values.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(values.slug)) {
      errors.slug = "Slug is required and must be URL-friendly (lowercase, hyphen allowed).";
    }

    if (!values.price || isNaN(values.price)) {
      errors.price = "Price is required and must be a number.";
    }

    // if (!values.metaTitle) {
    //   errors.metaTitle = "Meta title is required.";
    // }

    // if (!values.metaDescription) {
    //   errors.metaDescription = "Meta description is required.";
    // }

    if (!values.mainCategory) {
      errors.mainCategory = "Main category is required.";
    }

    if (!values.thumbnailImage) {
      errors.thumbnailImage = "Thumbnail image is required.";
    }

    if (!values.galleryImages || values.galleryImages.length === 0) {
      errors.galleryImages = "At least one gallery image is required.";
    }

    if (!values.status) {
      errors.status = "Status is required.";
    }

    // Add other validations as needed...

    return errors;
  };

  const onClickSubmit = (event) => {
    event.preventDefault();
    const { thumbnailImage, colorOption, galleryImages } = values;

    // console.log("galleryImages", galleryImages);
    const formData = new FormData();
    colorOption?.forEach((item, index) => {
      formData.append(`colorOption[${index}]`, item);
    });
    formData.append("thumbnail", thumbnailImage);
    galleryImages?.forEach((item, index) => {
      formData.append(`galleryImages`, item);
    });
    formData.append("name", values.name);
    formData.append("slug", values.slug);
    formData.append("description", description);
    formData.append("price", values.price);
    formData.append("disclaimer", disclaimer);
    formData.append("meta_title", values.metaTitle);
    formData.append("meta_description", values.metaDescription);
    formData.append("mainCategory", values.mainCategory);
    formData.append("subCategory", values.subCategory);
    formData.append("bestSeller", values.bestSeller);
    formData.append("productListing", values.productListing);
    formData.append("status", values.status);
    formData.append("rating", rating);
    formData.append("relatedProducts", "");

    console.log("Values on submit =>", values);
    const validationErrors = validate(values);

    console.log("validation errors =>", validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      window.scrollTo(0, 0);
    } else {
      setIsBtnDisabled(true);
      setError({});
      postProduct(
        formData,
        token,
        (r) => {
          toast.success("Product Added!!", {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 2000,
          });
          router.replace("/product/product-list");
        },
        (err) => {
          toast.error(err.message, {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 2000,
          });
          setIsBtnDisabled(false);
        }
      );
    }
  };

  // Color picker function
  const handleColorChange = (index, newColor) => {
    const updated = [...colors];
    updated[index] = newColor;
    setColors(updated);
    setValues((prev) => {
      const newValues = { ...prev, colorOption: updated };
      return newValues;
    });
  };
  const handleAddColor = () => {
    if (colors.length < 4) setColors([...colors, "#575757"]);
    setValues({
      ...values,
      ["colorOption"]: colors,
    });
  };
  const handleRemoveColor = (index) => {
    const updated = colors.filter((_, i) => i !== index);
    setColors(updated);
    setValues({
      ...values,
      ["colorOption"]: colors,
    });
  };

  // const removeFeatures = (row, index) => {
  //   const resetTable = features.filter((a, i) => i !== index);
  //   setFeatures(resetTable);
  //   console.log("to be remmoved:", row);
  // };

  // const onClickAddSpecifiaction = () => {
  //   features.map((r, i) => {
  //     setSpecification((prev) => [
  //       ...prev,
  //       {
  //         id: i,
  //         productModelName: values.productModelName,
  //         features: r.field,
  //         unit: values[`unit_${r.field}`],
  //         value: values[`value_${r.field}`],
  //       },
  //     ]);
  //   });
  // };

  return (
    <>
      <form autoComplete="off" noValidate onSubmit={onClickSubmit}>
        <Card
          style={{
            borderRadius: "0px",
          }}
        >
          <CardHeader
            // subheader="The information can be edited"
            title="Add Product"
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
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  // helperText="Product Name"
                  label="Product Name"
                  name="name"
                  onChange={handleChange}
                  required
                  value={values.name}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
                {error.name ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.name}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Main Category"
                  name="mainCategory"
                  onChange={handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
                  value={values.mainCategory}
                  variant="outlined"
                  InputLabelProps={{ classes: { outlined: classes.label } }}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select Main Category
                  </option>
                  {mainCategory.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </TextField>
                {error.mainCategory ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.mainCategory}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Sub Category"
                  name="subCategory"
                  onChange={handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
                  value={values.subCategory}
                  variant="outlined"
                  InputLabelProps={{ classes: { outlined: classes.label } }}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select Sub Category
                  </option>
                  {subCategory.map((option) => (
                    <option key={option.id} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </TextField>
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Price"
                  name="price"
                  onChange={handleChange}
                  required
                  value={values.price}
                  variant="outlined"
                />
                {error.price ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.price}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Slug"
                  name="slug"
                  onChange={handleChange}
                  required
                  value={values.slug}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
                {error.slug ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.slug}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Status"
                  name="status"
                  onChange={handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
                  value={values.status}
                  variant="outlined"
                  InputLabelProps={{ classes: { outlined: classes.label } }}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select Status
                  </option>

                  <option value="true">Active</option>
                  <option value="false">In-active</option>
                </TextField>
                {error.status ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.status}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Best Seller Tag"
                  name="bestSeller"
                  onChange={handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
                  value={values.bestSeller}
                  variant="outlined"
                  InputLabelProps={{ classes: { outlined: classes.label } }}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="true">Active</option>
                  <option value="false">In-Active</option>
                </TextField>
                {error.bestSeller ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.bestSeller}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3}>
                <TextField
                  fullWidth
                  label="Product Listing"
                  name="productListing"
                  onChange={handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
                  value={values.productListing}
                  variant="outlined"
                  InputLabelProps={{ classes: { outlined: classes.label } }}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="true">Active</option>
                  <option value="false">In-Active</option>
                </TextField>
                {error.productListing && (
                  <span style={{ color: "red", fontSize: "10pt" }}>
                    *product listing is required
                  </span>
                )}
              </Grid>
              <Grid item md={4} xs={12} xl={3} className="px-4">
                <Box sx={{ width: "100%", padding: "0 12px" }}>
                  <Typography id="input-slider" gutterBottom>
                    Select Product Rating
                  </Typography>
                  <Slider
                    label="Prodduct Rating"
                    name="rating"
                    defaultValue={rating}
                    step={0.1}
                    max={5}
                    onChange={handleChange}
                    aria-label="Default"
                    valueLabelDisplay="auto"
                    value={rating}
                  />
                  {/* {error.rating ? (
                    <span style={{ color: "red", fontSize: "10pt" }}>*rating is required</span>
                  ) : (
                    ""
                  )} */}
                </Box>
              </Grid>
              <Grid item md={4} xs={12} xl={3} className="px-4">
                {/* <Colorpicker /> */}
                <Box>
                  <Typography variant="p" gutterBottom>
                    Select Product Colors
                  </Typography>
                  <Stack spacing={0} direction="row" mt={2} flexWrap={"wrap"} className="gap-4">
                    <Stack spacing={3} direction="row" pl={2}>
                      {colors.map((color, index) => (
                        <Box
                          key={index}
                          display="flex"
                          alignItems="center"
                          style={{ position: "relative" }}
                        >
                          <input
                            type="color"
                            name="color"
                            value={color}
                            onChange={(e) => handleColorChange(index, e.target.value)}
                            style={{
                              border: "-1px solid transparent",
                              borderRadius: "50%",
                              width: "36px",
                              height: "36px",
                              borderColor: "transparent",
                              background: "none",
                              cursor: "pointer",
                            }}
                          />
                          {colors.length > 1 && (
                            <IconButton
                              onClick={() => handleRemoveColor(index)}
                              style={{
                                padding: "0px",
                                position: "absolute",
                                right: "-9px",
                                top: "-9px",
                              }}
                            >
                              <Delete sx={{ fontSize: 18 }} />
                            </IconButton>
                          )}
                        </Box>
                      ))}
                      {/* <input
                        type="hidden"
                        name="colorOption"
                        value={colors.map((color, index) => color)}
                      /> */}
                    </Stack>
                    <Button variant="outlined" onClick={handleAddColor} startIcon={<Add />}>
                      Add Color
                    </Button>
                  </Stack>
                </Box>
              </Grid>

              <Grid item md={12} xs={12}>
                {/* <Tooltip title="After Adding All The features Just Change The Model Name And Click On Add Specifiaction"> */}
                <Divider>
                  <Chip label="Add Meta" />
                </Divider>
                {/* </Tooltip> */}
              </Grid>
              <Grid item md={5} xs={12}>
                <TextField
                  fullWidth
                  label="Meta Title"
                  name="metaTitle"
                  onChange={handleChange}
                  required
                  value={values.metaTitle}
                  variant="outlined"
                  multiline={false}
                />
              </Grid>
              <Grid item md={7} xs={12}>
                <TextField
                  fullWidth
                  label="Meta Description"
                  name="metaDescription"
                  onChange={handleChange}
                  required
                  value={values.metaDescription}
                  variant="outlined"
                  multiline={true}
                />
              </Grid>

              <Grid item md={12} xs={12}>
                {/* <Tooltip title="After Adding All The features Just Change The Model Name And Click On Add Specifiaction"> */}
                <Divider>
                  <Chip label="Add Product Description" />
                </Divider>
                {/* </Tooltip> */}
              </Grid>
              <Grid item md={12} xs={12}>
                <Editor
                  name="description"
                  onChange={(data) => {
                    setDescription(data);
                    handleChange;
                  }}
                  value={values.description}
                />
                {error.description ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.description}</span>
                ) : (
                  ""
                )}
              </Grid>

              <Grid item md={12} xs={12}>
                {/* <Tooltip title="After Adding All The features Just Change The Model Name And Click On Add Specifiaction"> */}
                <Divider>
                  <Chip label="Add Disclaimer" />
                </Divider>
                {/* </Tooltip> */}
              </Grid>
              <Grid item md={12} xs={12}>
                <Editor
                  name="disclaimer"
                  onChange={(data) => {
                    setDisclaimer(data);
                  }}
                  value={values.disclaimer}
                />
                {error.data ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.data}</span>
                ) : (
                  ""
                )}
              </Grid>

              <Grid item md={12} xs={12}>
                <Divider>
                  <Chip label="Images And Videos" />
                </Divider>
              </Grid>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  // label="Thumbnail Image"
                  name="thumbnailImage"
                  type="file"
                  onChange={handleChange}
                  inputProps={{
                    multiple: false,
                    accept: ".jpg,.jpeg,.png,.webp",
                  }}
                  helperText="Thumbnail image"
                  // required
                  // select
                  // SelectProps={{ native: true }}
                  // value={values.sin}
                  // variant="outlined"
                />
                {error.thumbnailImage ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.thumbnailImage}</span>
                ) : (
                  ""
                )}
              </Grid>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  // label="Image"
                  name="galleryImages"
                  type="file"
                  onChange={handleChange}
                  inputProps={{
                    multiple: true,
                    accept: ".jpg,.jpeg,.png,.webp",
                  }}
                  helperText="Gallery images"
                  // required
                  // select
                  // SelectProps={{ native: true }}
                  // value={values.sin}
                  // variant="outlined"
                />
              </Grid>
              {/* <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  label="Video Links"
                  name="videoLink"
                  onChange={handleChange}
                  // required
                  value={values.videoLink}
                  variant="outlined"
                />
              </Grid> */}
              {/* <Grid item md={12} xs={12}>
                <Divider>
                  <Chip label="FAQ" />
                </Divider>
              </Grid> */}
              {/* <Grid item md={12} xs={12}>
                <TextField
                  fullWidth
                  label="FAQ Title"
                  name="faqTitle"
                  onChange={handleChange}
                  required
                  value={values.faqTitle}
                  variant="outlined"
                />
              </Grid>
              <Grid item md={12} xs={12}>
                <TextField
                  fullWidth
                  label="FAQ Description"
                  name="faqDescription"
                  onChange={handleChange}
                  required
                  value={values.faqDescription}
                  variant="outlined"
                  multiline
                />
              </Grid> */}
              {/* <Grid item>
                <Button color="success" variant="contained" onClick={addFaq}>
                  Add FAQ
                </Button>
              </Grid> */}
              {/* {faq.length > 0 ? (
                <Grid item md={12} xs={12}>
                  <Grid item md={12} xs={12} sx={{ marginBottom: 1 }}>
                    <Divider>
                      <Chip label="FAQ List" />
                    </Divider>
                  </Grid>
                  <TableContainer>
                    <Table aria-label="simple table">
                      <TableHead>
                        <TableRow>
                          <TableCell align="left">#</TableCell>
                          <TableCell align="center">Title</TableCell>
                          <TableCell align="center">Description</TableCell>
                          <TableCell align="center">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {faq.map((row, i) => {
                          return (
                            <TableRow key={i}>
                              <TableCell align="left">{i + 1}</TableCell>
                              <TableCell align="center">{row.faqTitle}</TableCell>
                              <TableCell align="center">{row.faqDescription}</TableCell>
                              <TableCell align="center">
                                <Button
                                  key={i}
                                  color="error"
                                  variant="contained"
                                  onClick={(r) => handelRemoveFaq(r, i)}
                                >
                                  Remove
                                </Button>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              ) : (
                ""
              )} */}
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
            <Button
              color="error"
              variant="contained"
              onClick={() => {
                router.push("/product/product-list");
              }}
            >
              Cancel
            </Button>
            <Button color="primary" variant="contained" type="submit" disabled={isBtnDisabled}>
              Save Product
            </Button>
          </Box>
        </Card>
      </form>

      {/* <Modal
        open={openModel}
        onClose={modelClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Card
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Would You Like To Add New Product Model Details?
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-evenly",
              p: 2,
            }}
          >
            <NextLink href={"/"}>
              <Button color="error" variant="contained">
                No
              </Button>
            </NextLink>
            <NextLink href={"/sub-category-model"}>
              <Button color="primary" variant="contained">
                Yes
              </Button>
            </NextLink>
          </Box>
        </Card>
      </Modal> */}
    </>
  );
};
