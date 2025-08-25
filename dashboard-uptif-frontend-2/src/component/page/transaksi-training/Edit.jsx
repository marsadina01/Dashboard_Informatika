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
  { Value: "Offline", Text: "Offline" },
  { Value: "Online", Text: "Online" },
  { Value: "Hybrid", Text: "Hybrid" },
];

const listSemester = [
    { Value: "Ganjil", Text: "Ganjil" },
    { Value: "Genap", Text: "Genap" },
]

export default function TrainingTransactionEdit({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [listCompany, setListCompany] = useState([]);
    const [selectedCompany, setSelectedCompany] = useState("");
    const [currentStatus, setCurrentStatus] = useState("");
    const [isInputDisabled, setIsInputDisabled] = useState(false);
    const [tags, setTags] = useState([]);

    const formDataRef = useRef({
      idTraining: "",
      namaTraining: "",
      catatanTraining: "",
      company: 0,
      departemenTraining: "",
      harga: 0,
      jumlahPeserta: 0,
      picUPT: "",
      jumlahPicUPT: 0,
      jumlahMahasiswa: 0,
      tanggalRencanaMulai: "",
      tanggalRencanaBerakhir: "",
      tagTraining: "",
      picCompany: "",
      kontakPicCompany: "",
      kategoriTraining: "",
      semester: "",
      tahunajar: "",
      spknumber: "",
      ponumber: "",
    });

    const userSchema = object({
      idTraining: string(),
      namaTraining: string()
          .required("Harus diisi")
          .max(100, "Maksimum 100 karakter."),
      catatanTraining: string()
          .required("Harus diisi"),
      company: string()
          .required("Harus dipilih"),
      departemenTraining: string()
          .required("Harus diisi"),
      harga: number()
          .required("Harus diisi")
          .typeError("Harus berupa angka"),
      jumlahPeserta: number()
          .required("Harus diisi")
          .typeError("Harus berupa angka"),
      picUPT: string()
          .required("Harus diisi")
          .max(100, "Maksimum 100 karakter."),
      jumlahPicUPT: number()
          .required("Harus diisi")
          .typeError("Harus berupa angka"),
      jumlahMahasiswa: number()
          .required("Harus diisi")
          .typeError("Harus berupa angka"),
      tanggalRencanaMulai: string()
          .required("Harus diisi"),
      tanggalRencanaBerakhir: string()
          .required("Harus diisi"),
      tagTraining: string()
          .required("Harus diisi"),
      picCompany: string()
          .required("Harus diisi")
          .max(100, "Maksimum 100 karakter."),
      kontakPicCompany: string()
          .required("Harus diisi")
          .max(100, "Maksimum 100 karakter."),
      kategoriTraining: string()
          .required("Harus dipilih"),
      semester: string()
          .required("Harus diisi"),
      tahunajar: string()
          .required("Harus diisi")
          .matches(/^\d{4}\/\d{4}$/, "Format tahun ajar harus seperti ini: 2022/2023"),
      spknumber: string()
          .max(10, "Maksimum 10 karakter."),
      ponumber: string()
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

    const formatNumberWithCommas = (value) => {
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    const parseFormattedNumber = (value) => {
        return value.replace(/,/g, "");
    };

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
                const trainingData = await fetchDataWithRetry("http://localhost:5255/api/TransaksiTraining/getTrainingById", {
                    id: withID
                });
                const status = await fetchDataWithRetry("http://localhost:5255/api/TransaksiTraining/GetStatus", {
                    id: withID
                });

                if (isMounted) {
                    if (trainingData) {
                        trainingData[0].tanggalRencanaMulai = formatDate(trainingData[0].tanggalRencanaMulai);
                        trainingData[0].tanggalRencanaBerakhir = formatDate(trainingData[0].tanggalRencanaBerakhir);

                        formDataRef.current = { ...formDataRef.current, ...trainingData[0] };

                        setSelectedCompany(trainingData[0].company);
                        setTags(trainingData[0].tagTraining.split(";"));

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
    
        // if (name === "harga") {
        //     // Remove commas for parsing
        //     parsedValue = parseFormattedNumber(value);
        //     // Format number with commas for display
        //     formattedValue = formatNumberWithCommas(parsedValue);
        // }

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
        formDataRef.current.tagTraining = newTags.join(";");
    };

    const handleAdd = async (e) => {
        e.preventDefault();
    
        // Menggabungkan tags menjadi string dengan pemisah ";"
        const tagsString = tags.join(";");
    
        console.log('Submitted tags:', tagsString);
        console.log(formDataRef.current);
    
        // Mengatur tags sebagai string dalam formDataRef.current.projectTag
        formDataRef.current.tagTraining = tagsString;
    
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
                    API_LINK + "TransaksiTraining/editTraining",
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
                        Ubah Data Transaksi Training
                    </div>
                    <div className="card-body p-4">
                        <div className="row">
                            <div className="col-lg-4">
                              <Input
                                type="text"
                                forInput="namaTraining"
                                label="Nama Training"
                                isRequired
                                value={formDataRef.current.namaTraining}
                                onChange={handleInputChange}
                                errorMessage={errors.namaTraining}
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
                                    forInput="spknumber"
                                    label="SPK Number"
                                    isRequired
                                    value={formDataRef.current.spknumber}
                                    onChange={handleInputChange}
                                    errorMessage={errors.spknumber}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="ponumber"
                                    label="PO Number"
                                    isRequired
                                    value={formDataRef.current.ponumber}
                                    onChange={handleInputChange}
                                    errorMessage={errors.ponumber}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="departemenTraining"
                                    label="Departemen"
                                    isRequired
                                    value={formDataRef.current.departemenTraining}
                                    onChange={handleInputChange}
                                    errorMessage={errors.departemenTraining}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="harga"
                                    label="Harga"
                                    isRequired
                                    value={formDataRef.current.harga} // No commas here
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
                                    forInput="jumlahPeserta"
                                    label="Jumlah Peserta"
                                    isRequired
                                    value={formDataRef.current.jumlahPeserta}
                                    onChange={handleInputChange}
                                    errorMessage={errors.jumlahPeserta}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                            <div className="col-lg-4">
                                <Input
                                    type="text"
                                    forInput="jumlahMahasiswa"
                                    label="PIC UPT Informatika"
                                    isRequired
                                    value={formDataRef.current.jumlahMahasiswa}
                                    onChange={handleInputChange}
                                    errorMessage={errors.jumlahMahasiswa}
                                    isDisabled={isInputDisabled}
                                />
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
                                <DropDown
                                    forInput="kategoriTraining"
                                    label="Kategori"
                                    arrData={listKategori}
                                    value={formDataRef.current.kategoriTraining}
                                    isRequired
                                    onChange={handleInputChange}
                                    errorMessage={errors.kategoriTraining}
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
                                    errorMessage={errors.tahunajar}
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
                                    label="Tag Training"
                                    name="tagTraining"
                                    isRequired
                                    initialTags={tags}
                                    onTagsChange={handleTagsChange}
                                    fetchSuggestions={fetchSuggestions}
                                    error={errors.tagTraining}
                                    isDisabled={isInputDisabled}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-4">
                                <Input
                                    type="textarea"
                                    forInput="catatanTraining"
                                    label="Catatan"
                                    isRequired
                                    value={formDataRef.current.catatanTraining}
                                    onChange={handleInputChange}
                                    errorMessage={errors.catatanTraining}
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
