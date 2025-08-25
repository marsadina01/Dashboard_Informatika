import { useState } from "react";
import MasterCompanyIndex from "./Index";
import MasterCompanyAdd from "./Add";
import MasterCompanyEdit from "./Edit";

export default function MasterCompany() {
  const [pageMode, setPageMode] = useState("index");
  const [dataID, setDataID] = useState();

  function getPageMode() {
    switch (pageMode) {
      case "index":
        return <MasterCompanyIndex onChangePage={handleSetPageMode} />;
      case "add":
        return <MasterCompanyAdd onChangePage={handleSetPageMode} />;
      case "detail":
        return (
          <MasterCompanyDetail
            onChangePage={handleSetPageMode}
            withID={dataID}
          />
        );
      case "edit":
        return (
          <MasterCompanyEdit
            onChangePage={handleSetPageMode}
            withID={dataID}
          />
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
