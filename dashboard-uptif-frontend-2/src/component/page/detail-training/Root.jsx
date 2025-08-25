import { useState } from "react";
import TrainingTransaction from "../transaksi-training/Root";

export default function MasterCompany() {
  const [pageMode, setPageMode] = useState("addDetail");
  const [dataID, setDataID] = useState();

  function getPageMode() {
    switch (pageMode) {
      case "detail":
        return (
          <TrainingTransaction />
        );
    }
  }

  function handleSetPageMode(mode) {
    setPageMode(mode);
  }

  function handleSetPageMode(mode, withID) {
    setDataID(withID);
    setPageMode(mode);
  }

  return <div>{getPageMode()}</div>;
}
