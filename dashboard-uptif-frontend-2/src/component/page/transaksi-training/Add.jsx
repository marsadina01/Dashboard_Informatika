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

const listKategori = [
    { Value: "Offline", Text: "Offline" },
    { Value: "Online", Text: "Online" },
    { Value: "Hybrid", Text: "Hybrid" },
]

const listSemester = [
    { Value: "Ganjil", Text: "Ganjil" },
    { Value: "Genap", Text: "Genap" },
]

export default function TrainingTransactionAdd({ onChangePage }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(false);
    const [listCompany, setListCompany] = useState({});
    const [tags, setTags] = useState([]);

    const formDataRef = useRef({
        trainingName: "",
        trainingNotes: "",
        comId: 0,
        trainingDept: "",
        trainingPrice: 0,
        ParticipantQty: 0,
        trainingUinPic: "",
        trainerQty: 0,
        mhsQty: 0,
        trainingPlanningBeginDate: "",
        trainingPlanningEndDate: "",
        trainingTag: "",
        trainingComPic: "",
        trainingComContact: "",
        trainingCategory: "",
        semester: "",
        tahunajar: "",
    })

    const userSchema = object({
        trainingName: string()
            .required("Harus diisi")
            .max(100, "Maksimum 100 karakter."),
        trainingNotes: string()
            .required("Harus diisi"),
        comId: string()
            .required("Harus dipilih"),
        trainingDept: string()
            .required("Harus diisi")
            .max(100, "Maksimum 100 karakter."),
        trainingPrice: number()
            .required("Harus diisi")
            .typeError("Harus berupa angka"),
        ParticipantQty: number()
            .required("Harus diisi")
            .typeError("Harus berupa angka"),
        trainingUinPic: string()
            .required("Harus diisi")
            .max(100, "Maksimum 100 karakter."),
        trainerQty: number()
            .required("Harus diisi")
            .typeError("Harus berupa angka"),
        mhsQty: number()
            .required("Harus diisi")
            .typeError("Harus berupa angka"),
        trainingPlanningBeginDate: string()
            .required("Harus diisi"),
        trainingPlanningEndDate: string()
            .required("Harus diisi"),
        trainingTag: string()
            .required("Harus diisi"),
        trainingComPic: string()
            .required("Harus diisi")
            .max(100, "Maksimum 100 karakter."),
        trainingComContact: string()
            .required("Harus diisi")
            .max(100, "Maksimum 100 karakter."),
        trainingCategory: string()
            .required("Harus dipilih"),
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
            setter({});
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
            const response = await UseFetch(API_LINK + 'MasterTag/getNameTagTraining', { query });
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
        formDataRef.current.trainingTag = newTags.join(";");
    };

    const formatNumberWithCommas = (value) => {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    const parseFormattedNumber = (value) => {
        return value.replace(/,/g, "");
    };
    
    const handleInputChange = async(e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        if (name === "trainingPrice") {
            formattedValue = formatNumberWithCommas(parseFormattedNumber(value));
        }

        // Parsing nilai untuk validasi
        const parsedValue = name === "trainingPrice" ? parseFormattedNumber(value) : value;

        const validationError = await validateInput(name, parsedValue, userSchema);
    
        // Validasi untuk tanggal
        if (name === "trainingPlanningBeginDate" || name === "trainingPlanningEndDate") {
            const beginDateValue = formDataRef.current["trainingPlanningBeginDate"];
            const endDateValue = formDataRef.current["trainingPlanningEndDate"];
    
            let beginDate, endDate;
    
            if (beginDateValue) {
                beginDate = new Date(beginDateValue);
            }
    
            if (endDateValue) {
                endDate = new Date(endDateValue);
            }
    
            if (name === "trainingPlanningBeginDate") {
                beginDate = new Date(value);
            } else if (name === "trainingPlanningEndDate") {
                endDate = new Date(value);
            }
    
            if (beginDate && endDate && endDate < beginDate) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    trainingPlanningEndDate: "Tanggal berakhir tidak boleh kurang dari tanggal mulai",
                }));
                return;
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    trainingPlanningEndDate: null,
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
    
        // Mengatur tags sebagai string dalam formDataRef.current.trainingTag
        formDataRef.current.trainingTag = tagsString;
    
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
                    API_LINK + "TransaksiTraining/CreateTraining",
                    formDataRef.current
                );
    
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal menyimpan data transaksi training"
                    );
                } else {
                    SweetAlert("Sukses", "Data transaksi training berhasil disimpan", "success");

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

    if (isLoading) return <Loading/>

    return(
        <>
            {isError.error && (
                <div className="flex-fill">
                    <Alert type="danger" message={isError.message} />
                </div>
            )}
            <form onSubmit={handleAdd}>
                <div className="card">
                    <div className="card-header bg-primary fw-medium text-white">
                        Tambah Data Transaksi Training
                    </div>
                    <div className="card-body p-4">
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="trainingName"
                                    label="Nama Training"
                                    isRequired
                                    value={formDataRef.current.trainingName}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingName}/>
                            </div>
                            <div className="col-lg-4">
                                <DropDown 
                                    label="Company"
                                    forInput="comId"
                                    isRequired
                                    arrData={listCompany}
                                    onChange={handleInputChange}
                                    errorMessage={errors.comId}/>
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="text"
                                    forInput="trainingDept"
                                    label="Department"
                                    isRequired
                                    value={formDataRef.current.trainingDept}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingDept}/>
                            </div>
                        </div>
                        <div className="row"> 
                            <div className="col-lg-4">
                                <Input 
                                    type="text"
                                    forInput="trainingPrice"
                                    label="Harga"
                                    isRequired
                                    value={formatNumberWithCommas(formDataRef.current.trainingPrice)}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingPrice}/>
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="number"
                                    forInput="ParticipantQty"
                                    label="Jumlah Peserta"
                                    isRequired
                                    value={formDataRef.current.ParticipantQty}
                                    onChange={handleInputChange}
                                    errorMessage={errors.ParticipantQty}/>
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="text"
                                    forInput="trainingUinPic"
                                    label="PIC UPT Informatika"
                                    isRequired
                                    value={formDataRef.current.trainingUinPic}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingUinPic}/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input 
                                    type="number"
                                    forInput="trainerQty"
                                    label="Jumlah Pelatihan"
                                    isRequired
                                    value={formDataRef.current.trainerQty}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainerQty}/>
                            </div>
                            <div className="col-lg-4">
                                    <Input 
                                        type="number"
                                        forInput="mhsQty"
                                        label="Jumlah Mahasiswa Terlibat"
                                        isRequired
                                        value={formDataRef.current.mhsQty}
                                        onChange={handleInputChange}
                                        errorMessage={errors.mhsQty}/>
                                </div>
                            <div className="col-lg-4">
                                <DropDown
                                    forInput="trainingCategory"
                                    label="Kategori"
                                    arrData={listKategori}
                                    isRequired
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingCategory}
                                />
                            </div>
                        </div>
                        <div className="row">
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
                            <div className="col-lg-4">
                                <Input 
                                    type="text"
                                    forInput="tahunajar"
                                    label="Tahun Ajar"
                                    placeholder="XXXX/XXXX"
                                    isRequired
                                    value={formDataRef.current.tahunajar}
                                    onChange={handleInputChange}
                                    errorMessage={errors.tahunajar}/>
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="text"
                                    forInput="trainingComPic"
                                    label="PIC Company"
                                    isRequired
                                    value={formDataRef.current.trainingComPic}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingComPic}/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input 
                                    type="text"
                                    forInput="trainingComContact"
                                    label="Kontak Company"
                                    isRequired
                                    value={formDataRef.current.trainingComContact}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingComContact}/>
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="date"
                                    forInput="trainingPlanningBeginDate"
                                    label="Tanggal Rencana Mulai"
                                    isRequired
                                    value={formDataRef.current.trainingPlanningBeginDate}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingPlanningBeginDate}/>
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="date"
                                    forInput="trainingPlanningEndDate"
                                    label="Tanggal Rencana Berakhir"
                                    isRequired
                                    value={formDataRef.current.trainingPlanningEndDate}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingPlanningEndDate}/>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <TagInput
                                    label="Training Tag"
                                    forInput="trainingTag"
                                    isRequired
                                    initialTags={tags}
                                    onTagsChange={handleTagsChange}
                                    fetchSuggestions={fetchSuggestions}
                                    errorMessage={errors.trainingTag} />
                            </div>
                            <div className="col-lg-4">
                                <Input 
                                    type="textarea"
                                    forInput="trainingNotes"
                                    label="Catatan"
                                    isRequired
                                    value={formDataRef.current.trainingNotes}
                                    onChange={handleInputChange}
                                    errorMessage={errors.trainingNotes}/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="float-end my-4 mx-1">
                    <Button 
                        classType="secondary me-2 px-4 py-2"
                        label="BATAL"
                        onClick={() => onChangePage("index")}/>
                    <Button
                        classType="primary ms-2 px-4 py-2"
                        type="submit"
                        label="SIMPAN"/>
                </div>
            </form>
        </>
    )
}
