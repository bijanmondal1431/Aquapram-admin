import { useState, useEffect } from "react";
import { Box, Button, Card, CardHeader, Grid, Typography, Tooltip } from "@mui/material";

import Modal from "@mui/material/Modal";
import CustomTable from "../Table/Table";
import { deleteProducts, getProducts } from "../../service/product";
import { ToastContainer, toast } from "react-toastify";
import EditIcon from "@mui/icons-material/Edit";
import { useRouter } from "next/router";
import { DeleteOutline } from "@mui/icons-material";

export const ProductListt = () => {
  const token = localStorage.getItem("token");
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [totalRow, setTotalRow] = useState(0);
  const [openModel, setOpenModel] = useState(false);
  const [deleteRow, setDeleteRow] = useState({});
  const [paginationData, setPaginationData] = useState({});

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Product Name", width: 300 },
    { field: "mainCategory", headerName: "Main Category", width: 180 },
    { field: "subCategory", headerName: "Sub Category", width: 180 },
    // { field: "slug", headerName: "Slug", width: 130 },
    { field: "status", headerName: "Status", width: 130 },
    {
      field: "description",
      headerName: "Description",
      width: 190,
    },
    {
      field: "action",
      headerName: "Action",
      width: 80,
      renderCell: ({ row }) => (
        <>
          <Grid container spacing={3}>
            <Grid item md={6} xs={6}>
              <Tooltip title="Edit">
                <EditIcon onClick={() => EditHandler(row)} />
              </Tooltip>
            </Grid>
            <Grid item md={6} xs={6}>
              <Tooltip title="Delete">
                <DeleteOutline onClick={() => modelOpen(row)} />
              </Tooltip>
            </Grid>
          </Grid>
        </>
      ),
    },
  ];

  useEffect(() => {
    getProducts(
      token,
      paginationData,
      (r, totaldata) => {
        setProducts(r);
        setTotalRow(totaldata);
      },
      (err) => {
        toast.error(err, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, [deleteRow, paginationData]);

  const EditHandler = (row) => {
    router.push(`/product/product-edit/${row._id}`);
  };

  const DeleteHandler = () => {
    // console.log("chek row=>", row);
    deleteProducts(
      deleteRow._id,
      token,
      (r) => {
        modelClose();
        setDeleteRow({});
        toast.success("Product Deleted", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
        // router.replace("/product/product-list");
      },
      (err) => {
        console.log(err);
      }
    );
  };

  const modelClose = () => {
    setOpenModel(false);
    setDeleteRow({});
  };
  const modelOpen = (row) => {
    setOpenModel(true);
    setDeleteRow(row);
    // console.log(deleteRow);
  };

  return (
    <>
      <Card>
        <CardHeader
          // subheader="The information can be edited"
          title="Product List"
          style={{
            background: "#2e5cb8",
            color: "white",
            height: 10,
          }}
        />
        <CustomTable
          rows={products}
          columns={columns}
          totalRowCount={totalRow}
          onPaginationChange={(paginationModel) => {
            setPaginationData(paginationModel);
            // console.log("Page:", paginationModel.page);
            // console.log("Page Size:", paginationModel.pageSize);
          }}
        />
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
            <Button color="primary" variant="contained" onClick={DeleteHandler}>
              Yes
            </Button>
          </Box>
        </Card>
      </Modal>
    </>
  );
};
