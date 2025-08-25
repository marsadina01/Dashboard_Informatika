import { useState } from "react";
import TransaksiProjectIndex from "./Index";
import TransaksiProjectAdd from "./Add";
import TransaksiProjectEdit from "./Edit";
import TransaksiProjectDetail from "./Detail";
import DetailProjectAdd from "../detail-project/Add";
import DetailProjectDetail from "../detail-project/Detail";
import DetailProjectEdit from "../detail-project/Edit";

export default function ProjectTransaction() {
    const [pageMode, setPageMode] = useState("index");
    const [dataID, setDataID] = useState();
    const [currentStatus, setCurrentStatus] = useState();

    function getPageMode() {
        switch (pageMode) {
            case "index":
                return <TransaksiProjectIndex onChangePage={handleSetPageMode} />
            case "add":
                return <TransaksiProjectAdd onChangePage={handleSetPageMode} /> 
            case "detail":
                return (
                    <TransaksiProjectDetail
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                );
            case "edit":
                return (
                    <TransaksiProjectEdit 
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                );
                  
            case "addDetail":
                return (
                    <DetailProjectAdd
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                );
            case "dtDetail":
                return (
                    <DetailProjectDetail
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                );
            case "editDetail":
                return (
                    <DetailProjectEdit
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