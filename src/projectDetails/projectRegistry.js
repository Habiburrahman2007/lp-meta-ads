import { lazy } from "react";
import { PROJECT_META_BY_SLUG } from "../data/projectMeta";

const PROJECT_DETAIL_COMPONENTS = {
  "bali-evisa-indonesia": lazy(() => import("./BaliEvisaDetail")),
  "hifdz-tracker": lazy(() => import("./HifdzTrackerDetail")),
  "homestay-in-jogja": lazy(() => import("./HomestayInJogjaDetail")),
};

export function getProjectRouteConfig(slug) {
  const metadata = PROJECT_META_BY_SLUG[slug];
  if (!metadata) return null;

  return {
    ...metadata,
    Component: PROJECT_DETAIL_COMPONENTS[slug],
  };
}
