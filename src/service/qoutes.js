import { DateTimeFormater } from "../utils/DateAndTime";
import webApi from "./webApi/webApi";

export const getQoutes = async (token,onSuccess, onFailure) => {
  try {
    const result = await webApi.post("/get/qoutes",{},{
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      let data = [];
      result.data.map((r, i) => {
        console.log("rrr===>>>",r);
        data.push({
          id: i + 1,
          eq_id:r._id,
          name: r.name,
          email: r.email,
          phone: r.phone,
          productSlug: r.productSlug,
          productName: r.productName,
          message: r.message,
          time: DateTimeFormater(r.createdAt),
        });
      });
      onSuccess(data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const deleteEq = async (id, onSuccess, onFailure) => {
  try {
    const result = await webApi.post("delete/Eq", { id: id });
    if (result.status === 200) {
      onSuccess(result.statusText);
    }
  } catch (error) {
    onFailure(error);
  }
};