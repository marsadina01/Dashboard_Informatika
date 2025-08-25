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
import TagInput from "../../part/TagInput";
import axios from "axios";

const listKategori = [
    { Value: "Internal", Text: "Internal" },
    { Value: "Eksternal", Text: "Eksternal" },
]

const listSemester = [
    { Value: "Ganjil", Text: "Ganjil" },
    { Value: "Genap", Text: "Genap" },
]

export default function ProjectTransactionAdd({ onChangePage }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(false);
    const [listCompany, setListCompany] = useState({});
    const [tags, setTags] = useState([]);

    const formDataRef = useRef({
        projectName: "",
        projectNotes: "",
        comId: 0,
        projectDept: "",
        projectPrice: 0,
        projectAppsQty: 0,
        projectUinPic: "",
        projectPicQty: 0,
        projectPlanningBeginDate: "",
        projectPlanningEndDate: "",
        projectTag: "",
        projectComPic: "",
        projectComContact: "",
        projectCategory: "",
        mhsQty: 0,
        semester: "",
        tahunajar: "",
    });

    const userSchema = object({
        projectName: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        projectNotes: string()
            .required("Harus diisi"),
        comId: string()
            .required("Harus dipilih"),
        projectDept: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        projectPrice: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        projectAppsQty: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        projectUinPic: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        projectPicQty: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        projectPlanningBeginDate: string()
            .required("Harus diisi"),
        projectPlanningEndDate: string()
            .required("Harus diisi"),
        projectTag: string()
            .required("Harus diisi"),
        projectComPic: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        projectComContact: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        projectCategory: string()
            .required("Harus dipilih"),
        mhsQty: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        semester: string()
            .required("Harus diisi"),
        tahunajar: string()
            .required("Harus diisi")
            .matches(/^\d{4}\/\d{4}$/, "Format tahun ajar harus seperti ini: 2022/2023")
    });

    const fetchDataByEndpointAndParams = async (
        endpoint,
        params,
        setter,
        errorMessage
    ) => {
        setIsError((prevError) => ({ ...prevError, error: false }));
        try {
            const data = await UseFetch(endpoint, params);
            if (data === "ERROR") {
                throw new Error(errorMessage);
            } else {
                setter(data);
            }
        } catch (error) {
            setIsError((prevError) => ({
                ...prevError,
                error: true,
                message: error.message,
            }));
            setter({});cls
        }
    };

    //mengambil daftar company
    useEffect(() => {
        fetchDataByEndpointAndParams(API_LINK + "MasterCompany/getListCompany", {},
            setListCompany, "Terjadi kesalahan: Gagal mengambil daftar company."
        );
    }, []);

    const fetchSuggestions = async (query) => {
        try {
            const response = await UseFetch(API_LINK + 'MasterTag/getNameTag', { query });
            // Extract the tag names from the response
            return response.map(tag => tag.namaTag);
        } catch (error) {
            console.error('Error fetching suggestions:', error);
            return [];
        }
    };

    const handleTagsChange = (newTags) => {
        console.log('Updated tags:', newTags);
        setTags(newTags);
    };

    const formatNumberWithCommas = (value) => {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    const parseFormattedNumber = (value) => {
        return value.replace(/,/g, "");
    };
    

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        let formattedValue = value;
    
        if (name === "projectPrice") {
            formattedValue = formatNumberWithCommas(parseFormattedNumber(value));
        }
    
        // Parsing nilai untuk validasi
        const parsedValue = name === "projectPrice" ? parseFormattedNumber(value) : value;
    
        const validationError = await validateInput(name, parsedValue, userSchema);
    
        // Validasi untuk tanggal
        if (name === "projectPlanningBeginDate" || name === "projectPlanningEndDate") {
            const beginDateValue = formDataRef.current["projectPlanningBeginDate"];
            const endDateValue = formDataRef.current["projectPlanningEndDate"];
    
            let beginDate, endDate;
    
            if (beginDateValue) {
                beginDate = new Date(beginDateValue);
            }
    
            if (endDateValue) {
                endDate = new Date(endDateValue);
            }
    
            if (name === "projectPlanningBeginDate") {
                beginDate = new Date(value);
            } else if (name === "projectPlanningEndDate") {
                endDate = new Date(value);
            }
    
            if (beginDate && endDate && endDate < beginDate) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    projectPlanningEndDate: "Tanggal berakhir tidak boleh kurang dari tanggal mulai",
                }));
                return;
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    projectPlanningEndDate: null,
                }));
            }
        }
    
        formDataRef.current[name] = parsedValue;
        setErrors((prevErrors) => ({
            ...prevErrors,
            [validationError.name]: validationError.error,
        }));
    
        // Perbarui nilai yang diformat untuk tampilan
        e.target.value = formattedValue;
    };


    const handleAdd = async (e) => {
        e.preventDefault();
    
        // Menggabungkan tags menjadi string dengan pemisah ";"
        const tagsString = tags.join(";");
    
        console.log('Submitted tags:', tagsString);
        console.log(formDataRef.current);
    
        // Mengatur tags sebagai string dalam formDataRef.current.projectTag
        formDataRef.current.projectTag = tagsString;
    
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
                    API_LINK + "TransaksiProjek/CreateProject",
                    formDataRef.current
                );
    
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal menyimpan data transaksi projek"
                    );
                } else {
                    SweetAlert("Sukses", "Data transaksi projek berhasil disimpan", "success");
                    onChangePage("index");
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

    if (isLoading) return <Loading />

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
                        Tambah Data Transaksi Projek
                    </div>
                    <div className="card-body p-4">
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="projectName"
                                    label="Nama Projek"
                                    isRequired
                                    value={formDataRef.current.projectName}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectName} />
                            </div>
                            <div className="col-lg-4">
                                <DropDown
                                    label="Company"
                                    forInput="comId"
                                    isRequired
                                    arrData={listCompany}
                                    onChange={handleInputChange}
                                    errorMessage={errors.comId} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="projectDept"
                                    label="Departemen"
                                    isRequired
                                    value={formDataRef.current.projectDept}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectDept} />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="projectPrice"
                                    label="Harga"
                                    isRequired
                                    value={formatNumberWithCommas(formDataRef.current.projectPrice)}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectPrice} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="number"
                                    forInput="projectAppsQty"
                                    label="Jumlah Aplikasi"
                                    isRequired
                                    value={formDataRef.current.projectAppsQty}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectAppsQty} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="number"
                                    forInput="mhsQty"
                                    label="Jumlah Mahasiswa Terlibat"
                                    isRequired
                                    value={formDataRef.current.mhsQty}
                                    onChange={handleInputChange}
                                    errorMessage={errors.mhsQty} />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="projectUinPic"
                                    label="PIC UPT Informatika"
                                    isRequired
                                    value={formDataRef.current.projectUinPic}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectUinPic} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="number"
                                    forInput="projectPicQty"
                                    label="Jumlah PIC UPT Informatika"
                                    isRequired
                                    value={formDataRef.current.projectPicQty}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectPicQty} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="projectComPic"
                                    label="PIC Company"
                                    isRequired
                                    value={formDataRef.current.projectComPic}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectComPic} />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="projectComContact"
                                    label="Kontak Company"
                                    isRequired
                                    value={formDataRef.current.projectComContact}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectComContact} />
                            </div>
                            <div className="col-lg-4">
                                <DropDown
                                    forInput="projectCategory"
                                    label="Kategori"
                                    arrData={listKategori}
                                    isRequired
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectCategory}
                                />
                            </div>
                            <div className="col-lg-4">
                                <DropDown
                                    forInput="semester"
                                    label="Semester"
                                    arrData={listSemester}
                                    isRequired
                                    onChange={handleInputChange}
                                    errorMessage={errors.semester}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="tahunajar"
                                    label="Tahun Ajar"
                                    placeholder="XXXX/XXXX"
                                    isRequired
                                    value={formDataRef.current.tahunajar}
                                    onChange={handleInputChange}
                                    errorMessage={errors.tahunajar} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="date"
                                    forInput="projectPlanningBeginDate"
                                    label="Tanggal Rencana Mulai"
                                    isRequired
                                    value={formDataRef.current.projectPlanningBeginDate}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectPlanningBeginDate} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="date"
                                    forInput="projectPlanningEndDate"
                                    label="Tanggal Rencana Berakhir"
                                    isRequired
                                    value={formDataRef.current.projectPlanningEndDate}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectPlanningEndDate} />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <TagInput
                                    label="Projek Tag"
                                    forInput="projectTag"
                                    isRequired
                                    initialTags={tags}
                                    onTagsChange={handleTagsChange}
                                    fetchSuggestions={fetchSuggestions}
                                    errorMessage={errors.projectTag} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="textarea"
                                    forInput="projectNotes"
                                    label="Catatan"
                                    isRequired
                                    value={formDataRef.current.projectNotes}
                                    onChange={handleInputChange}
                                    errorMessage={errors.projectNotes} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="float-end my-4 mx-1">
                    <Button
                        classType="secondary me-2 px-4 py-2"
                        label="BATAL"
                        onClick={() => onChangePage("index")} />
                    <Button
                        classType="primary ms-2 px-4 py-2"
                        type="submit"
                        label="SIMPAN" />
                </div>
            </form>
        </>
    )
}
