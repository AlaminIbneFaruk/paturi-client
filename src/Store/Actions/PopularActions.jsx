import { getPopularItems } from "../Reducers/PopularSlice";

export const getAsyncPopular8 = () => async (dispatch) => {
  const res = await fetch("/foods.json");
  const data = await res.json();
  const PopularData =data.filter(
    (food) => food?.popularity >= 10
  ).sort((a,b)=>b.popularity-a.popularity).slice(0,8);

  dispatch(getPopularItems(PopularData));
};
export const getAsyncPopular = () => async (dispatch) => {
  const res = await fetch("/foods.json");
  const data = await res.json();
  const PopularData =data.filter(
    (food) => food?.popularity >= 10
  ).sort((a,b)=>b.popularity-a.popularity);

  dispatch(getPopularItems(PopularData));
};
