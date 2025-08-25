import { useEffect, useRef, useState } from "react";
import { PAGE_SIZE, API_LINK } from "../../util/Constants";
import { formatDate, separator } from "../../util/Formatting";
import SweetAlert from "../../util/SweetAlert";
import UseFetch from "../../util/UseFetch";
import Button from "../../part/Button";
import Input from "../../part/Input";
import Table from "../../part/Table";
import Paging from "../../part/Paging";
import Filter from "../../part/Filter";
import DropDown from "../../part/Dropdown";
import Label from "../../part/Label";
import Loading from "../../part/Loading";
import Alert from "../../part/Alert";
import axios from "axios";

const inisialisasiData = [
    {
        Key: null,
        No: null,
        "ID Projek": null,
        "Nama Aplikasi": null,
        Kompleksitas: null,
        Status: null,
        Count: 0,
    },
];

const dataFilterSort = [
    { Value: "[Nama Aplikasi] asc", Text: "Nama Aplikasi [↑]" },
    { Value: "[Nama Aplikasi] desc", Text: "Nama Aplikasi [↓]" },
    { Value: "[Kompleksitas] asc", Text: "Kompleksitas [↑]" },
    { Value: "[Kompleksitas] desc", Text: "Kompleksitas [↓]" },
];

const dataFilterStatus = [
    { Value: "Not Started", Text: "Not Started" },
    { Value: "Submit", Text: "Submit" },
    { Value: "In Progress Testing", Text: "In Progress Testing" },
    { Value: "Done Testing", Text: "Done Testing" },
    { Value: "Submit Revision", Text: "Submit Revision" },
    { Value: "OK Dev", Text: "OK Dev" },
    { Value: "OK QA", Text: "OK QA" },
];

