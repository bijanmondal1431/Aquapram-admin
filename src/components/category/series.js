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
  Tooltip,
} from "@mui/material";
import CustomTable from "../Table/Table";
import EditIcon from "@mui/icons-material/Edit";
import Modal from "@mui/material/Modal";
import NextLink from "next/link";
import { ToastContainer, toast } from "react-toastify";
import { makeStyles } from "@mui/styles";

import {
  editSubCategory,
  getSubCategoryForEdit,
  postSubCategory,
  getSubCategory,
  mainCategoryDropdown,
  // getProductSeries,
} from "../../service/category";

const useStyles = makeStyles({
  label: {
    transform: "none",
    marginTop: -12,
    marginLeft: 10,
    background: "white",
  },
});

export const Series = (props) => {
  const token = localStorage.getItem("token");
  const classes = useStyles();

  const [values, setValues] = useState({
    name: "",
    slug: "",
    status: "",
    description: "",
    category: "",
    edit: false,
  });

  const [error, setError] = useState({
    name: false,
    slug: false,
    status: false,
    description: false,
    category: false,
  });

  const [openModel, setOpenModel] = useState(false);
  const [mainCategory, setMainCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [productSeries, setProductSeries] = useState([]);
  const [submitButton, setSubmitButton] = useState(false);

  const columns = [
    { field: "id", headerName: "#", width: 70 },
    // { field: "mainCategory", headerName: "Main Menu", width: 200 },
    { field: "name", headerName: "Name", width: 250 },
    { field: "slug", headerName: "Slug", width: 260 },
    { field: "status", headerName: "status", width: 120 },
    { field: "description", headerName: "Description", width: 160 },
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
            </Grid>
          </Grid>
        </>
      ),
    },
  ];
  const handleChange = (event) => {
    if (event.target.name === "category") {
      console.log(event.target.label, "category2", event.target[event.target.selectedIndex].text);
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
  // fetch daata
  // useEffect(() => {
  //   getProductSeries(
  //     (r) => {
  //       getProductSeries(r);
  //     },
  //     (err) => {
  //       toast.error("No Product Series Found!!", {
  //         position: toast.POSITION.TOP_CENTER,
  //         autoClose: 2000,
  //       });
  //     }
  //   );
  // }, [submitButton]);

  const onClickSubmit = (event) => {
    event.preventDefault();
    const emptyFields = Object.keys(values).filter((key) => values[key] === "");
    // setOpenModel(true);
    setSubmitButton(true);
    console.log(values, "values check");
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
          values,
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
              description: "",
              category: "",
              category_id: "",
              edit: false,
            });
          },
          (err) => {
            toast.error(err, {
              position: toast.POSITION.TOP_CENTER,
              autoClose: 2000,
            });
          }
        );
      } else {
        editSubCategory(
          values,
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
              description: "",
              category: "",
              category_id: "",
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

  const modelClose = () => {
    setOpenModel(false);
  };

  const EditHandler = (row) => {
    getSubCategoryForEdit(
      row.SubMain_id,
      (r) => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        setValues({
          edit: true,
          name: r.name,
          slug: r.slug,
          status: r.status,
          description: r.description,
          category_id: r.mainCategory_id,
          category: r.mainCategory,
          SubMain_id: r.SubMain_id,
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
            title="Add Prouct Series"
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
                  helperText="Series Name"
                  label="Series Name"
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

                  <option value="active">Active</option>
                  <option value="inactive">In-active</option>
                </TextField>
              </Grid>
              <Grid item md={12} xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  onChange={handleChange}
                  required
                  value={values.description}
                  variant="outlined"
                  multiline={true}
                  error={error.description}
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
            <Button color="error" variant="contained">
              Cancel
            </Button>
            <Button color="primary" variant="contained" type="submit">
              Save Series
            </Button>
          </Box>
        </Card>
      </form>
      <Card className="mt-3">
        <CardHeader
          // subheader="The information can be edited"
          title="Product Series List"
          style={{
            background: "#2e5cb8",
            color: "white",
            height: 10,
          }}
        />
        <CardContent>
          <CustomTable rows={subCategory} columns={columns} rowHeight={60} />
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
            p: 4,
          }}
        >
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Would You Like To Add A Sub Category Model?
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
      </Modal>
    </>
  );
};
