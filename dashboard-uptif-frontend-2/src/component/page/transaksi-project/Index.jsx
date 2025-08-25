import { useEffect, useRef, useState } from "react";
import { PAGE_SIZE, API_LINK } from "../../util/Constants";
import { validateAllInputs, validateInput } from "../../util/ValidateForm";
import SweetAlert from "../../util/SweetAlert";
import UseFetch from "../../util/UseFetch";
import UploadFile from "../../util/UploadFile";
import Button from "../../part/Button";
import Input from "../../part/Input";
import Table from "../../part/Table";
import FileUpload from "../../part/FileUpload";
import Paging from "../../part/Paging";
import Filter from "../../part/Filter";
import DropDown from "../../part/Dropdown";
import Alert from "../../part/Alert";
import Loading from "../../part/Loading";
import Modal from "../../part/Modal";
import { object, string } from "yup";
import axios from "axios";

const inisialisasiData = [
    {
        Key: null,
        No: null,
        "Nama Projek": null,
        Departemen: null, 
        "Nama Company": null,
        Kategori: null,
        Status: null,
        Count: 0,
    },
];

const dataFilterSort = [
    { Value: "[Nama Projek] asc", Text: "Nama Projek [↑]"},
    { Value: "[Nama Projek] desc", Text: "Nama Projek [↓]",},
    { Value: "[Nama Company] asc", Text: "Nama Company [↑]"},
    { Value: "[Nama Company] desc", Text: "Nama Company [↓]",},
    { Value: "[Departemen] asc", Text: "Departemen [↑]" },
    { Value: "[Departemen] desc", Text: "Departemen [↓]" },
    { Value: "[Kategori] asc", Text: "Kategori [↑]" },
    { Value: "[Kategori] desc", Text: "Kategori [↓]" },
];

const dataFilterStatus = [
    { Value: "On Prospect", Text: "On Prospect" },
    { Value: "Quotation", Text: "Quotation"},
    { Value: "PO", Text: "PO"},
    { Value: "On Progress", Text: "On Progress"},
    { Value: "Done", Text: "Done"},
    { Value: "Cancel", Text: "Cancel"},
    { Value: "Failed", Text: "Failed"},
];

const listFinalStatus = [
    { Value: "On Track", Text: "On Track" },
    { Value: "Overdue", Text: "Overdue" },
]

