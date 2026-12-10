import webApi from "./webApi/webApi";

export const postBrochure = async (image, image2, data, token, onSuccess, onFailure) => {
  try {
    const imageResult = await webApi.post("/uploadBlog", image);
    const brochureResult = await webApi.post("/uploadBroucher", image2);

    const res = await webApi.post(
      "/brocher",
      {
        data: data,
        image: imageResult.data,
        image2: brochureResult.data,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.status === 200) {
      onSuccess(res.data);
    } else {
      console.log(error);
      // onFailure(res.data);
    }
  } catch (error) {
    console.log(error);
    //   onFailure(error);
  }
};

export const EditBrochure = async (
  image,
  image2,
  data,
  token,
  imageUp,
  brocher,
  onSuccess,
  onFailure
) => {
  let id = localStorage.getItem("brocherid");
  try {
    if (brocher == null && imageUp == null) {
      const res = await webApi.patch(
        `/edit/brocher/${id}`,
        {
          data: data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return;
    }
    if (imageUp == null) {
      const brochureResult = await webApi.post("/uploadBroucher", image2);
      const res = await webApi.patch(
        `/edit/brocher/${id}`,
        {
          data: data,
          image2: brochureResult.data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return;
    }
    if (brocher == null) {
      const imageResult = await webApi.post("/uploadBlog", image);
      const res = await webApi.patch(
        `/edit/brocher/${id}`,
        {
          data: data,
          image: imageResult.data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return;
    } else {
      const brochureResult = await webApi.post("/uploadBroucher", image2);
      const imageResult = await webApi.post("/uploadBlog", image);
      const res = await webApi.patch(
        `/edit/brocher/${id}`,
        {
          data: data,
          image2: brochureResult.data,
          image: imageResult.data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return;
    }
  } catch (error) {
    console.log(error);
    //   onFailure(error);
  }
};

export const getBroucher = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/get/brocher");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          id: i + 1,
          title: r.title,
          url: r.url,
          priority: r.priority,
          image: r.image,
          image2: r.image2[0].originalFileName,
          _id: r._id,
        });
      });
      onSuccess(data);
    } else {
      onFailure("No Record Found!!");
    }
  } catch (error) {
    onFailure(error);
  }
};
