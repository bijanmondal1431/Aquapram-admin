import webApi from "./webApi/webApi";

export const postNews = async (image, data, token, onSuccess, onFailure) => {
  try {
    await webApi.post("/uploadBlog", image).then(async (result) => {
      const res = await webApi.post(
        "/news",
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
      if (res.status === 200) {
        onSuccess(res.data);
      } else {
        onFailure(res.data);
      }
    });
  } catch (error) {
    console.log(error);
    // onFailure(error);
  }
};

export const EditNews = async (image, data, token, imageUp, onSuccess, onFailure) => {
  let id = localStorage.getItem("newsid");
  try {
    if (imageUp == null) {
      await webApi.patch(
        `/edit/news/${id}`,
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
        const res = await webApi.patch(
          `/edit/news/${id}`,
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
        if (res.status === 200) {
          onSuccess(res.data);
        } else {
          onFailure(res.data);
        }
      });
    }
  } catch (error) {
    console.log(error);
  }
};

export const getNews = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/get/news");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          id: i + 1,
          title: r.title,
          link: r.News_link,
          priority: r.priority,
          image: r.image,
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
