import webApi from "./webApi/webApi";

export const registerUser = async (data, onSuccess, onFailure) => {
  console.log("userdata=>", data);
  try {
    const res = await webApi.post("/users/register", {
      userName: data.userName,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
    });
    if (res.status === 200) {
      onSuccess(res.data);
    } else {
      onFailure(res.data);
    }
  } catch (error) {
    onFailure(error);
  }
};

export const authCheck = async (token, onSuccess, onFailure) => {
  try {
    const res = await webApi.post("/users/auth", null, {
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
    onFailure(error.message);
  }
};
