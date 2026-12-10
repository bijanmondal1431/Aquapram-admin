import webApi from "./webApi/webApi";

export const postPosition = async (data, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post(
      "/position",
      {
        data: data,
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
    }
  } catch (error) {
    console.log(error);
  }
};

export const getPositions = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/get/position");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          title: r.title,
          active: r.active,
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
