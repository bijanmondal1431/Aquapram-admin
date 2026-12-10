import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Divider,
  Chip,
  Grid,
  TextField,
  Typography,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CustomTable from "../Table/Table";

import Modal from "@mui/material/Modal";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import {
  editMainCategory,
  getMainCategory,
  getMainCategoryForEdit,
  postMainCategory,
  delateMainCategory,
} from "../../service/category";
import { makeStyles } from "@mui/styles";
const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

export const CategoryDetails = (props) => {
  const classes = useStyles();
  const router = useRouter();
  const token = localStorage.getItem("token");
  const [values, setValues] = useState({
    // id: "",
    name: "",
    slug: "",
    status: "",
    bannerImage: "",
    metaTitle: "",
    description: "",
    metaDescription: "",
    edit: false,
  });
  const [error, setError] = useState({
    name: false,
    slug: false,
    status: false,
    bannerImage: false,
    metaTitle: false,
    metaDescription: false,
  });
  const [openModel, setOpenModel] = useState(false);
  const [deleteRow, setDeleteRow] = useState({});
  const [mainCategory, setMainCategory] = useState([]);
  const [submitButton, setSubmitButton] = useState(false);
  const [count, setCount] = useState(0); // dummy for page refresh
  const columns = [
    { field: "_id", headerName: "#", width: 60 },
    { field: "name", headerName: "Name", width: 240 },
    { field: "slug", headerName: "Slug", width: 180 },
    { field: "status", headerName: "Status", width: 100 },
    { field: "metaTitle", headerName: "Meta Title", width: 160 },
    { field: "metaDescription", headerName: "Meta Description", width: 200 },
    {
      field: "action",
      headerName: "Actions",
      sortable: false,
      renderCell: ({ row }) => (
        <Grid container spacing={3}>
          <Grid item md={6} xs={6}>
            <Tooltip title="Edit">
              <EditIcon onClick={() => EditHandler(row)} />
            </Tooltip>
            <Tooltip title="Delete">
              <DeleteIcon
                style={{ color: "red", marginLeft: "10px" }}
                onClick={() => modelOpen(row)}
              />
            </Tooltip>
          </Grid>
        </Grid>
      ),
    },
  ];

  useEffect(() => {
    getMainCategory(
      token,
      (r) => {
        setMainCategory(r);
        // console.log("All Main category:", r);
      },
      (err) => {
        toast.error("No Main category Found!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, [submitButton, router.isReady]);

  const handleChange = (event) => {
    // setError([]);
    if (event.target.name === "bannerImage") {
      setValues({
        ...values,
        [event.target.name]: event.target.files[0],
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
  };

  const onClickSubmit = (event) => {
    event.preventDefault();
    const { bannerImage } = values;

    const formData = new FormData();
    formData.append("banner", bannerImage);
    formData.append("name", values.name);
    formData.append("slug", values.slug);
    formData.append("status", values.status);
    formData.append("description", values.description);
    formData.append("metaTitle", values.metaTitle);
    formData.append("metaDescription", values.metaDescription);

    const emptyFields = Object.keys(values).filter((key) => values[key] === "");
    setSubmitButton(true);
    if (emptyFields.length > 0) {
      setSubmitButton(false);
      emptyFields.map((name, i) => {
        setError((prev) => ({ ...prev, [name]: true }));
      });
      toast.error("Please!! Fill Up All The Details", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
      });
    } else {
      if (values.edit === false) {
        postMainCategory(
          formData,
          token,
          (r) => {
            // event.target.reset();
            toast.success("Main Category Added Successfully", {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
            setValues({
              name: "",
              slug: "",
              status: "",
              metaTitle: "",
              description: "",
              metaDescription: "",
              edit: false,
            });
            setSubmitButton(false);

            // setOpenModel(true);
          },
          (err) => {
            console.log(err);
            setSubmitButton(false);
            toast.error(err.message, {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
          }
        );
      } else {
        editMainCategory(
          values.id,
          formData,
          token,
          (r) => {
            setSubmitButton(false);
            toast.success("Edited!! Successfully", {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
            setValues({
              name: "",
              slug: "",
              status: "",
              metaTitle: "",
              description: "",
              metaDescription: "",
              edit: false,
            });
          },
          (err) => {
            setSubmitButton(false);
            toast.error(err, {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
          }
        );
      }
    }
  };

  const EditHandler = (row) => {
    getMainCategoryForEdit(
      row.id,
      token,
      (r) => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setValues({
          edit: true,
          id: r._id,
          name: r.name,
          slug: r.slug,
          status: r.status,
          description: r.description,
          metaTitle: r.metaTitle,
          metaDescription: r.metaDescription,
          banner: r.banner,
        });
      },
      (err) => {
        toast.error(err, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  };

  const handleDelete = () => {
    delateMainCategory(deleteRow.id, token, (r) => {
      modelClose();
      toast.success("Category Deleted !! Successfully", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
      });
      setTimeout(() => {
        setValues({
          name: "",
          slug: "",
          status: "",
          metaTitle: "",
          metaDescription: "",
          edit: false,
        });
        setDeleteRow({});
      }, 1000);
    });
  };

  const modelClose = () => {
    setOpenModel(false);
    setDeleteRow({});
  };
  const modelOpen = (row) => {
    setOpenModel(true);
    setDeleteRow(row);
    console.log(deleteRow);
  };

  return (
    <>
      <form autoComplete="off" noValidate onSubmit={onClickSubmit}>
        <Card>
          <CardHeader
            // subheader="The information can be edited"
            title={values.edit ? "Edit Main Category" : "Add Main Category"}
            style={{
              background: "#2e5cb8",
              color: "white",
              height: 10,
            }}
          />
          <Divider />
          <CardContent>
            <Grid container spacing={3}>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  onChange={handleChange}
                  required
                  value={values.name}
                  variant="outlined"
                  error={error.name}
                />
              </Grid>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  label="Slug"
                  name="slug"
                  onChange={handleChange}
                  required
                  value={values.slug}
                  variant="outlined"
                  error={error.slug}
                />
              </Grid>
              <Grid item md={4} xs={12}>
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
                  error={error.status}
                >
                  <option value="" disabled>
                    Select Status
                  </option>

                  <option value="true">Active</option>
                  <option value="false">In-active</option>
                </TextField>
              </Grid>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  onChange={handleChange}
                  required
                  value={values.description}
                  variant="outlined"
                  error={error.description}
                />
              </Grid>

              <Grid item md={12} xs={12}>
                <Divider>
                  <Chip label="SEO Fields" />
                </Divider>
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
                  // multiline={true}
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
                />
              </Grid>

              <Grid item md={12} xs={12}>
                <Divider>
                  <Chip label="Images" />
                </Divider>
              </Grid>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  // label="Thumbnail Image"
                  name="bannerImage"
                  type="file"
                  onChange={handleChange}
                  inputProps={{
                    multiple: false,
                    accept: ".jpg,.jpeg,.png,.webp",
                  }}
                  helperText="Banner image"
                  required
                  // select
                  // SelectProps={{ native: true }}
                  // value={values.sin}
                  // variant="outlined"
                />
                {error.bannerImage ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>{error.thumbnailImage}</span>
                ) : (
                  ""
                )}
              </Grid>
              {values.edit && (
                <Grid item md={4} xs={12}>
                  <Card variant="outlined" sx={{ maxWidth: 200 }}>
                    <CardMedia component="img" height="auto" image={values.banner} alt={`Image`} />
                  </Card>
                </Grid>
              )}
            </Grid>
          </CardContent>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Divider sx={{ borderColor: "gold", width: "90%", alignSelf: "center" }} />
          </div>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-evenly",
              p: 2,
            }}
          >
            <Button color="error" variant="contained">
              Cancel
            </Button>
            <Button color="primary" variant="contained" type="submit">
              {values.edit ? "Update Category" : "Save Category"}
            </Button>
          </Box>
        </Card>
      </form>

      <Card className="mt-3">
        <CardHeader
          // subheader="The information can be edited"
          title="Main Category List"
          style={{
            background: "#2e5cb8",
            color: "white",
            height: 10,
          }}
        />
        <CardContent>
          <CustomTable rows={mainCategory} columns={columns} rowHeight={60} />
        </CardContent>
      </Card>

      {/* model windows */}
      <Modal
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
            p: 3,
          }}
        >
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Do you really want to Delete this ?
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "end",
              gap: 3,
              p: 1,
              mt: 2,
            }}
          >
            <Button color="error" variant="contained" onClick={modelClose}>
              No
            </Button>
            <Button color="primary" variant="contained" onClick={handleDelete}>
              Yes
            </Button>
          </Box>
        </Card>
      </Modal>
    </>
  );
};
