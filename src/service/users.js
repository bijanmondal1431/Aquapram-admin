import webApi from "./webApi/webApi";

export const getUsers = async (onSuccess, onFailure) => {
  let token = localStorage.getItem("token");
  try {
    const res = await webApi.get("/users/all-users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    let data = [];
    if (res.data.data.length > 0) {
      res.data.data.map((r, i) => {
        data.push({
          _id: r._id,
          email: r.email,
          role: r.role,
          userName: r.userName,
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

export const deleteUser = async (id, token, onSuccess, onFailure) => {
  try {
    const res = await webApi.delete(`/users/delete-user/${id}`, {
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
