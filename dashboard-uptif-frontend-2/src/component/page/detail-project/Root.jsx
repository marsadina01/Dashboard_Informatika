import { useState } from "react";
import ProjectTransaction from "../transaksi-project/Root";

export default function MasterCompany() {
  const [pageMode, setPageMode] = useState("addDetail");

  function getPageMode() {
    switch (pageMode) {
      case "detail":
        return (
          <ProjectTransaction />
        );
    }
  }

  return <div>{getPageMode()}</div>;
}
