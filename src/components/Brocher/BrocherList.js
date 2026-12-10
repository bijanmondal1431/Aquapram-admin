import { useState, useEffect } from "react";
import { Card, CardHeader, Grid, Tooltip } from "@mui/material";

import CustomTable from "../Table/Table";
import { ToastContainer, toast } from "react-toastify";
//icone
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import webApi from "../../service/webApi/webApi";
import { useRouter } from "next/router";
import { getBroucher } from "../../service/brocher";

export const BrocherListt = () => {
  const router = useRouter();
  const [video, setvideo] = useState([]);

  const [deletee, setDeletee] = useState(false);

  const handleDelete = async (data, token) => {
    try {
      const res = await webApi.delete(`/delete/brocher/${data._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 200) {
        setDeletee(!deletee);
        toast.success("data deleted");
      } else {
        toast.error("data not deleted");
      }
    } catch (error) {
      toast.error(error);
    }
  };

  useEffect(() => {
    getBroucher(
      (r) => {
        setvideo(r);
      },
      (err) => {
        toast.error(err, {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, [deletee]);

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    {
      field: "image",
      headerName: "Image",
      width: 200,
      renderCell: ({ row }) => (
        <>
          <Grid container spacing={3}>
            <Grid item md={6} xs={6}>
              {row.image && (
                <img
                  src={`https://api.rahee.com/${row.image[0].filePath}`}
                  alt="Image"
                  style={{ maxWidth: "70%", maxHeight: "70%", borderRadius: "50%" }}
                />
              )}
            </Grid>
          </Grid>
        </>
      ),
    },
    { field: "title", headerName: "Title", width: 170 },
    { field: "url", headerName: "Publuu url", width: 170 },
    { field: "image2", headerName: "PDF file", width: 170 },
    // { field: "priority", headerName: "Priority", width: 100 },
    {
      field: "action",
      headerName: "Action",
      width: 160,
      renderCell: ({ row }) => (
        <>
          <Grid container spacing={3}>
            <Grid item md={6} xs={6}>
              <Tooltip style={{ color: "#618ce1cc" }} title="Edit">
                <EditIcon onClick={() => EditHandler(row)} />
              </Tooltip>
              <Tooltip title="Delete">
                <DeleteIcon
                  style={{ color: "red", marginLeft: "10px" }}
                  onClick={() => handleDelete(row)}
                />
              </Tooltip>
            </Grid>
          </Grid>
        </>
      ),
    },
  ];

  const EditHandler = (row) => {
    router.push("/brochure/edit-brochure/");
    localStorage.setItem("brocherid", row._id);
  };
  return (
    <Card>
      <CardHeader
        // subheader="The information can be edited"
        title="All Brochures"
        style={{
          background: "#2e5cb8",
          color: "white",
          height: 10,
        }}
      />
      <CustomTable rows={video} columns={columns} />
    </Card>
  );
};
