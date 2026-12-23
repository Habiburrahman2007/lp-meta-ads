import { lazy } from "react";
import { PROJECT_META_BY_SLUG } from "../data/projectMeta";

const PROJECT_DETAIL_COMPONENTS = {
  "homestay-in-jogja": lazy(() => import("./HomestayInJogjaDetail")),
  "laras-house": lazy(() => import("./LarasHouseDetail")),
  "elevate-english": lazy(() => import("./ElevateEnglishDetail")),
};

export function getProjectRouteConfig(slug) {
  const metadata = PROJECT_META_BY_SLUG[slug];
  if (!metadata) return null;

  return {
    ...metadata,
    Component: PROJECT_DETAIL_COMPONENTS[slug],
  };
}
