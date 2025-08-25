import { useEffect, useRef, useState } from "react";
import { object, string } from "yup";
import { API_LINK } from "../../util/Constants";
import { validateAllInputs, validateInput } from "../../util/ValidateForm";
import SweetAlert from "../../util/SweetAlert";
import UseFetch from "../../util/UseFetch";
import Button from "../../part/Button";
import DropDown from "../../part/Dropdown";
import Input from "../../part/Input";
import FileUpload from "../../part/FileUpload";
import Loading from "../../part/Loading";
import Alert from "../../part/Alert";
import Label from "../../part/Label";


export default function DetailTrainingEdit({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);

    const formDataRef = useRef({
        idDetailTraining: "",
        idTraining: "",
        reviewDate: "",
        persentase: "",
        notes: "",
    });

    const userSchema = object({
        idDetailTraining: string(),
        idTraining: string(),
        reviewDate: string()
            .required("harus diisi"),
        persentase: string()
            .required("harus diisi"),
        notes: string()
            .required("harus diisi"),
    });

    useEffect(() => {
        const fetchData = async () => {
            setIsError((prevError) => ({ ...prevError, error: false }));
    
            try {
                const data = await UseFetch(
                    API_LINK + "DetailTraining/GetDetailTrainingById",
                    { idDetailProjek: withID }
                );
        
                if (data === "ERROR" || data.length === 0) {
                    throw new Error("Terjadi kesalahan: Gagal mengambil data detail training.");
                } else {
                    data[0].reviewDate = formatDate(data[0].reviewDate);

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

    // Mengonversi timestamp Unix menjadi format "yyyy-MM-dd"
    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        const validationError = await validateInput(name, value, userSchema);
        formDataRef.current[name] = value;
        setErrors((prevErrors) => ({
          ...prevErrors,
          [validationError.name]: validationError.error,
        }));
    };

    const handleAdd = async(e) => {
        e.preventDefault();

        const validationErrors = await validateAllInputs(
            formDataRef.current,
            userSchema,
            setErrors
        );

        if (Object.values(validationErrors).every((error) => !error)) {
            setIsLoading(true);
            setIsError((prevError) => {
              return { ...prevError, error: false };
            });
            setErrors({});
      
            try {
                const data = await UseFetch(
                    API_LINK + "DetailTraining/EditDetailTraining",
                    formDataRef.current
                );
      
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal menyimpan data detail training."
                    );
                } else {
                    SweetAlert("Sukses", "Data detail training berhasil disimpan", "success");
                    onChangePage("detail", formDataRef.current.idProjek);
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
        }
    };

    if (isLoading) return <Loading />;

    return (
        <>
            {isError.error && (
                <div className="flex-fill">
                    <Alert type="danger" message={isError.message} />
                </div>
            )}
            <form onSubmit={handleAdd}>
                <div className="card">
                    <div className="card-header bg-primary fw-medium text-white">
                        Ubah Data Detail Projek
                    </div>
                    <div className="card-body p-4">
                        <div className="row">
                            <div className="col-lg-6">
                                <Input
                                    type="date"
                                    forInput="reviewDate"
                                    label="Tanggal Review"
                                    isRequired
                                    value={formDataRef.current.reviewDate}
                                    onChange={handleInputChange}
                                    errorMessage={errors.reviewDate}
                                />
                            </div>
                            <div className="col-lg-6">
                                <Input
                                    type="number"
                                    forInput="persentase"
                                    label="Persentase"
                                    isRequired
                                    value={formDataRef.current.persentase}
                                    onChange={handleInputChange}
                                    errorMessage={errors.persentase}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-12">
                                    <Input
                                        type="textarea"
                                        forInput="notes"
                                        label="Catatan"
                                        isRequired
                                        value={formDataRef.current.notes}
                                        onChange={handleInputChange}
                                        errorMessage={errors.notes} />
                                </div>
                            
                        </div>
                    </div>
                </div>
                <div className="float-end my-4 mx-1">
                    <Button
                        classType="secondary me-2 px-4 py-2"
                        label="BATAL"
                        onClick={() => onChangePage("detail", formDataRef.current.idProjek)}
                    />
                    <Button
                        classType="primary ms-2 px-4 py-2"
                        type="submit"
                        label="SIMPAN"
                    />
                </div>
            </form>
        </>
    )
}