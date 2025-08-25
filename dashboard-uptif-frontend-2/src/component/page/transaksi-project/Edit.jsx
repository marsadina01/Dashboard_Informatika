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
];

const listSemester = [
    { Value: "Ganjil", Text: "Ganjil" },
    { Value: "Genap", Text: "Genap" },
]

export default function ProjectTransactionEdit({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [listCompany, setListCompany] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState("");
    const [currentStatus, setCurrentStatus] = useState("");
    const [isInputDisabled, setIsInputDisabled] = useState(false);
    const [tags, setTags] = useState([]);

    const formDataRef = useRef({
        idProjek: "",
        namaProjek: "",
        catatanProjek: "",
        company: 0,
        departemenProjek: "",
        harga: 0,
        jumlahApp: 0,
        picUPT: "",
        jumlahPicUPT: 0,
        mhsQty: 0,
        tanggalRencanaMulai: "",
        tanggalRencanaBerakhir: "",
        tagProjek: "",
        picCompany: "",
        kontakPicCompany: "",
        kategoriProjek: "",
        semester: "",
        tahunAjar: "",
        spkNumber: "",
        poNumber: "",
    });

    const userSchema = object({
        idProjek: string(),
        namaProjek: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        catatanProjek: string()
            .required("Harus diisi"),
        company: string()
            .required("Harus dipilih"),
        departemenProjek: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        harga: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        jumlahApp: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        picUPT: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        jumlahPicUPT: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        mhsQty: number()
            .typeError("Harus berupa angka")
            .required("Harus diisi"),
        tanggalRencanaMulai: string()
            .required("Harus diisi"),
        tanggalRencanaBerakhir: string()
            .required("Harus diisi"),
        tagProjek: string()
            .required("Harus diisi"),
        picCompany: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        kontakPicCompany: string()
            .max(100, "Maksimum 100 karakter.")
            .required("Harus diisi"),
        kategoriProjek: string()
            .required("Harus dipilih"),
        semester: string()
            .required("Harus diisi"),
        tahunAjar: string()
            .required("Harus diisi")
            .matches(/^\d{4}\/\d{4}$/, "Format tahun ajar harus seperti ini: 2022/2023"),
        spkNumber: string()
            .max(10, "Maksimum 10 karakter."),
        poNumber: string()
            .max(10, "Maksimal 10 karakter.")
    });

    const fetchDataWithRetry = async (url, params, retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post(url, params);
                if (response.data != 0) {
                    return response.data;
                }
            } catch (error) {
                console.error(`Error fetching data from ${url}:`, error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    };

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
            setter([]);
        }
    };

    //mengambil daftar company
    useEffect(() => {
        setIsLoading(true);

        fetchDataByEndpointAndParams(
            API_LINK + "MasterCompany/getListCompany", 
            {}, 
            (data) => {
                setListCompany(data);
                if (formDataRef.current.company) {
                    const selected = data.find(company => company.Value === formDataRef.current.company);
                    if (selected) {
                        setSelectedCompany(selected.Value);
                    }
                }
            },
            "Terjadi kesalahan: Gagal mengambil daftar company."
        );
    }, []);  

    // Mengonversi timestamp Unix menjadi format "yyyy-MM-dd"
    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            setIsError({ error: false, message: "" });
            setIsLoading(true);

            try {
                const projectData = await fetchDataWithRetry("http://localhost:5255/api/TransaksiProjek/getProjectById", {
                    id: withID
                });
                const status = await fetchDataWithRetry("http://localhost:5255/api/TransaksiProjek/GetStatus", {
                    id: withID
                });

                if (isMounted) {
                    if (projectData) {
                        projectData[0].tanggalRencanaMulai = formatDate(projectData[0].tanggalRencanaMulai);
                        projectData[0].tanggalRencanaBerakhir = formatDate(projectData[0].tanggalRencanaBerakhir);

                        formDataRef.current = { ...formDataRef.current, ...projectData[0] };

                        setSelectedCompany(projectData[0].company);
                        setTags(projectData[0].tagProjek.split(";"));

                    } else {
                        console.error("Project response data is undefined atau null");
                    }

                    if (status) {
                        setCurrentStatus(status[0].status);
                    } else {
                        console.error("status response data is undefined atau null");
                    }
                }
            } catch (error) {
                if (isMounted) {
                    setIsError({ error: true, message: error.message });
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, []);

    // Update isInputDisabled when currentStatus changes
    useEffect(() => {
        if (currentStatus === "On Progress") {
            setIsInputDisabled(true);
        } else {
            setIsInputDisabled(false);
        }
    }, [currentStatus]);

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        let formattedValue = value;
        let parsedValue = value;
    
        // Validation
        const validationError = await validateInput(name, parsedValue, userSchema);
    
        // Additional validation for dates
        if (name === "tanggalRencanaMulai" || name === "tanggalRencanaBerakhir") {
            const beginDateValue = formDataRef.current["tanggalRencanaMulai"];
            const endDateValue = formDataRef.current["tanggalRencanaBerakhir"];
    
            let beginDate, endDate;
    
            if (beginDateValue) {
                beginDate = new Date(beginDateValue);
            }
    
            if (endDateValue) {
                endDate = new Date(endDateValue);
            }
    
            if (name === "tanggalRencanaMulai") {
                beginDate = new Date(value);
            } else if (name === "tanggalRencanaBerakhir") {
                endDate = new Date(value);
            }
    
            if (beginDate && endDate && endDate < beginDate) {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    tanggalRencanaBerakhir: "Tanggal berakhir tidak boleh kurang dari tanggal mulai",
                }));
                return;
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    tanggalRencanaBerakhir: null,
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
        formDataRef.current.tagProjek = newTags.join(";");
    };

    const handleAdd = async (e) => {
        e.preventDefault();
    
        // Menggabungkan tags menjadi string dengan pemisah ";"
        const tagsString = tags.join(";");
    
        console.log('Submitted tags:', tagsString);
        console.log(formDataRef.current);
    
        // Mengatur tags sebagai string dalam formDataRef.current.projectTag
        formDataRef.current.tagProjek = tagsString;
    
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
                    API_LINK + "TransaksiProjek/editProject",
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
                        Ubah Data Transaksi Projek
                    </div>
                    <div className="card-body p-4">
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="namaProjek"
                                    label="Nama Projek"
                                    isRequired
                                    value={formDataRef.current.namaProjek}
                                    onChange={handleInputChange}
                                    errorMessage={errors.namaProjek}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <DropDown
                                    label="Company"
                                    forInput="company"
                                    isRequired
                                    arrData={listCompany}
                                    value={selectedCompany}
                                    onChange={(e) => {
                                        setSelectedCompany(e.target.value);
                                        handleInputChange(e);
                                    }}
                                    errorMessage={errors.company}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="spkNumber"
                                    label="SPK Number"
                                    value={formDataRef.current.spkNumber}
                                    onChange={handleInputChange}
                                    errorMessage={errors.spkNumber}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="poNumber"
                                    label="PO Number"
                                    value={formDataRef.current.poNumber}
                                    onChange={handleInputChange}
                                    errorMessage={errors.poNumber}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="departemenProjek"
                                    label="Departemen"
                                    isRequired
                                    value={formDataRef.current.departemenProjek}
                                    onChange={handleInputChange}
                                    errorMessage={errors.departemenProjek}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="harga"
                                    label="Harga"
                                    isRequired
                                    value={formDataRef.current.harga} // Use formatted value
                                    onChange={handleInputChange}
                                    errorMessage={errors.harga}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="number"
                                    forInput="jumlahApp"
                                    label="Jumlah Aplikasi"
                                    isRequired
                                    value={formDataRef.current.jumlahApp}
                                    onChange={handleInputChange}
                                    errorMessage={errors.jumlahApp}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="number"
                                    forInput="mhsQty"
                                    label="Jumlah Mahasiswa Terlibat"
                                    isRequired
                                    value={formDataRef.current.mhsQty}
                                    onChange={handleInputChange}
                                    errorMessage={errors.mhsQty}
                                    isDisabled={isInputDisabled} />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="picUPT"
                                    label="PIC UPT Informatika"
                                    isRequired
                                    value={formDataRef.current.picUPT}
                                    onChange={handleInputChange}
                                    errorMessage={errors.picUPT}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="number"
                                    forInput="jumlahPicUPT"
                                    label="Jumlah PIC UPT Informatika"
                                    isRequired
                                    value={formDataRef.current.jumlahPicUPT}
                                    onChange={handleInputChange}
                                    errorMessage={errors.jumlahPicUPT}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="picCompany"
                                    label="PIC Company"
                                    isRequired
                                    value={formDataRef.current.picCompany}
                                    onChange={handleInputChange}
                                    errorMessage={errors.picCompany}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="kontakPicCompany"
                                    label="Kontak Company"
                                    isRequired
                                    value={formDataRef.current.kontakPicCompany}
                                    onChange={handleInputChange}
                                    errorMessage={errors.kontakPicCompany}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <DropDown
                                    forInput="kategoriProjek"
                                    label="Kategori"
                                    arrData={listKategori}
                                    value={formDataRef.current.kategoriProjek}
                                    isRequired
                                    onChange={handleInputChange}
                                    errorMessage={errors.kategoriProjek}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <DropDown
                                    forInput="semester"
                                    label="Semester"
                                    arrData={listSemester}
                                    value={formDataRef.current.semester}
                                    isRequired
                                    onChange={handleInputChange}
                                    errorMessage={errors.semester}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="tahunAjar"
                                    label="Tahun Ajar"
                                    placeholder="XXXX/XXXX"
                                    isRequired
                                    value={formDataRef.current.tahunAjar}
                                    onChange={handleInputChange}
                                    errorMessage={errors.tahunAjar}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="date"
                                    forInput="tanggalRencanaMulai"
                                    label="Tanggal Rencana Mulai"
                                    isRequired
                                    value={formDataRef.current.tanggalRencanaMulai}
                                    onChange={handleInputChange}
                                    errorMessage={errors.tanggalRencanaMulai}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="date"
                                    forInput="tanggalRencanaBerakhir"
                                    label="Tanggal Rencana Berakhir"
                                    isRequired
                                    value={formDataRef.current.tanggalRencanaBerakhir}
                                    onChange={handleInputChange}
                                    errorMessage={errors.tanggalRencanaBerakhir}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <TagInput
                                    label="Tag Projek"
                                    name="tagProjek"
                                    isRequired
                                    initialTags={tags}
                                    onTagsChange={handleTagsChange}
                                    fetchSuggestions={fetchSuggestions}
                                    error={errors.tagProjek}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="textarea"
                                    forInput="catatanProjek"
                                    label="Catatan"
                                    isRequired
                                    value={formDataRef.current.catatanProjek}
                                    onChange={handleInputChange}
                                    errorMessage={errors.catatanProjek}
                                    isDisabled={isInputDisabled}
                                />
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
    );
}
