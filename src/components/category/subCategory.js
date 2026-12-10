import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardHeader,
  Divider,
  Chip,
  Grid,
  TextField,
  Typography,
  Tooltip,
} from "@mui/material";
import CustomTable from "../Table/Table";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Modal from "@mui/material/Modal";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import { makeStyles } from "@mui/styles";

import {
  editSubCategory,
  getSubCategory,
  getSubCategoryForEdit,
  mainCategoryDropdown,
  delateSubCategory,
  postSubCategory,
} from "../../service/category";
// import { id } from "date-fns/locale";

const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

export const SubCategory = (props) => {
  const token = localStorage.getItem("token");
  const classes = useStyles();

  const [values, setValues] = useState({
    name: "",
    slug: "",
    status: "",
    metaTitle: "",
    description: "",
    metaDescription: "",
    mainCategory: "",
    thumbnailImage: "",
    bannerImage: "",
    edit: false,
  });

  const [error, setError] = useState({
    name: false,
    slug: false,
    status: false,
    description: false,
    mainCategory: false,
    thumbnailImage: false,
    bannerImage: false,
  });
  const router = useRouter();
  const [openModel, setOpenModel] = useState(false);
  const [deleteRow, setDeleteRow] = useState({});
  const [mainCategory, setMainCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [submitButton, setSubmitButton] = useState(false);
  const [totalRow, setTotalRow] = useState(0);
  const [paginationData, setPaginationData] = useState({});
  const columns = [
    { field: "_id", headerName: "#", width: 60 },
    { field: "name", headerName: "Name", width: 240 },
    { field: "mainCategory", headerName: "Main category", width: 200 },
    { field: "slug", headerName: "Slug", width: 180 },
    { field: "status", headerName: "Status", width: 100 },
    { field: "metaDescription", headerName: "Meta Description", width: 200 },
    {
      field: "action",
      headerName: "Actions",
      sortable: false,
      renderCell: ({ row }) => (
        <>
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
        </>
      ),
    },
  ];

  useEffect(() => {
    mainCategoryDropdown(
      token,
      (r) => {
        setMainCategory(r);
      },
      (err) => {
        toast.error("No Main Category List Found!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
    getSubCategory(
      token,
      (r) => {
        // console.log(r);
        setSubCategory(r);
      },
      (err) => {
        toast.error("No Sub Main Menu Found!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, [submitButton, deleteRow, router.isReady]);

  const handleChange = (event) => {
    if (event.target.name === "thumbnailImage") {
      setValues({
        ...values,
        [event.target.name]: event.target.files[0],
      });
      setError({
        ...error,
        [event.target.name]: false,
      });
    } else if (event.target.name === "bannerImage") {
      setValues({
        ...values,
        [event.target.name]: event.target.files[0],
      });
      setError({
        ...error,
        [event.target.name]: false,
      });
    } else if (event.target.name === "category") {
      // console.log(event.target.label, "category2", event.target[event.target.selectedIndex].text);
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
      setError({
        ...error,
        [event.target.name]: false,
      });
    }
  };

  const onClickSubmit = (event) => {
    event.preventDefault();
    const { thumbnailImage, bannerImage } = values;

    const formData = new FormData();
    formData.append("thumbnail", thumbnailImage);
    formData.append("banner", bannerImage);
    formData.append("mainCategory", values.mainCategory);
    formData.append("name", values.name);
    formData.append("slug", values.slug);
    formData.append("status", values.status);
    formData.append("description", values.description);
    formData.append("metaTitle", values.metaTitle);
    formData.append("metaDescription", values.metaDescription);

    const emptyFields = Object.keys(error).filter((key) => values[key] === "");
    setSubmitButton(true);
    console.log("values check", emptyFields);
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
        postSubCategory(
          formData,
          token,
          (r) => {
            setSubmitButton(false);
            toast.success("Sub Category Added!!", {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
            setValues({
              name: "",
              slug: "",
              status: "",
              metaTitle: "",
              metaDescription: "",
              mainCategory: "",
              edit: false,
            });
          },
          (err) => {
            console.log(err.message);
            toast.error(err.message, {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
          }
        );
      } else {
        editSubCategory(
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
              metaDescription: "",
              mainCategory: "",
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
    getSubCategoryForEdit(
      row.id,
      token,
      (r) => {
        console.log(r);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setValues({
          edit: true,
          id: r._id,
          name: r.name,
          slug: r.slug,
          status: r.status,
          description: r.description,
          mainCategory: r.mainCategory,
          metaTitle: r.metaTitle,
          metaDescription: r.metaDescription,
          thumbnail: r.thumbnail,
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
    delateSubCategory(deleteRow.id, token, (r) => {
      modelClose();
      toast.success("Sub Category Deleted !! Successfully", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
      });
      setTimeout(() => {
        setDeleteRow({});
      }, 1000);
    });
  };

  const modelClose = () => {
    setOpenModel(false);
  };
  const modelOpen = (row) => {
    setOpenModel(true);
    setDeleteRow(row);
  };

  return (
    <>
      <form
        autoComplete="off"
        noValidate
        onSubmit={onClickSubmit}
        // {...props}
      >
        <Card>
          <CardHeader
            // subheader="The information can be edited"
            title={values.edit ? "Edit Sub Category" : "Add Sub Category"}
            style={{
              background: "#2e5cb8",
              color: "white",
              height: 10,
            }}
          />
          <Divider />
          <CardContent>
            <Grid Grid container spacing={3}>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  label="Category"
                  name="mainCategory"
                  onChange={handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
                  value={values.mainCategory}
                  variant="outlined"
                  InputLabelProps={{ classes: { outlined: classes.label } }}
                  defaultValue=""
                  error={error.mainCategory}
                >
                  <option value="" disabled>
                    Select a Main Category
                  </option>
                  {mainCategory.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </TextField>
              </Grid>
              <Grid item md={4} xs={12}>
                <TextField
                  fullWidth
                  // helperText="Sub Category Name"
                  label="Sub Category Name"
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
                  InputLabelProps={{ classes: { outlined: classes.label } }}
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
                  value={values.metaTitle}
                  variant="outlined"
                />
              </Grid>
              <Grid item md={7} xs={12}>
                <TextField
                  fullWidth
                  label="Meta Description"
                  name="metaDescription"
                  onChange={handleChange}
                  value={values.metaDescription}
                  variant="outlined"
                />
              </Grid>

              <Grid item md={12} xs={12}>
                <Divider>
                  <Chip label="Images" />
                </Divider>
              </Grid>
              <Grid item md={3} xs={12}>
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
                  required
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
              {values.edit && (
                <Grid item md={3} xs={12}>
                  <Card variant="outlined" sx={{ maxWidth: 200 }}>
                    <CardMedia
                      component="img"
                      height="auto"
                      image={values.thumbnail}
                      alt={`Image`}
                    />
                  </Card>
                </Grid>
              )}
              <Grid item md={3} xs={12}>
                <TextField
                  fullWidth
                  // label="Image"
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
              </Grid>
              {values.edit && (
                <Grid item md={3} xs={12}>
                  <Card variant="outlined" sx={{ maxWidth: 200 }}>
                    <CardMedia component="img" height="auto" image={values.banner} alt={`Image`} />
                  </Card>
                </Grid>
              )}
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
          title="Sub Category List"
          style={{
            background: "#2e5cb8",
            color: "white",
            height: 10,
          }}
        />
        <CardContent>
          <CustomTable
            rows={subCategory}
            columns={columns}
            totalRowCount={totalRow}
            onPaginationChange={(paginationModel) => {
              setPaginationData(paginationModel);
              // console.log("Page:", paginationModel.page);
              // console.log("Page Size:", paginationModel.pageSize);
            }}
            rowHeight={60}
          />
        </CardContent>
      </Card>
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
