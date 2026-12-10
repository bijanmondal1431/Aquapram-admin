import { useState, useEffect } from "react";
import { Card, CardHeader, Grid, Tooltip } from "@mui/material";
import webApi from "../../service/webApi/webApi";

import CustomTable from "../Table/Table";
import { getBlog } from "../../service/blog";
import { toast } from "react-toastify";
//icone
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useRouter } from "next/router";

export const Bloglist = () => {
  const router = useRouter();
  const [blog, setBlog] = useState([]);
  const [deletee, setDeletee] = useState(false);

  const handleDelete = async (data, token) => {
    try {
      const res = await webApi.delete(`/delete/blog/${data._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: {
          blog_id: data.blog_id,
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
    getBlog(
      (r) => {
        setBlog(r);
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
    { field: "slug", headerName: "Slug", width: 170 },
    { field: "published", headerName: "Published", width: 100 },
    // { field: "priority", headerName: "Priority", width: 100 },
    {
      field: "description",
      headerName: "Description",
      width: 250,
    },
    {
      field: "action",
      headerName: "Action",
      width: 160,
      renderCell: ({ row }) => (
        <>
          <Grid container spacing={3}>
            <Grid item md={6} xs={6}>
              <Tooltip title="Edit">
                <EditIcon style={{ color: "#618ce1cc" }} onClick={() => EditHandler(row)} />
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
    router.push("/blogs/edit-blog/");
    localStorage.setItem("rowdata", row?._id);
  };
  return (
    <Card>
      <CardHeader
        title="All Blogs"
        style={{
          background: "#2e5cb8",
          color: "white",
          height: 10,
        }}
      />
      <CustomTable rows={blog} columns={columns} />
    </Card>
  );
};
