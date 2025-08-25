import { useState } from "react";
import MasterTagIndex from "./Index";
import MasterTagAdd from "./Add";
import MasterTagEdit from "./Edit";

export default function MasterTag() {
  const [pageMode, setPageMode] = useState("index");
  const [dataID, setDataID] = useState();

  function getPageMode() {
    switch (pageMode) {
      case "index":
        return <MasterTagIndex onChangePage={handleSetPageMode} />;
      case "add":
        return <MasterTagAdd onChangePage={handleSetPageMode} />;
      case "edit":
        return (
          <MasterTagEdit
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
