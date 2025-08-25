import { useEffect, useRef, useState } from "react";
import { API_LINK } from "../../util/Constants";
import UseFetch from "../../util/UseFetch";
import Button from "../../part/Button";
import Label from "../../part/Label";
import Loading from "../../part/Loading";
import Alert from "../../part/Alert";

export default function DetailProjectDetail({ onChangePage, withID }) {
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);

    const formDataRef = useRef({
        idDetailProjek: "",
        idProjek: "",
        namaProjek: "",
        Aplikasi: "",
        Kompleksitas: "",
        PIC: "",
        Developer: "",
        Status: "",
    });

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setIsError((prevError) => ({ ...prevError, error: false }));
        
            try {
                const data = await UseFetch(
                API_LINK + "DetailProjek/GetDetailDtProject",
                { idDetailProjek: withID }
                );
        
                if (data === "ERROR" || data.length === 0) {
                throw new Error(
                    "Terjadi kesalahan: Gagal mengambil data detail projek."
                );
                } else {
                formDataRef.current = { ...formDataRef.current, ...data[0] };
                }
            } catch (error) {
                setIsError((prevError) => ({
                ...prevError,
                error: true,
                message: error.message,
                }));
            } finally {
                setIsLoading(false);
            }
        };
    
        fetchData();
    }, []);
    
    if (isLoading) return <Loading />;

    return (
        <>
            {isError.error && (
                <div className="flex-fill">
                    <Alert type="danger" message={isError.message} />
                </div>
            )}
            <div className="card">
                <div className="card-header bg-primary fw-medium text-white">
                    Data Detail Projek
                </div>
                <div className="card-body p-4">
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="Aplikasi"
                                title="Nama Aplikasi"
                                data={formDataRef.current.Aplikasi}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="namaProjek"
                                title="Nama Projek"
                                data={formDataRef.current.namaProjek}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="Kompleksitas"
                                title="Kompleksitas"
                                data={formDataRef.current.Kompleksitas}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="PIC"
                                title="PIC"
                                data={formDataRef.current.PIC}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="Developer"
                                title="Developer"
                                data={formDataRef.current.Developer}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="Status"
                                title="Status"
                                data={formDataRef.current.Status}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="float-end my-4 mx-1">
                <Button
                    classType="secondary px-4 py-2"
                    label="KEMBALI"
                    onClick={() => onChangePage("detail", formDataRef.current.idProjek)}
                />
            </div>
        </>
    )
}