export default function ProjectTransactionDetail({ onChangePage, withID }) {
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoadingDetails, setIsLoadingDetails] = useState(true);
    const [isLoadingApps, setIsLoadingApps] = useState(true);
    const [currentData, setCurrentData] = useState(inisialisasiData);
    const [tags, setTags] = useState([]);
    const [isAddDisabled, setAddDisabled] = useState(false);
    const [currentFilter, setCurrentFilter] = useState({
        page: 1,
        query: "",
        sort: "[Nama Aplikasi] asc",
        id: withID,
        status: "",
    });

    const searchQuery = useRef();
    const searchFilterSort = useRef();
    const searchFilterStatus = useRef();

    // Fungsi untuk memproses data sebelum digunakan untuk rendering tabel
    const processDataForTable = (data) => {
        return data.map(({ ['ID Projek']: _, ...rest }) => rest);
    };

    function handleSetCurrentPage(newCurrentPage) {
        setIsLoadingApps(true);
        setCurrentFilter((prevFilter) => {
            return {
                ...prevFilter,
                page: newCurrentPage,
            };
        });
    }

    function handleSearch() {
        setIsLoadingApps(true);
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

    const formDataRef = useRef({
        idProjek: "",
        namaProjek: "",
        catatanProjek: "",
        company: "",
        departemenProjek: "",
        harga: 0,
        jumlahApp: 0,
        picUPT: "",
        jumlahPicUPT: 0,
        tanggalRencanaMulai: "",
        tanggalRencanaBerakhir: "",
        tagProjek: "",
        picCompany: "",
        kontakPicCompany: "",
        kategoriProjek: "",
        deliveryOT: "",
        persentase: "",
        mhsQty: "",
        Status: "",
        finalStatus: "",
        semester: "",
        tahunajar: "",
        spknumber: "",
        ponumber: "",
    });

    useEffect(() => {
        let isMounted = true;
    
        const fetchData_rightBar = async () => {
            setIsError((prevError) => ({ ...prevError, error: false }));
            setIsLoadingDetails(true);
    
            try {
                const data = await fetchDataWithRetry_rightBar();
    
                if (isMounted) {
                    if (data) {
                        if (data[0].Status === "On Progress") {
                            setAddDisabled(false);
                        } else {
                            setAddDisabled(true);
                        }
    
                        // Memisahkan tag dengan koma
                        const tagsArray = data[0].tagProjek.split(";");
                        const tagsFormatted = tagsArray.join(", ");
    
                        formDataRef.current = { ...formDataRef.current, ...data[0] };
                        setTags(tagsFormatted);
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
                    setIsLoadingDetails(false);
                }
            }
        };
    
        const fetchDataWithRetry_rightBar = async (retries = 10, delay = 100) => {
            for (let i = 0; i < retries; i++) {
                try {
                    const response = await axios.post("http://localhost:5255/api/TransaksiProjek/getDetailProject", { id: withID });
                    console.log("progress = ", response);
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
    
    }, [withID]);    

    useEffect(() => {
        const fetchProjectApps = async () => {
            setIsError((prevError) => ({ ...prevError, error: false }));
            setIsLoadingApps(true);
    
            try {
                const data = await UseFetch(
                    API_LINK + "DetailProjek/GetDetailProject",
                    currentFilter
                );
    
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal mengambil data detail projek."
                    );
                } else if (data.length === 0) {
                    setCurrentData(inisialisasiData);
                } else {
                    // Memproses data sebelum digunakan untuk rendering tabel
                    const processedData = processDataForTable(data);
    
                    const formattedData = processedData.map((value) => {
                        let aksi;
                        if (formDataRef.current.Status === "Done") {
                            aksi = ["DtDetail"];
                        } else if (value.Status === "Not Started") {
                            aksi = [ "Cancel", "EditDetail", "DtDetail", "On Progress"];
                        } else if (value.Status === "On Progress") {
                            aksi = [ "Cancel", "DtDetail", "SentSubmit" ];
                        } else if (value.Status === "Submit") {
                            aksi = [ "Cancel", "DtDetail", "SentProgress" ];
                        } else if (value.Status === "In Progress Testing") {
                            aksi = [ "Cancel", "DtDetail", "SentDone", "SentOKDev"]
                        } else if (value.Status === "Done Testing") {
                            aksi = [ "Cancel", "DtDetail", "SentRevision"]
                        } else if (value.Status === "Submit Revision") {
                            aksi = [ "Cancel", "DtDetail", "SentOKDev"]
                        } else if (value.Status === "OK Dev") {
                            aksi = ["DtDetail", "SentOKQa"]
                        }  else {
                            aksi = ["DtDetail"]
                        }

                        return {
                            ...value,
                            Aksi: aksi,
                            Alignment: ["left", "left", "left", "left", "left"],
                        };
                    });
                    setCurrentData(formattedData);
                }
            } catch (error) {
                setIsError((prevError) => ({
                    ...prevError,
                    error: true,
                    message: error.message,
                }));
            } finally {
                setIsLoadingApps(false);
            }
        };
    
        fetchProjectApps();
    }, [currentFilter]);
    
    function handleSetStatusOnProgress(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi on progress?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetOnProgressDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusCancel(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi cancel?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetCancelDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusSubmit(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi submit?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetSubmitDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusInProgress(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi in progress testing?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetInProgressDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusDone(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi done testing?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetDoneDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusRevision(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi submit revision?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetRevisionDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusOkDev(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi OK Dev?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetOkDevDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusOkQa(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status aplikasi ini menjadi OK QA?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailProjek/SetOkQaDetailProject", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data aplikasi berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    if (isLoadingDetails || isLoadingApps) return <Loading />

    return (
        <>
            {isError.error && (
                <div className="flex-fill">
                    <Alert type="danger" message={isError.message} />
                </div>
            )}
            <div className="card">
                <div className="card-header bg-primary fw-medium text-white">
                    Detail Data Transaksi Projek
                </div>
                <div className="card-body p-4">
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="namaProjek"
                                title="Nama Projek"
                                data={formDataRef.current.namaProjek}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="company"
                                title="Nama Company"
                                data={formDataRef.current.company}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="spknumber"
                                title="SPK Number"
                                data={formDataRef.current.spknumber || "-"}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="ponumber"
                                title="PO Number"
                                data={formDataRef.current.ponumber || "-"}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="departemenProjek"
                                title="Departemen"
                                data={formDataRef.current.departemenProjek}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="harga"
                                title="Harga"
                                data={separator(formDataRef.current.harga)}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="jumlahApp"
                                title="Jumlah Aplikasi"
                                data={formDataRef.current.jumlahApp}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="mhsQty"
                                title="Jumlah Mahasiswa Terlibat"
                                data={formDataRef.current.mhsQty}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="picUPT"
                                title="PIC UPT Informatika"
                                data={formDataRef.current.picUPT}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="jumlahPicUPT"
                                title="Jumlah PIC UPT Informatika"
                                data={formDataRef.current.jumlahPicUPT}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="tanggalRencanaMulai"
                                title="Tanggal Rencana Mulai"
                                data={formatDate(formDataRef.current.tanggalRencanaMulai, true)}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="tanggalRencanaBerakhir"
                                title="Tanggal Rencana Berakhir"
                                data={formatDate(formDataRef.current.tanggalRencanaBerakhir, true)}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="tagProjek"
                                title="Projek Tag"
                                data={tags}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="picCompany"
                                title="PIC Company"
                                data={formDataRef.current.picCompany}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="kontakPicCompany"
                                title="Kontak PIC Company"
                                data={formDataRef.current.kontakPicCompany}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="kategoriProjek"
                                title="Kategori"
                                data={formDataRef.current.kategoriProjek}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="semester"
                                title="Semester"
                                data={formDataRef.current.semester}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="tahunajar"
                                title="Tahun Ajar"
                                data={formDataRef.current.tahunajar}
                            />
                        </div>  
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="deliveryOT"
                                title="Delivery On Time"
                                data={formDataRef.current.deliveryOT || "-"}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="persentase"
                                title="Persentase Ditolak (%)"
                                data={formDataRef.current.persentase ? separator(formDataRef.current.persentase) : "-"}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="catatanProjek"
                                title="Catatan Projek"
                                data={formDataRef.current.catatanProjek}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="Status"
                                title="Status"
                                data={formDataRef.current.Status}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="finalStatus"
                                title="Final Status"
                                data={formDataRef.current.finalStatus || "-"}
                            />
                        </div>
                    </div><br />
                    <div className="d-flex flex-column">
                        <div className="flex-fill">
                            <div className="input-group">
                                <Button
                                    iconName="add"
                                    classType="success"
                                    label="Tambah"
                                    isDisabled={isAddDisabled}
                                    onClick={() => onChangePage("addDetail", withID)} />
                                <Input
                                    ref={searchQuery}
                                    forInput="pencarianAplikasi"
                                    placeholder="Cari"
                                />
                                <Button
                                    iconName="search"
                                    classType="primary px-4"
                                    title="Cari"
                                    onClick={handleSearch}
                                />
                                <Filter>
                                    <DropDown
                                        ref={searchFilterSort}
                                        forInput="ddUrut"
                                        label="Urut Berdasarkan"
                                        type="none"
                                        arrData={dataFilterSort}
                                        defaultValue="[Nama Aplikasi] asc"
                                    />
                                    <DropDown
                                        ref={searchFilterStatus}
                                        forInput="ddStatus"
                                        label="Status"
                                        type="semua"
                                        arrData={dataFilterStatus}
                                        defaultValue=""
                                    />
                                </Filter>
                            </div>
                        </div>
                        <div className="mt-3">
                            {isLoadingApps ? (
                                <Loading />
                            ) : (
                                <div className="d-flex flex-column">
                                    <Table
                                        data={currentData}
                                        onProgress={handleSetStatusOnProgress}
                                        onSentSubmit={handleSetStatusSubmit}
                                        onSentProgress={handleSetStatusInProgress}
                                        onSentDone={handleSetStatusDone}
                                        onSentRevision={handleSetStatusRevision}
                                        onSentOKDev={handleSetStatusOkDev}
                                        onSentOKQa={handleSetStatusOkQa}
                                        onCancel={handleSetStatusCancel}
                                        onDetail={onChangePage}
                                        onEdit={onChangePage}
                                    />
                                    <Paging
                                        pageSize={PAGE_SIZE}
                                        pageCurrent={currentFilter.page}
                                        totalData={currentData[0]["Count"]}
                                        navigation={handleSetCurrentPage}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="float-end my-4 mx-1">
                <Button
                    classType="secondary me-2 px-4 py-2"
                    label="BATAL"
                    onClick={() => onChangePage("index")}
                />
            </div>
        </>
    );
}
