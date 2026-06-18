import axios from "../../api/axiosconfig";
import { setUser } from "../reducers/userSlice";

export const createUser = (user) => async () => {
  const res = await axios.post("/users", user);
  return res.data;
};

export const loginUser = (user) => async (dispatch,currentState) => {
  const res = await axios.get(
    `/users?username=${user.username}&password=${user.password}`,
  );

  const foundUser = res.data[0];

  if (foundUser) {
    dispatch(setUser(foundUser));
    return foundUser;
  }

  return null;
};
