import webApi from "./webApi/webApi";

//cat
export const postBlogCategory = async (data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/post/blogCategory", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data);
    } else {
      onFailure(res.data);
    }
  } catch (error) {
    onFailure(error.response.data);
  }
};

export const getBlogCategory = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/get/blogCategory");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          // id: i + 1,
          label: r.name,
          value: r.blogCat_id,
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

export const getBlogCategoryList = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/get/blogCategory");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          id: i + 1,
          name: r.name,
          slug: r.slug,
          description: r.description,
          blogCat_id: r.blogCat_id,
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

export const getBlogCatEdit = async (blogCat_id, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/get/blogCategory", {
      blogCat_id: blogCat_id,
    });
    let data = [];
    if (res.data.length > 0) {
      onSuccess(res.data[0]);
    } else {
      onFailure("No Record Found!!");
    }
  } catch (error) {
    onFailure(error);
  }
};

export const editBlogCat = async (data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/edit/blogCategory", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data);
    } else {
      onFailure(res.data);
    }
  } catch (error) {
    onFailure(error.response.data);
  }
};

//blog
export const postBlog = async (image, data, token, onSuccess, onFailure) => {
  try {
    await webApi.post("/uploadBlog", image).then(async (result) => {
      const res = await webApi.post(
        "/blog",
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
    onFailure(error);
  }
};

export const getBlog = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/get/blog");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          id: i + 1,
          title: r.title,
          image: r.image,
          slug: r.slug,
          priority: r.priority,
          description: r.description,
          blog_id: r.blog_id,
          published: r.published,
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

export const editBlog = async (image, data, token, imageUp, onSuccess, onFailure) => {
  let id = localStorage.getItem("rowdata")
  try {
    if (imageUp == null) {
      await webApi.patch(
        `/edit/blog/${id}`,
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
          `/edit/blog/${id}`,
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
    console.log(error)
    // onFailure("Something!! Went Wrong Please Try again later!!! : " + error);
  }
};
