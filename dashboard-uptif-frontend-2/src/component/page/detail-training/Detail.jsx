import { useEffect, useRef, useState } from "react";
import { API_LINK } from "../../util/Constants";
import { formatDate } from "../../util/Formatting";
import UseFetch from "../../util/UseFetch";
import Button from "../../part/Button";
import Label from "../../part/Label";
import Loading from "../../part/Loading";
import Alert from "../../part/Alert";

export default function DetailProjectDetail({ onChangePage, withID }) {
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);

    const formDataRef = useRef({
        idDetailTraining: "",
        idTraining: "",
        namaTraining: "",
        tanggal: "",
        persentase: "",
        catatan: "",
        Status: "",
    });

    useEffect(() => {
        const fetchData = async () => {
          setIsError((prevError) => ({ ...prevError, error: false }));
    
          try {
            const data = await UseFetch(
              API_LINK + "DetailTraining/GetDetailDtTraining",
              { idDetailProjek: withID }
            );
    
            if (data === "ERROR" || data.length === 0) {
              throw new Error(
                "Terjadi kesalahan: Gagal mengambil data detail training."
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
                    Data Detail Training
                </div>
                <div className="card-body p-4">
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="namaTraining"
                                title="Nama Training"
                                data={formDataRef.current.namaTraining}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="tanggal"
                                title="Tanggal Review"
                                data={formatDate(formDataRef.current.tanggal, true)}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="catatan"
                                title="Catatan"
                                data={formDataRef.current.catatan}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="persentase"
                                title="Persentase"
                                data={formDataRef.current.persentase}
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
                    onClick={() => onChangePage("detail", formDataRef.current.idTraining)}
                />
            </div>
        </>
    )
}