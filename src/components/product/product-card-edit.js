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
  IconButton,
  Stack,
  Slider,
  // Tooltip,
  // Autocomplete,
  // CardMedia,
  // CardActions,
} from "@mui/material";
import { Add, Delete } from "@mui/icons-material";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";

// import Modal from "@mui/material/Modal";
// import NextLink from "next/link";
import { toast } from "react-toastify";
import { subCategoryDropdown, mainCategoryDropdown } from "../../service/category";
import { getProductForEdit, productEdit } from "../../service/product";
import Editor from "./CkEditor";
import { makeStyles } from "@mui/styles";
import { useRouter } from "next/router";

// function toTitleCase(str) {
//   if (str) {
//     return str.replace(/\w\S*/g, function (txt) {
//       return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
//     });
//   } else {
//     return "";
//   }
// }

const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

export const ProductEdit = (props) => {
  const token = localStorage.getItem("token");
  const classes = useStyles();
  const router = useRouter();
  const productId = props.productId;

  const [values, setValues] = useState([]);
  const [error, setError] = useState({
    mainCategory: false,
    metaDescription: false,
    metaTitle: false,
    price: false,
    name: false,
    slug: false,
    status: false,
    bestSeller: false,
    productListing: false,
    thumbnailImage: false,
  });

  const [mainCategory, setMainCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [description, setDescription] = useState("");
  const [disclaimer, setDisclaimer] = useState("");
  const [colors, setColors] = useState(["#2CA074"]);
  const [rating, setRating] = useState(0);

  // useEffect(() => {
  //   console.log("values =>", values);
  // }, [values, disclaimer, description]);

  useEffect(() => {
    // Get Main Category
    mainCategoryDropdown(
      token,
      (r) => {
        setMainCategory(r);
      },
      (err) => {
        toast.error("No main Category  Found!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );

    // fetch product data
    getProductForEdit(
      productId,
      token,
      (r) => {
        // console.log("product data =>", r);
        setValues({
          ...r,
          metaTitle: r.meta_title,
          metaDescription: r.meta_description,
        });
        setColors(r.colorOption);
        setDescription(r.description);
        setDisclaimer(r.disclaimer);
        setRating(r.rating);
      },
      (err) => {
        toast.error("Failed to fetch Product data!!", {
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
    if (event == undefined) {
      setValues({
        ...values,
        ["colorOption"]: colors,
      });
    } else if (event.target.name === "thumbnailImage") {
      setValues({
        ...values,
        [event.target.name]: event.target.files[0],
      });
    } else if (event.target.name === "galleryImages") {
      setValues({
        ...values,
        [event.target.name]: Object.values(event.target.files),
      });
    } else if (event.target.name === "mainCategory") {
      setValues({
        ...values,
        [event.target.name]: event.target.value,
        ["subCategory"]: "",
      });
    } else if (event.target.name === "rating") {
      setRating(event.target.value);
    } else {
      setValues({
        ...values,
        [event.target.name]: event.target.value,
      });
    }
  };

  // Color picker function
  const handleColorChange = (index, newColor) => {
    const updated = [...colors];
    updated[index] = newColor;
    setColors(updated);
    handleChange();
  };
  const handleAddColor = () => {
    if (colors.length < 4) setColors([...colors, "#575757"]);
    handleChange();
  };
  const handleRemoveColor = (index) => {
    const updated = colors.filter((_, i) => i !== index);
    setColors(updated);
    handleChange();
  };

  const onClickSubmit = (event) => {
    event.preventDefault();
    const data = {
      name: values.name,
      slug: values.slug,
      description: description,
      price: values.price,
      colorOption: colors,
      bestSeller: values.bestSeller,
      disclaimer: disclaimer,
      meta_title: values.metaTitle,
      meta_description: values.metaDescription,
      mainCategory: values.mainCategory,
      subCategory: values.subCategory,
      relatedProducts: "",
      status: values.status,
      rating: rating,
      productListing: values.productListing,
    };
    const { mainCategory, metaDescription, metaTitle, price, name, slug, status } = values;

    // console.log("vv", values);
    if (!mainCategory || !metaDescription || !metaTitle || !price || !name || !slug || !status) {
      setError({
        mainCategory: !mainCategory,
        metaDescription: !metaDescription,
        metaTitle: !metaTitle,
        price: !price,
        name: !name,
        slug: !slug,
        status: !status,
      });
      window.scrollTo(0, 0);
    } else {
      productEdit(
        productId,
        data,
        token,
        (r) => {
          toast.success("Product Updated Successfully!!", {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 2000,
          });
          router.push("/product/product-list");
        },
        (err) => {
          toast.error(err, {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 2000,
          });
        }
      );
    }
  };

  return (
    <>
      <form autoComplete="off" noValidate onSubmit={onClickSubmit}>
        <Card>
          <CardHeader
            // subheader="The information can be edited"
            title="Edit Product"
            style={{
              background: "#2e5cb8",
              color: "white",
              height: 10,
              borderRadius: "0px",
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
                  <span style={{ color: "red", fontSize: "10pt" }}>*Product Name is required</span>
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
                  <span style={{ color: "red", fontSize: "10pt" }}>*Main Category is required</span>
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
                  InputLabelProps={{ shrink: true }}
                />
                {error.price ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>*Price is required</span>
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
                  <span style={{ color: "red", fontSize: "10pt" }}>*Slug is required</span>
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
                  <span style={{ color: "red", fontSize: "10pt" }}>*Status is required</span>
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
                {error.status ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>*tag is required</span>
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
                {error.productListing ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>
                    *product listing is required
                  </span>
                ) : (
                  ""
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
                    // defaultValue={rating}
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
                    Select Product Colors *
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
                      <input
                        type="hidden"
                        name="colorOption"
                        value={colors.map((color, index) => color)}
                      />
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
                  InputLabelProps={{ shrink: true }}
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
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item md={12} xs={12}>
                {/* <Tooltip title="After Adding All The features Just Change The Model Name And Click On Add Specifiaction"> */}
                <Divider>
                  <Chip label="Add Product Description *" />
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
                  value={values.description ? values.description : ""}
                />
                {error.description ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>*Description is required</span>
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
                  value={values.disclaimer ? values.disclaimer : ""}
                />
                {error.data ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>*Specifiaction is required</span>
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
              onClick={() => router.push("/product/product-list")}
            >
              Cancel
            </Button>
            <Button color="primary" variant="contained" type="submit">
              Update Product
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
