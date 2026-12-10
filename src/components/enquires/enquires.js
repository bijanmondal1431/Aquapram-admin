import { useState, useEffect } from "react";
const XLSX = require("xlsx");
import { Box, Button, Card, CardHeader, Grid, Typography, Tooltip } from "@mui/material";

import CustomTable from "../Table/Table";
import { toast } from "react-toastify";
// import EditIcon from "@mui/icons-material/Edit";
// import LinkIcon from "@mui/icons-material/Link";
// import { redirect } from "next/dist/server/api-utils";
import Modal from "@mui/material/Modal";
import { useRouter } from "next/router";
import { DeleteOutline } from "@mui/icons-material";
import { getEnquiry, deleteEnquiry } from "../../service/enquiry";

export const EnquiryList = () => {
  const token = localStorage.getItem("token");
  const router = useRouter();
  const [openModel, setOpenModel] = useState(false);
  const [deleteRow, setDeleteRow] = useState({});
  const [enquiries, setEnquiries] = useState([]);

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Name", width: 180 },
    { field: "email", headerName: "Email", width: 260 },
    { field: "phone", headerName: "Phone", width: 160 },
    {
      field: "message",
      headerName: "Message",
      width: 400,
      renderCell: ({ row }) => (
        <div
          style={{
            // height: "100%",
            width: "100%",
            whiteSpace: "break-spaces",
            // maxHeight: "300px",
            overflowY: "auto",
          }}
        >
          {row.message}
        </div>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 160,
      renderCell: ({ row }) => (
        <>
          <Grid container spacing={3}>
            <Grid item md={6} xs={6}>
              <Tooltip title="Preview">
                <DeleteOutline onClick={() => modelOpen(row)} />
              </Tooltip>
            </Grid>
            {/* <Grid item md={6} xs={6}>
                <a href={`http://arizton-base.markobrando.com/blog/` + row.slug} target="_blank" rel="noreferrer">
                  <Tooltip title="Preview">
                    <LinkIcon />
                  </Tooltip>
                </a>
              </Grid> */}
          </Grid>
        </>
      ),
    },
  ];

  useEffect(() => {
    getEnquiry(
      token,
      (r) => {
        setEnquiries(r);
        // console.log("enquries are-", r);
      },
      (err) => {
        toast.error(err, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, [enquiries, deleteRow]);

  // const EditHandler = (row) => {
  //   console.log(row);
  //   router.push("/edit-product/" + row.product_id);
  // };

  const DeleteHandler = () => {
    // console.log("row=>", deleteRow);
    modelClose();

    deleteEnquiry(
      deleteRow._id,
      token,
      (r) => {
        toast.success("Enquery Deleted !! Successfully", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
        // router.push("/product-list");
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

  //xsl sheet
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet([["Name", "Phone", "Email", "Message", "Time"]]);

  // Format the data
  const formattedData = enquiries
    .filter((item) => !item.productName)
    .map((enquiry) => [enquiry.name, enquiry.phone, enquiry.email, enquiry.message, enquiry.time]);

  // Add the data to the worksheet
  XLSX.utils.sheet_add_aoa(worksheet, formattedData, { origin: "A2" });

  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");

  // Save the workbook
  const downloadenquiry = () => {
    XLSX.writeFile(workbook, "enquiries.xlsx");
    console.log("XLS file created successfully");
  };

  return (
    <>
      <Card
        maxWidth="lg"
        style={{
          paddingBottom: "16px",
          borderRadius: "0px",
        }}
      >
        <CardHeader
          // subheader="The information can be edited"
          title="Enquiries List"
          style={{
            background: "#2e5cb8",
            color: "white",
            height: 10,
          }}
        />
        <CustomTable rows={enquiries} columns={columns} />

        {/* <Button
        color="success"
        variant="contained"
        sx={{
          marginTop: 1,
          marginButtom: 1,
        }}
        onClick={downloadenquiry}
      >
        Download Enquiries
      </Button> */}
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
            Do you really want to Delete this Enquery ?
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
