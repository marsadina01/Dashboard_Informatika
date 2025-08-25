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

export default function DetailTrainingAdd({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(false);

    const formDataRef = useRef({
        idTraining: "",
        reviewDate: "",
        percentage: "",
        notes: "",
    });

    const userSchema = object({
        idTraining: string(),
        reviewDate: string()
            .required("harus diisi"),
        percentage: string()
            .required("harus dipilih"),
        notes: string()
            .required("harus diisi"),
    });

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        const validationError = await validateInput(name, value, userSchema);

        formDataRef.current["idTraining"] = withID;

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
                    API_LINK + "DetailTraining/CreateDetailTraining",
                    formDataRef.current
                );
      
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal menyimpan data detail training."
                    );
                } else {
                    SweetAlert("Sukses", "Data detail training berhasil disimpan", "success");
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
                        Tambah Data Detail Training Baru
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
                                    forInput="percentage"
                                    label="Persentase"
                                    isRequired
                                    value={formDataRef.current.percentage}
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