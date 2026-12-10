import webApi from "./webApi/webApi";

export const postVedio = async (image, data, token, onSuccess, onFailure) => {
  try {
    await webApi.post("/uploadBlog", image).then(async (result) => {
      const res = await webApi.post(
        "/Vedio",
        {
          data: data,
          image: result.data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // if (!res.ok) {
      //   throw new Error("Failed to post video");
      // }
    });
  } catch (error) {
    console.log(error);
  }
};

export const EditVedioo = async (image, data, token, imageUp, onSuccess, onFailure) => {
  let id = localStorage.getItem("vedioid");
  try {
    if (imageUp == null) {
      await webApi.patch(
        `/edit/vedio/${id}`,
        {
          data: data,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } else {
      await webApi.post("/uploadBlog", image).then(async (result) => {
        await webApi.patch(
          `/edit/vedio/${id}`,
          {
            data: data,
            image: result.data,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const getVideo = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/get/vedio");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          id: i + 1,
          title: r.title,
          priority: r.priority,
          link: r.video_link,
          intro: r.intro,
          image: r.image,
          video_id: r.video_id,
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
