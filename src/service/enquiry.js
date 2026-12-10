import { DateTimeFormater } from "../utils/DateAndTime";
import webApi from "./webApi/webApi";

export const getEnquiryCount = async (onSuccess, onFailure) => {
  try {
    const result = await webApi.post("/get/EnquiryCount");
    if (result.status === 200) {
      onSuccess(result.data);
    }
    // console.log("data=>>",result.data);
  } catch (error) {
    onFailure(error);
  }
};
export const getEnquiry = async (token, onSuccess, onFailure) => {
  try {
    const result = await webApi.get("/enqiry/all-enquiry/1", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      let data = [];
      result.data.data.enquiries.map((r, i) => {
        data.push({
          id: i + 1,
          _id: r._id,
          name: r.name,
          email: r.email,
          phone: r.phone,
          message: r.lookingFor,
          // time: DateTimeFormater(r.createdAt),
        });
      });
      onSuccess(data);
      // console.log("data=>>", result.data.data);
    }
  } catch (error) {
    onFailure(error);
  }
};
export const deleteEnquiry = async (id, token, onSuccess, onFailure) => {
  try {
    const result = await webApi.delete(`/enqiry/delete-enquiry/${id}`, {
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
