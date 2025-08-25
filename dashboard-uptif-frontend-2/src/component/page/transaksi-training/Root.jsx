import { useState } from "react";
import TransaksiTrainingIndex from "./Index";
import TransaksiTrainingAdd from "./Add";
import TransaksiTrainingEdit from "./Edit";
import TransaksiTrainingDetail from "./Detail";
import DetailTrainingAdd from "../detail-training/Add";
import DetailTrainingDetail from "../detail-training/Detail";
import DetailTrainingEdit from "../detail-training/Edit";

export default function TrainingTransaction() {
    const [pageMode, setPageMode] = useState("index");
    const [dataID, setDataID] = useState();

    function getPageMode() {
        switch (pageMode) {
            case "index":
                return <TransaksiTrainingIndex onChangePage={handleSetPageMode} />
            case "add":
                return <TransaksiTrainingAdd onChangePage={handleSetPageMode} /> 
            case "detail":
                return (
                    <TransaksiTrainingDetail
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                );
            case "edit":
                return (
                    <TransaksiTrainingEdit 
                        onChangePage={handleSetPageMode}
                        withID={dataID} 
                    />
                );  
            case "addDetail":
                return (
                    <DetailTrainingAdd
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
            );
            case "editDone":
                return (
                    <TransaksiTrainingEditDone
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                ); 
                case "dtDetail":
                return (
                    <DetailTrainingDetail
                        onChangePage={handleSetPageMode}
                        withID={dataID}
                    />
                );
            case "editDetail":
                return (
                    <DetailTrainingEdit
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