export default function ProjectTransactionIndex({ onChangePage }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [currentProjectId, setCurrentProjectId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeliveryOTDisabled, setIsDeliveryOTDisabled] = useState(false);
    const [currentData, setCurrentData] = useState(inisialisasiData);
    const [currentFilter, setCurrentFilter] = useState({
        page: 1,
        query: "",
        sort: "[Nama Projek] asc",
        status: "",
    });

    const formUploadQuotationRef = useRef({
        idProjek: "",
        berkasQuotation: "",
    });

    const formUploadPORef = useRef({
        idProjek: "",
        berkasPO: "",
    });

    const formDataRef = useRef({
        idProjek: "",
        persentaseGagal: "",
        finalStatus: "",
        jumlahApp: "",
        deliveryOT: "",
    });

    const fileQuotation = useRef(null);
    const filePO = useRef(null);

    const userSchema = object({
        idProjek: string(),
        berkasQuotation: string(),
    });

    const userSchema2 = object({
        idProjek: string(),
        berkasPO: string(),
    });

    const userSchema3 = object({
        idProjek: string(),
        persentaseGagal: string()
            .required("harus diisi")
            .matches(/^[0-9]+$/, "harus berupa angka"),
        finalStatus: string()
            .required("harus dipilih"),
        jumlahApp: string(),
        deliveryOT: string()
            .required("harus diisi"),
    });
    
    useEffect(() => {
        if (!isModalOpen) return; // Jika modal tidak terbuka, hentikan useEffect

        const fetchData = async () => {
            setIsLoading(true);
            setIsError((prevError) => ({ ...prevError, error: false }));

            try {
                const data = await UseFetch(
                    API_LINK + "TransaksiProjek/GetQuantityApp",
                    { id: currentProjectId }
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
    }, [isModalOpen, currentProjectId]);

    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        const validationError = await validateInput(name, value, userSchema3);
    
        // Update the form data with the new value
        formDataRef.current[name] = value;
    
        // Handle specific logic for finalStatus
        if (name === "finalStatus") {
            if (value === "On Track") {
                formDataRef.current["deliveryOT"] = formDataRef.current["jumlahApp"];
                setIsDeliveryOTDisabled(true);
                document.getElementById("divDeliveryOT").classList.remove("visually-hidden");
            } else {
                formDataRef.current["deliveryOT"] = "";
                setIsDeliveryOTDisabled(false);
                document.getElementById("divDeliveryOT").classList.remove("visually-hidden");
            }
        }
    
        // Handle specific logic for deliveryOT
        if (name === "deliveryOT") {
            const intValue = parseInt(value, 10);
            const jumlahAppValue = parseInt(formDataRef.current["jumlahApp"], 10);
    
            if (!isNaN(intValue) && !isNaN(jumlahAppValue)) {
                if (intValue > jumlahAppValue) {
                    setErrors((prevErrors) => ({
                        ...prevErrors,
                        [name]: "Tidak boleh melebihi jumlah aplikasi",
                    }));
                } else {
                    setErrors((prevErrors) => ({
                        ...prevErrors,
                        [name]: "",
                    }));
                }
            }
        }
    
        // Set validation errors from the schema validation
        setErrors((prevErrors) => ({
            ...prevErrors,
            [validationError.name]: validationError.error,
        }));
    };   

    const handleFileChange = async (ref, extAllowed) => {
        const { name, value } = ref.current;
        const file = ref.current.files[0];
        const fileName = file.name;
        const fileSize = file.size;
        const fileExt = fileName.split(".").pop().toLowerCase();
        const validationError = await validateInput(name, value, userSchema);
        let error = "";
    
        if (fileSize / 1024576 > 10) error = "berkas terlalu besar";
        else if (!extAllowed.split(",").includes(fileExt))
          error = "format berkas tidak valid";
    
        if (error) ref.current.value = "";
    
        setErrors((prevErrors) => ({
          ...prevErrors,
          [validationError.name]: error,
        }));
    };

    const handleFileChange2 = async (ref, extAllowed) => {
        const { name, value } = ref.current;
        const file = ref.current.files[0];
        const fileName = file.name;
        const fileSize = file.size;
        const fileExt = fileName.split(".").pop().toLowerCase();
        const validationError = await validateInput(name, value, userSchema2);
        let error = "";
    
        if (fileSize / 1024576 > 10) error = "berkas terlalu besar";
        else if (!extAllowed.split(",").includes(fileExt))
          error = "format berkas tidak valid";
    
        if (error) ref.current.value = "";
    
        setErrors((prevErrors) => ({
          ...prevErrors,
          [validationError.name]: error,
        }));
    };

    const searchQuery = useRef();
    const searchFilterSort = useRef();
    const searchFilterStatus = useRef();

    const quotationModalRef = useRef();
    const POmodalRef = useRef();
    const doneModalRef = useRef();

    function handleOpenQuotationModal(id) {
        setCurrentProjectId(id);
        quotationModalRef.current.open();
    }

    function handleOpenPOModal(id) {
        setCurrentProjectId(id);
        POmodalRef.current.open();
    }

    function handleOpenDoneModal(id) {
        setCurrentProjectId(id);
        setIsModalOpen(true); // Set modal open status to true
        doneModalRef.current.open(); // Assuming this opens the modal
    }

    function handleSetCurrentPage(newCurrentPage) {
        setIsLoading(true);
        setCurrentFilter((prevFilter) => {
            return {
                ...prevFilter,
                page: newCurrentPage,
            };
        });
    }

    function handleSearch() {
        setIsLoading(true);
        setCurrentFilter((prevFilter) => {
            return {
                ...prevFilter,
                page: 1,
                query: searchQuery.current.value,
                sort: searchFilterSort.current.value,
                status: searchFilterStatus.current.value,
            };
        });
    }

    function handleSetStatusCancel(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin membatalkan projek ini?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiProjek/cancelProject", {
                    idProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) setIsError(true);
                    else {
                      SweetAlert(
                        "Sukses",
                        "Status data projek berhasil diubah menjadi " + data[0].Status,
                        "success"
                      );
                      handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoading(false));
            }
        });
    }

    function handleSetStatusFailed(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin bahwa projek ini gagal?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiProjek/setStatusFailed", {
                    idProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) setIsError(true);
                    else {
                      SweetAlert(
                        "Sukses",
                        "Status data projek berhasil diubah menjadi " + data[0].Status,
                        "success"
                      );
                      handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoading(false));
            }
        });
    }

    function handleSetStatusProgress(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status projek ini menjadi on progress?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiProjek/setStatusOnProgress", {
                    idProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) setIsError(true);
                    else {
                        SweetAlert(
                            "Sukses",
                            "Status data projek berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoading(false));
            }
        });
    }

    function handleSetStatusDone(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status projek ini menjadi selesai?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiProjek/setStatusProgressDone", {
                    idProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data projek berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoading(false));
            }
        });
    }

    useEffect(() => {
        let isMounted = true;
    
        const fetchData_rightBar = async () => {
            setIsLoading(true);
            try {
                const data = await fetchDataWithRetry_rightBar();
                
                if (isMounted) {
                    if (data) {
                        const formattedData = data.map((value) => {
                            let actions = [];
                            if (value.Status === "On Prospect") {
                                actions = ["Cancel", "Detail", "Edit", "Sent"];
                            } else if (value.Status === "Quotation") {
                                actions = ["Failed", "Edit", "PO"];
                            } else if (value.Status === "PO") {
                                actions = [  "Detail", "Edit", "On Progress"];
                            } else if (value.Status === "On Progress") {
                                actions = ["Detail", "Edit", "Final"];
                            } else if (value.Status === "Done") {
                                actions = ["Detail", "EditDone"];
                            } else {
                                actions = ["Detail"];
                            }
                            return {
                                ...value,
                                Aksi: actions,
                                Alignment: ["left", "left", "left", "left", "left", "left", "left"]
                            };
                        });
                        setCurrentData(formattedData);
                    } else {
                        console.error("Response data is undefined or null");
                    }
                }
            } catch (error) {
                if (isMounted) {
                    setIsError(true);
                    console.error("Fetch error:", error);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };
    
        const fetchDataWithRetry_rightBar = async (retries = 10, delay = 5000) => {
            for (let i = 0; i < retries; i++) {
                try {
                    const response = await axios.post("http://localhost:5255/api/TransaksiProjek/getAllProject", currentFilter);
                    console.log("progress = " , response)
                    if (response.data != 0) {
                        return response.data;
                    }
                } catch (error) {
                    console.error("Error fetching progres data:", error);
                    if (i < retries - 1) {
                        await new Promise(resolve => setTimeout(resolve, delay));
                    } else {
                        throw error;
                    }
                }
            }
        };
        fetchData_rightBar();
    
        return () => {
            isMounted = false; 
        };

    }, [currentFilter]);

    const handleSaveQuotation = async () => {
        const validationErrors = await validateAllInputs(
            formUploadQuotationRef.current,
            userSchema,
            setErrors
        );
    
        if (Object.values(validationErrors).every((error) => !error)) {
            setIsLoading(true);
            setIsError(false);
            setErrors({});
    
            const uploadPromises = [];
    
            if (fileQuotation.current.files.length > 0) {
                uploadPromises.push(
                    UploadFile(fileQuotation.current).then(
                        (data) => (formUploadQuotationRef.current["berkasQuotation"] = data.Hasil)
                    )
                );
            }
    
            try {
                await Promise.all(uploadPromises);
    
                const data = await UseFetch(API_LINK + "TransaksiProjek/setStatusQuotation", {
                    idProjek: currentProjectId,
                    berkasQuotation: formUploadQuotationRef.current["berkasQuotation"],
                });
    
                if (data === "ERROR" || data.length === 0) {
                    setIsError(true);
                } else {
                    SweetAlert(
                        "Sukses",
                        "File berhasil diunggah. Status data projek berhasil diubah menjadi " + data[0].Status,
                        "success"
                    );
                    quotationModalRef.current.close();
                    handleSetCurrentPage(currentFilter.page);
                }
            } catch (error) {
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        }
    }; 
    
    const handleSavePO = async () => {
        const validationErrors = await validateAllInputs(
            formUploadPORef.current,
            userSchema2,
            setErrors
        );
    
        if (Object.values(validationErrors).every((error) => !error)) {
            setIsLoading(true);
            setIsError(false);
            setErrors({});
    
            const uploadPromises = [];
    
            if (filePO.current.files.length > 0) {
                uploadPromises.push(
                    UploadFile(filePO.current).then(
                        (data) => (formUploadPORef.current["berkasPO"] = data.Hasil)
                    )
                );
            }
    
            try {
                await Promise.all(uploadPromises);
    
                const data = await UseFetch(API_LINK + "TransaksiProjek/setStatusPO", {
                    idProjek: currentProjectId,
                    berkasPO: formUploadPORef.current["berkasPO"],
                });
    
                if (data === "ERROR" || data.length === 0) {
                    setIsError(true);
                } else {
                    SweetAlert(
                        "Sukses",
                        "File berhasil diunggah. Status data projek berhasil diubah menjadi " + data[0].Status,
                        "success"
                    );
                    POmodalRef.current.close();
                    handleSetCurrentPage(currentFilter.page);
                }
            } catch (error) {
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        }
    };
    
    const handleSaveDone = async () => {
        // Validasi semua input sesuai dengan userSchema3
        const validationErrors = await validateAllInputs(formDataRef.current, userSchema3, setErrors);
    
        // Ambil nilai deliveryOT dan jumlahApp dari formDataRef
        const deliveryOTValue = parseInt(formDataRef.current["deliveryOT"], 10);
        const jumlahAppValue = parseInt(formDataRef.current["jumlahApp"], 10);
    
        // Validasi tambahan untuk memastikan deliveryOT tidak melebihi jumlahApp
        if (isNaN(deliveryOTValue) || isNaN(jumlahAppValue) || deliveryOTValue > jumlahAppValue) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                deliveryOT: "Tidak boleh melebihi jumlah aplikasi",
            }));
            return;
        }
    
        // Jika semua validasi berhasil, lanjutkan menyimpan data
        if (Object.values(validationErrors).every((error) => !error)) {
            setIsLoading(true);
            setIsError(false);
            setErrors({});
    
            try {
                const data = await UseFetch(API_LINK + "TransaksiProjek/editProjectDone", {
                    idProjek: currentProjectId,
                    persentaseGagal: formDataRef.current["persentaseGagal"],
                    finalStatus: formDataRef.current["finalStatus"],
                    deliveryOT: formDataRef.current["deliveryOT"],
                });
    
                if (data === "ERROR" || data.length === 0) {
                    setIsError(true);
                } else {
                    SweetAlert("Sukses", "Data projek berhasil diperbarui", "success");
                    onChangePage("detail", currentProjectId);
                }
            } catch (error) {
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        }
    };
    
    if (isLoading) return (<Loading />)

    return (
        <>
            <div className="d-flex flex-column">
                {isError && (
                    <div className="flex-fill">
                        <Alert
                            type="warning"
                            message="Terjadi kesalahan: Gagal mengambil data transaksi projek." />
                    </div>
                )}
                <Modal title="Unggah File Quotation" ref={quotationModalRef} size="medium" Button1={
                    <Button 
                        type="button"
                        classType="primary"
                        label="Simpan"
                        onClick={handleSaveQuotation}
                    />
                }>
                    <div>
                        <form>
                            <FileUpload 
                                forInput="berkasQuotation"
                                label="Berkas Quotation (.jpg, .png, .pdf, .zip)"
                                formatFile=".jpg,.png,.pdf,.zip"
                                ref={fileQuotation}
                                onChange={() =>
                                    handleFileChange(
                                        fileQuotation,
                                        "jpg,png,pdf,zip"
                                    )
                                }
                                errorMessage={errors.berkasQuotation}
                            />
                            
                        </form>
                    </div>
                </Modal>
                <Modal title="Unggah File Purchase Order" ref={POmodalRef} size="medium" Button1={
                    <Button 
                                type="button"
                                classType="primary"
                                label="Simpan"
                                onClick={handleSavePO}
                            />
                }>
                    <div>
                        <form>
                            <FileUpload 
                                forInput="berkasPO"
                                label="Berkas Purchase Order (.jpg, .png, .pdf, .zip)"
                                formatFile=".jpg,.png,.pdf,.zip"
                                ref={filePO}
                                onChange={() =>
                                    handleFileChange2(
                                        filePO,
                                        "jpg,png,pdf,zip"
                                    )
                                }
                                errorMessage={errors.berkasPO}
                            />
                            
                        </form>
                    </div>
                </Modal>
                <Modal title="Data Projek Selesai" ref={doneModalRef} size="medium" Button1={
                    <Button 
                        type="button"
                        classType="primary"
                                label="Simpan"
                        onClick={handleSaveDone}
                    />
                }>
                    <div>
                        <form>
                            <Input
                                type="number"
                                forInput="persentaseGagal"
                                label="Persentase Ditolak (%)"
                                isRequired
                                value={formDataRef.current.persentaseGagal}
                                onChange={handleInputChange}
                                errorMessage={errors.persentaseGagal}
                            />
                            <DropDown
                                label="Final Status"
                                forInput="finalStatus"
                                isRequired
                                arrData={listFinalStatus}
                                value={formDataRef.current.finalStatus}
                                onChange={handleInputChange}
                                errorMessage={errors.finalStatus}
                            />
                            <div className="visually-hidden" id="divDeliveryOT">
                                <Input
                                    type="number"
                                    forInput="deliveryOT"
                                    label="Delivery On Time"
                                    isRequired
                                    value={formDataRef.current.deliveryOT}
                                    onChange={handleInputChange}
                                    errorMessage={errors.deliveryOT}
                                    isDisabled={isDeliveryOTDisabled}
                                />
                            </div>
                        </form>
                    </div>
                </Modal>
                <div className="flex-fill">
                    <div className="input-group">
                        <Button
                            iconName="add"
                            classType="success"
                            label="Tambah"
                            onClick={() => onChangePage("add")} />
                        <Input
                            ref={searchQuery}
                            forInput="pencarianProjek"
                            placeholder="Cari" />
                        <Button
                            iconName="search"
                            classType="primary px-4"
                            title="Cari"
                            onClick={handleSearch} />
                        <Filter>
                            <DropDown
                                ref={searchFilterSort}
                                forInput="ddUrut"
                                label="Urut Berdasarkan"
                                type="none"
                                arrData={dataFilterSort}
                                defaultValue="[Name Project] asc"/>
                            <DropDown
                                ref={searchFilterStatus}
                                forInput="ddStatus"
                                label="Status"
                                type="semua"
                                arrData={dataFilterStatus}
                                defaultValue="" />
                        </Filter>
                    </div>
                </div>
                <div className="mt-3">
                    {isLoading ? (
                        <Loading/>
                    ) : (
                        <div className="d-flex flex-column">
                            <Table
                                data={currentData}
                                onDetail={onChangePage}
                                onEdit={onChangePage}
                                onSent={handleOpenQuotationModal}
                                onPO={handleOpenPOModal}
                                onProgress={handleSetStatusProgress}
                                onEditDone={handleOpenDoneModal}
                                onCancel={handleSetStatusCancel}
                                onFailed={handleSetStatusFailed}
                                onFinal={handleSetStatusDone} />
                            <Paging
                                pageSize={PAGE_SIZE}
                                pageCurrent={currentFilter.page}
                                totalData={currentData[0]["Count"]}
                                navigation={handleSetCurrentPage} />
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}