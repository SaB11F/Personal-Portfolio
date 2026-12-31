import { useSyncExternalStore } from "react";
import { Dimensions } from "react-native";

const subscribe = (onChange) => {
  const subscription = Dimensions.addEventListener("change", onChange);
  return () => subscription.remove();
};

const getWidth = () => Dimensions.get("window").width;

// The static export renders with a width of 0. Hydrating with the real width
// instead makes React throw the page away (#418) or, worse, keep stale inline
// sizes, which left the phone project carousel invisible. Starting from the
// exported width and re-rendering right after avoids both.
const getExportedWidth = () => 0;

export const useViewportWidth = () =>
  useSyncExternalStore(subscribe, getWidth, getExportedWidth);
