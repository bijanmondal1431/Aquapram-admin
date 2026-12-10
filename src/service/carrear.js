import webApi from "./webApi/webApi";

export const getCarrear = async (onSuccess, onFailure) => {
  try {
    const res = await webApi.get("/get/carreear");
    let data = [];
    if (res.data.length > 0) {
      res.data.map((r, i) => {
        data.push({
          fullname: r.fullname,
          email: r.email,
          number: r.number,
          Position: r.Position,
          image2: r.image2,
          _id: r._id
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
