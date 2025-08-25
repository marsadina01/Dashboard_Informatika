import { useEffect, useRef, useState } from "react";
import { object, string, number } from "yup";
import { API_LINK } from "../../util/Constants";
import { validateAllInputs, validateInput } from "../../util/ValidateForm";
import SweetAlert from "../../util/SweetAlert";
import UseFetch from "../../util/UseFetch";
import Button from "../../part/Button";
import Input from "../../part/Input";
import Loading from "../../part/Loading";
import Alert from "../../part/Alert";
import DropDown from "../../part/Dropdown";

const listComplexity = [
    {Value: "Low", Text: "Low"},
    {Value: "Medium", Text: "Medium"},
    {Value: "High", Text: "High"},
    {Value: "Very High", Text: "Very High"},
]

export default function DetailProjectAdd({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(false);

    const formDataRef = useRef({
        idProjek: "",
        aplikasi: "",
        complexity: "",
        pic: "",
        developer: "",
    });

    const userSchema = object({
        idProjek: string(),
        aplikasi: string()
            .required("harus diisi"),
        complexity: string()
            .required("harus dipilih"),
        pic: string()
            .required("harus diisi"),
        developer: string()
            .required("harus diisi"),
    });

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        const validationError = await validateInput(name, value, userSchema);

        formDataRef.current["idProjek"] = withID;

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
                    API_LINK + "DetailProjek/CreateDetailProject",
                    formDataRef.current
                );
      
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal menyimpan data detail projek."
                    );
                } else {
                    SweetAlert("Sukses", "Data detail projek berhasil disimpan", "success");
                    onChangePage("detail", withID);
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
                        Tambah Data Detail Projek Baru
                    </div>
                    <div className="card-body p-4">
                        <div className="row">
                            <div className="col-lg-6">
                                <Input
                                    type="text"
                                    forInput="aplikasi"
                                    label="Nama Aplikasi"
                                    isRequired
                                    value={formDataRef.current.aplikasi}
                                    onChange={handleInputChange}
                                    errorMessage={errors.aplikasi}
                                />
                            </div>
                            <div className="col-lg-6">
                                <DropDown 
                                    label="Kompleksitas"
                                    forInput="complexity"
                                    isRequired
                                    arrData={listComplexity}
                                    onChange={handleInputChange}
                                    errorMessage={errors.complexity}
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
                        onClick={() => onChangePage("detail", withID)}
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