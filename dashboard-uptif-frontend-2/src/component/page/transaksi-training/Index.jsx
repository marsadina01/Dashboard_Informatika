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

const inisialisasiData = [
    {
        Key: null,
        No: null,
        "Nama Training": null,
        Departemen: null,
        "Nama Company": null,
        Kategori: null,
        Status: null,
        Count: 0,

    },
];

const dataFilterSort = [
    { Value: "[Nama Training] asc", Text: "Nama Training [↑]"},
    { Value: "[Nama Training] desc", Text: "Nama Training [↓]",},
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
];

const listFinalStatus = [
    { Value: "On Track", Text: "On Track" },
    { Value: "Overdue", Text: "Overdue" },
]

export default function TrainingTransactionIndex({ onChangePage }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [currentTrainingId, setCurrentTrainingId] = useState(null);
    const [currentData, setCurrentData] = useState(inisialisasiData);
    const [currentFilter, setCurrentFilter] = useState({
        page: 1,
        query: "",
        sort: "[Nama Training] asc",
        status: "",
    });

    const formUploadQuotationRef = useRef({
        idTraining: "",
        berkasQuotation: "",
    });

    const formUploadPORef = useRef({
        idTraining: "",
        berkasPO: "",
    });

    const formDataEvaluationRef = useRef({
        idTraining: "",
        feedback: "",
    });

    const formDataRef = useRef({
        idTraining: "",
        avgFeedBack: "",
        finalStatus: "",
    });

    const fileQuotation = useRef(null);
    const filePO = useRef(null);

    const userSchema = object({
        idTraining: string(),
        berkasQuotation: string(),
    });

    const userSchema2 = object({
        idTraining: string(),
        berkasPO: string(),
    });

    const userSchema3 = object({
        idTraining: string(),
        avgFeedBack: string()
            .required("harus diisi"),
        finalStatus: string()
            .required("harus dipilih"),

    });
    const userSchema4 = object({
        idTraining: string(),
        feedback: string()
        .required("harus diisi"),
    });
    
    const handleInputChange = async (e) => {
        const { name, value } = e.target;
        const validationError = await validateInput(name, value, userSchema3);

        formDataRef.current[name] = value;
        setErrors((prevErrors) => ({
            ...prevErrors,
            [validationError.name]: validationError.error,
        }));

    };
    const handleInputChange1 = async (e) => {
        const { name, value } = e.target;
        const validationError = await validateInput(name, value, userSchema4);

        formDataEvaluationRef.current[name] = value;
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
    const evaluationModalRef = useRef();

    function handleOpenQuotationModal(id) {
        setCurrentTrainingId(id);
        quotationModalRef.current.open();
    }

    function handleOpenPOModal(id) {
        setCurrentTrainingId(id);
        POmodalRef.current.open();  
    }

    function handleOpenDoneModal(id) {
        setCurrentTrainingId(id);
        doneModalRef.current.open();
    }
    function handleOpenEvaluationModal(id) {
        setCurrentTrainingId(id);
        evaluationModalRef.current.open();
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
            "Apakah Anda yakin ingin membatalkan training ini?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiTraining/CreateStatusTrainingCancel", {
                    idTraining: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) setIsError(true);
                    else {
                      SweetAlert(
                        "Sukses",
                        "Status data training berhasil diubah menjadi " + data[0].Status,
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
            "Apakah Anda yakin ingin mengubah status training ini menjadi on progress?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiTraining/setStatusOnProgress", {
                    idTraining: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) setIsError(true);
                    else {
                        SweetAlert(
                            "Sukses",
                            "Status data training berhasil diubah menjadi " + data[0].Status,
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
            "Apakah Anda yakin ingin mengubah status training ini menjadi done?",
            "warning",
            "Ya, ubah"
        ).then((willUpdate) => {
            if (willUpdate) {
                setIsLoading(true);
                setIsError(false);
                UseFetch(API_LINK + "TransaksiTraining/setStatusDone", {
                    idTraining: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) setIsError(true);
                    else {
                        SweetAlert(
                            "Sukses",
                            "Status data training berhasil diubah menjadi " + data[0].Status,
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
        const fetchData = async () => {
            setIsLoading(true); // ensure loading state is set to true when fetching
            setIsError(false);
    
            try {
                const data = await UseFetch(
                    API_LINK + "TransaksiTraining/getDataTraining",
                    currentFilter
                );
    
                if (data === "ERROR") {
                    setIsError(true);
                } else if (data.length === 0) {
                    setCurrentData(inisialisasiData);
                } else {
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
                            actions = ["Detail", "EditDone", "SentEvaluation"];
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
                }
            } catch {
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        };
    
        fetchData();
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
    
                const data = await UseFetch(API_LINK + "TransaksiTraining/CreateStatusTrainingQuatation", {
                    idTraining: currentTrainingId,
                    berkasQuotation: formUploadQuotationRef.current["berkasQuotation"],
                });
    
                if (data === "ERROR" || data.length === 0) {
                    setIsError(true);
                } else {
                    SweetAlert(
                        "Sukses",
                        "File berhasil diunggah. Status data training berhasil diubah menjadi " + data[0].Status,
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
    
                const data = await UseFetch(API_LINK + "TransaksiTraining/setStatusPO", {
                    idTraining: currentTrainingId,
                    berkasPO: formUploadPORef.current["berkasPO"],
                });
    
                if (data === "ERROR" || data.length === 0) {
                    setIsError(true);
                } else {
                    SweetAlert(
                        "Sukses",
                        "File berhasil diunggah. Status data training berhasil diubah menjadi " + data[0].Status,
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
        const validationErrors = await validateAllInputs(
            formDataRef.current,
            userSchema3,
            setErrors
        );
    
        if (Object.values(validationErrors).every((error) => !error)) {
            setIsLoading(true);
            setIsError(false);
            setErrors({});

            try {
                const data = await UseFetch(API_LINK + "TransaksiTraining/editTrainingDone", {
                    idTraining: currentTrainingId,
                    avgFeedBack: formDataRef.current["avgFeedBack"],
                    finalStatus: formDataRef.current["finalStatus"],
                });
    
                if (data === "ERROR" || data.length === 0) {
                    setIsError(true);
                } else {
                    SweetAlert(
                        "Sukses",
                        "Data training berhasil diperbarui",
                        "success"
                    );
                    
                    onChangePage("detail", currentTrainingId);
                }
            } catch (error) {
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handleSaveEvaluation = async () => {
        const validationErrors = await validateAllInputs(
            formDataEvaluationRef.current,
            userSchema4,
            setErrors
        );
    
        if (Object.values(validationErrors).every((error) => !error)) {
            setIsLoading(true);
            setIsError(false);
            setErrors({});

            try {
                const data = await UseFetch(API_LINK + "TransaksiTraining/CreateStatusTrainingDone", {
                    idTraining: currentTrainingId,
                    feedback: formDataEvaluationRef.current["feedback"],
                });
                if (data === "ERROR" || data.length === 0) {
                    console.log("save gagal")
                    setIsError(true);
                } else {
                    SweetAlert(
                        "Sukses",
                        "Evaluation training berhasil dibuat",
                        "success"
                    );
                    evaluationModalRef.current.close();
                    handleSetCurrentPage(currentFilter.page);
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
                            message="Terjadi kesalahan: Gagal mengambil data transaksi training." />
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
                <Modal title="Data Evaluation Training" ref={evaluationModalRef} size="medium" Button1={
                    <Button 
                                type="button"
                                classType="primary"
                                label="Simpan"
                                onClick={handleSaveEvaluation}
                            />
                }>
                    <div>
                        <form>
                        <Input
                                type="textarea"
                                forInput="feedback"
                                label="Feedback"
                                isRequired
                                value={formDataEvaluationRef.current.feedback}
                                onChange={handleInputChange1}
                                errorMessage={errors.feedback}
                            />
                            
                        </form>
                    </div>
                </Modal>
                <Modal title="Data Training Selesai" ref={doneModalRef} size="medium" Button1={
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
                                forInput="avgFeedBack"
                                label="Average Feedback (%)"
                                isRequired
                                value={formDataRef.current.avgFeedBack}
                                onChange={handleInputChange}
                                errorMessage={errors.avgFeedBack}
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
                            forInput="pencarianTraining"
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
                                defaultValue="[Name Training] asc"/>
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
                                onSentEvaluation={handleOpenEvaluationModal}
                                onEditDone={handleOpenDoneModal}
                                onCancel={handleSetStatusCancel}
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