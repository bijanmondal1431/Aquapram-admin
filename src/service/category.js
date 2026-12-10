import webApi from "./webApi/webApi";

//mainCategory
export const postMainCategory = async (data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/category/create-main-category", data, {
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

export const getMainCategory = async (token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/category/get-main-category", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    let data = [];
    if (res.data.data.length > 0) {
      res.data.data.map((r, i) => {
        data.push({
          _id: i + 1,
          id: r._id,
          name: r.name,
          slug: r.slug,
          metaTitle: r.metaTitle,
          metaDescription: r.metaDescription,
          status: r.status == "true" ? "Active" : "In-active",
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

export const getMainCategoryForEdit = async (id, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get(`/category/get-main-category/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const editMainCategory = async (id, data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.patch(`/category/edit-main-category/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const delateMainCategory = async (id, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.delete(`/category/delete-main-category/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const mainCategoryDropdown = async (token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/category/get-main-category", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    let data = [];
    if (res.data.data.length > 0) {
      res.data.data
        .filter((r) => r.status == "true")
        .map((r, i) => {
          data.push({
            // id: i + 1,
            label: r.name,
            value: r._id,
            status: r.status,
          });
        });
      onSuccess(data);
    } else {
      onFailure("No Record Found!!");
    }
  } catch (error) {
    // console.log("error=>", error);
    onFailure(error);
  }
};

//subCategory
export const postSubCategory = async (data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/category/add-sub-category", data, {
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
    console.log(error);
  }
};

export const getSubCategory = async (token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/category/get-all-sub-category", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    let data = [];
    if (res.data.data.length > 0) {
      res.data.data.map((r, i) => {
        data.push({
          _id: i + 1,
          id: r._id,
          name: r.name,
          slug: r.slug,
          metaTitle: r.metaTitle,
          metaDescription: r.metaDescription,
          SubMain_id: r.SubMain_id,
          mainCategory: r.mainCategoryName,
          mainCategory_id: r.mainCategory,
          status: r.status == "true" ? "Active" : "In-active",
        });
      });
      onSuccess(data);
    } else {
      onFailure("No Record Found!!");
    }
  } catch (error) {
    // onFailure(error);
  }
};

export const getSubCategoryForEdit = async (id, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get(`/category/get-single-sub-category/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const editSubCategory = async (id, data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.patch(`/category/edit-sub-category/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const delateSubCategory = async (id, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.delete(`/category/delete-sub-sategory/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (res.status === 200) {
      onSuccess(res.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const subCategoryDropdown = async (token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/category/get-all-sub-category", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    // console.log(res);
    let data = [];
    if (res.data.data.length > 0) {
      res.data.data
        .filter((r) => r.status == "true")
        .map((r, i) => {
          data.push({
            id: i + 1,
            _id: r._id,
            label: r.name,
            value: r._id,
            mainCategory: r.mainCategory,
            mainCategory_id: r.mainCategory_id,
            status: r.status,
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

export const subMainCategoryDropdown = async (token, onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/category/get-all-sub-category", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    let data = [];
    if (res.data.length > 0) {
      res.data
        .filter((r) => r.status == "active")
        .map((r, i) => {
          data.push({
            // id: i + 1,
            label: r.name,
            value: r.subModel_id,
            subMainCategory: r.subMainCategory,
            subMainCategory_id: r.subMainCategory_id,
            mainCategory: r.mainCategory,
            mainCategory_id: r.mainCategory_id,
            status: r.status,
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

//sub model
export const postSubModelCategory = async (data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/post/subModelCategory", data, {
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

export const getSubModelCategory = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/get/subModelCategory");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          id: i + 1,
          name: r.name,
          slug: r.slug,
          description: r.description,
          subMainCategory: r.subMain_cat_name,
          subMainCategory_id: r.subMainCategory_id,
          mainCategory: r.main_cat_name,
          mainCategory_id: r.mainCategory_id,
          subModel_id: r.subModel_id,
          status: r.status,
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

export const getSubModelCategoryForEdit = async (SubMain_id, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/get/subModelCategory", { subModel_id: SubMain_id });
    if (res.status === 200) {
      onSuccess(res.data[0]);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const editSubModelCategory = async (data, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.post(
      "/edit/subModelCategory",
      {
        data: data,
        subModel_id: data.subModel_id,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (result.status === 200) {
      onSuccess(result.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

// product Series
