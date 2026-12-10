import { useState, useEffect } from "react";
import webApi from "../../service/webApi/webApi";
import { Card, CardHeader, Grid, Button, Box, Typography, Tooltip } from "@mui/material";

import Modal from "@mui/material/Modal";
import CustomTable from "../Table/Table";
import { toast } from "react-toastify";
//icone
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useRouter } from "next/router";
//fetch data
import { getUsers, deleteUser } from "../../service/users";

export const Userlist = () => {
  const router = useRouter();
  const token = localStorage.getItem("token");
  const [User, setUser] = useState([]);
  const [openModel, setOpenModel] = useState(false);
  const [deleteRow, setDeleteRow] = useState({});

  const columns = [
    { field: "userName", headerName: "User Name", width: 170 },
    { field: "email", headerName: "E-mail", width: 250 },
    { field: "role", headerName: "Role", width: 150 },
    {
      field: "action",
      headerName: "Action",
      width: 160,
      renderCell: ({ row }) => (
        <>
          <Grid container spacing={3}>
            <Grid item md={6} xs={6}>
              {/* <Tooltip style={{ color: "#618ce1cc" }} title="Edit">
                <EditIcon onClick={() => EditHandler(row)} />
              </Tooltip> */}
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
    getUsers(
      (r) => {
        setUser(r);
      },
      (err) => {
        toast.error(err, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, [deleteRow]);

  const handleDelete = () => {
    deleteUser(deleteRow._id, token, (r) => {
      modelClose();
      toast.success("Category Deleted !! Successfully", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
      });
      setDeleteRow({});
    });
  };

  const modelClose = () => {
    setOpenModel(false);
    setDeleteRow({});
  };
  const modelOpen = (row) => {
    setOpenModel(true);
    setDeleteRow(row);
  };
  return (
    <>
      <Card>
        <CardHeader
          // subheader="The information can be edited"
          title="All Users"
          style={{
            background: "#2e5cb8",
            color: "white",
            height: 10,
          }}
        />
        <CustomTable rows={User} columns={columns} />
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
