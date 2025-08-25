import { lazy } from "react";

const Beranda = lazy(() => import("../page/beranda/Root"));
const MasterCompany = lazy(() => import("../page/master-company/Root"));
const MasterTag = lazy(() => import("../page/master-tag/Root"));

const TransaksiProjek = lazy(() => import("../page/transaksi-project/Root"));
const TransaksiTraining = lazy(() => import("../page/transaksi-training/Root"));

const routeList = [
  {
    path: "/",
    element: <Beranda />,
  },
  {
    path: "/master_company",
    element: <MasterCompany />,
  },
  {
    path: "/master_tag",
    element: <MasterTag />,
  },
  {
    path: "/transaksi_projek",
    element: <TransaksiProjek />,
  },
  {
    path: "/transaksi_training",
    element: <TransaksiTraining />,
  }
];

export default routeList;
