import axiosConfig from "../api/axiosConfig";

const getProfile = () => {
  return axiosConfig.get("/profile/me");
};

const update = (profile) => {
  return axiosConfig.put("/profile/update", profile);
};

export default {
  getProfile,
  update,
};
