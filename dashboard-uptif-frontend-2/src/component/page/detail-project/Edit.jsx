import { useEffect, useRef, useState } from "react";
import { object, string } from "yup";
import { API_LINK } from "../../util/Constants";
import { validateAllInputs, validateInput } from "../../util/ValidateForm";
import SweetAlert from "../../util/SweetAlert";
import UseFetch from "../../util/UseFetch";
import Button from "../../part/Button";
import DropDown from "../../part/Dropdown";
import Input from "../../part/Input";
import Loading from "../../part/Loading";
import Alert from "../../part/Alert";

const listComplexity = [
    {Value: "Low", Text: "Low"},
    {Value: "Medium", Text: "Medium"},
    {Value: "High", Text: "High"},
    {Value: "Very High", Text: "Very High"},
]

export default function DetailProjectEdit({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);

    const formDataRef = useRef({
        idDetailProjek: "",
        idProjek: "",
        namaAplikasi: "",
        kompleksitas: "",
        pic: "",
        developer: "",
    });

    const userSchema = object({
        idDetailProjek: string(),
        idProjek: string(),
        namaAplikasi: string()
            .required("harus diisi"),
        kompleksitas: string()
            .required("harus dipilih"),
        pic: string()
            .required("harus diisi"),
        developer: string()
            .required("harus diisi"),
    });

    useEffect(() => {
        const fetchData = async () => {
            setIsError((prevError) => ({ ...prevError, error: false }));
    
            try {
                const data = await UseFetch(
                    API_LINK + "DetailProjek/GetDetailProjectById",
                    { idDetailProjek: withID }
                );
        
                if (data === "ERROR" || data.length === 0) {
                    throw new Error("Terjadi kesalahan: Gagal mengambil data detail projek.");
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
                    API_LINK + "DetailProjek/EditDetailProject",
                    formDataRef.current
                );
      
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal menyimpan data detail projek."
                    );
                } else {
                    SweetAlert("Sukses", "Data detail projek berhasil disimpan", "success");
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
                                    type="text"
                                    forInput="namaAplikasi"
                                    label="Nama Aplikasi"
                                    isRequired
                                    value={formDataRef.current.namaAplikasi}
                                    onChange={handleInputChange}
                                    errorMessage={errors.namaAplikasi}
                                />
                            </div>
                            <div className="col-lg-6">
                                <DropDown 
                                    label="Kompleksitas"
                                    forInput="kompleksitas"
                                    isRequired
                                    arrData={listComplexity}
                                    value={formDataRef.current.kompleksitas}
                                    onChange={handleInputChange}
                                    errorMessage={errors.kompleksitas}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <Input
                                    type="text"
                                    forInput="pic"
                                    label="PIC"
                                    isRequired
                                    value={formDataRef.current.pic}
                                    onChange={handleInputChange}
                                    errorMessage={errors.pic}
                                />
                            </div>
                            <div className="col-lg-6">
                                <Input
                                    type="text"
                                    forInput="developer"
                                    label="Developer"
                                    isRequired
                                    value={formDataRef.current.developer}
                                    onChange={handleInputChange}
                                    errorMessage={errors.developer}
                                />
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