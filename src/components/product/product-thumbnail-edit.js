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
  CardMedia,
} from "@mui/material";

// import Autocomplete from "@mui/material/Autocomplete";

import { toast } from "react-toastify";
import { productThumbnailEdit, getThumbnailForEdit } from "../../service/product";
import { makeStyles } from "@mui/styles";
import { useRouter } from "next/router";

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

export const ThumbnailEdit = (props) => {
  const token = localStorage.getItem("token");
  const router = useRouter();
  const productId = props.productId;

  const [values, setValues] = useState([]);
  const [error, setError] = useState({
    thumbnailImage: false,
  });

  const [thumbnailImage, setThumbnailImage] = useState(null);

  // useEffect(() => {
  //   console.log("values =>", thumbnailImage);
  // }, [values, thumbnailImage]);

  useEffect(() => {
    // fetch product thumbnail
    getThumbnailForEdit(
      productId,
      token,
      (r) => {
        console.log(r);
        setThumbnailImage(r.thumbImage);
      },
      (err) => {
        toast.error("Failed to fetch Product data!!", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
        });
      }
    );
  }, []);

  const handleChange = (event) => {
    if (event.target.name === "thumbnailImage") {
      setValues({
        ...values,
        [event.target.name]: event.target.files[0],
      });
    }
  };

  const onClickSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("thumbnail", values.thumbnailImage);
    const { thumbnailImage } = values;

    if (!thumbnailImage) {
      setError({
        thumbnailImage: !thumbnailImage,
      });
      window.scrollTo(0, 0);
    } else {
      productThumbnailEdit(
        productId,
        formData,
        token,
        (r) => {
          toast.success("Product Updated Successfully!!", {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 2000,
          });
          // router.push("/product/product-list");
          router.push(`/product/product-edit/${productId}`);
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
        <Card
          style={
            {
              // borderRadius: "0px",
            }
          }
        >
          <CardHeader
            // subheader="The information can be edited"
            title="Edit Thumbnail"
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
                <Card variant="outlined" sx={{ maxWidth: 200 }}>
                  <CardMedia component="img" height="auto" image={thumbnailImage} alt={`Image `} />
                </Card>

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
                  className="mt-3"
                  // required
                  // select
                  // SelectProps={{ native: true }}
                  // value={values.sin}
                  // variant="outlined"
                />
                {error.thumbnailImage ? (
                  <span style={{ color: "red", fontSize: "10pt" }}>
                    *Thumbnail Image is required
                  </span>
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
              onClick={() => router.push(`/product/product-edit/${productId}`)}
            >
              Back
            </Button>
            <Button color="primary" variant="contained" type="submit">
              Update Thumbnail
            </Button>
          </Box>
        </Card>
      </form>
    </>
  );
};
