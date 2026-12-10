import { getMainCategory } from "./category";
import webApi from "./webApi/webApi";

export const postProduct = async (formData, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/product/add-product", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 201) {
      onSuccess(res.data);
    } else {
      onFailure(res.data);
    }
  } catch (error) {
    onFailure(error.response.data);
  }
};

export const getProducts = async (token, paginationData, onSuccess, onFailure) => {
  try {
    const result = await webApi.get(
      `/product/get-all-product/${paginationData.page + 1}/${paginationData.pageSize}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (result.status === 200) {
      let data = [];
      result.data.data.allproducts.map((r, i) => {
        data.push({
          id: i + 1,
          _id: r._id,
          name: r.name,
          mainCategory: r.mainCategory,
          subCategory: r.subCategory,
          description: r.description,
          // slug: r.slug,
          // totalProducts: r.totalProducts,
          status: r.status == "true" ? "Active" : "In-Active",
        });
      });
      onSuccess(data, result.data.data.totalProducts);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const deleteProducts = async (id, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.delete("/product/delete-product", {
      data: { id: id },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const getProductForEdit = async (id, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.get(`product/get-single-product/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const productEdit = async (id, data, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.patch(`product/edit-product/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data.data);
    }
  } catch (error) {
    console.log(error);
    onFailure(error);
  }
};

export const getThumbnailForEdit = async (id, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.get(`/product/${id}/get-thumb`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const productThumbnailEdit = async (id, data, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.patch(`/product/${id}/upload-thumb`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const getGalleryForEdit = async (id, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.get(`/product/${id}/gallery-images`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const productGalleryEdit = async (id, data, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.patch(`/product/${id}/update-images`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      onSuccess(result.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

//  not in use //
export const uploadImages = async (image, onSuccess, onFailure) => {
  try {
    const result = await webApi.post("/uploads/image", image);
    console.log("result=>>image", result);
    if (result.status === 200) {
      onSuccess(result.data);
    }
  } catch (error) {
    console.log("result=>>image/err", error);
    onFailure(error);
  }
};

export const getFaq = async (product_id, onSuccess, onFailure) => {
  try {
    const result = await webApi.post("get/faq", {
      product_id: product_id,
    });

    if (result.status === 200) {
      let data = [];
      result.data.map((r, i) => {
        data.push({
          faqTitle: r.title,
          faqDescription: r.description,
        });
      });
      onSuccess(data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const editProduct = async (
  image,
  data,
  token,
  specification,
  faq,
  description,
  onSuccess,
  onFailure
) => {
  try {
    await webApi.post("/uploads/image", image).then(async (result) => {
      const res = await webApi.post(
        "edit/product",
        {
          data: data,
          specification: specification,
          faq: faq,
          image: result.data,
          description: description,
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

export const editProductWithOutImage = async (
  data,
  token,
  specification,
  faq,
  description,
  onSuccess,
  onFailure
) => {
  try {
    const res = await webApi.post(
      "edit/product",
      {
        data: data,
        specification: specification,
        faq: faq,
        description: description,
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
  } catch (error) {
    onFailure(error);
  }
};

export const getImage = async (files, onSuccess, onFailure) => {
  try {
    let image = {};
    files.map(async (r, i) => {
      const result = await webApi.post(
        "/get/image",
        {
          filePath: r.filePath,
        },
        { responseType: "arraybuffer" }
      );
      const blob = new Blob([result.data], { type: "image/png" });
      const imageUrl = URL.createObjectURL(blob);
      console.log(imageUrl, "image/png");
      image.push(imageUrl);
    });
    onSuccess(image);
  } catch (error) {
    onFailure(error);
  }
};
