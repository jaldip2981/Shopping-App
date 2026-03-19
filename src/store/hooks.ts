import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState } from "../types";
import type { AppDispatch } from "./store";

export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
