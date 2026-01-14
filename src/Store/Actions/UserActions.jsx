import { getUsers } from "../Reducers/UsersSlice";

export const getAsyncUsers = () => async(dispatch) => {
    const res = await fetch('https://fakestoreapi.com/users');
    const data = await res.json();
    dispatch(getUsers(data));
}