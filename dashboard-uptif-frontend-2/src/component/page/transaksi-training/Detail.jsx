import { useEffect, useRef, useState } from "react";
import { PAGE_SIZE, API_LINK } from "../../util/Constants";
import { validateAllInputs, validateInput } from "../../util/ValidateForm";
import { object, string, number } from "yup";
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
        "ID Training": null,
        "Review Date": formatDate(null, true),
        Percentage: null,
        Notes: null,
        Status: null,
        Count: 0,
    },
];

const dataFilterSort = [
    { Value: "[Review Date] asc", Text: "Review Date [↑]"},
    { Value: "[Review Date] desc", Text: "Review Date [↓]",},
    { Value: "[Percentage] asc", Text: "Persentase [↑]"},
    { Value: "[Percentage] desc", Text: "Persentase [↓]",},
];

const dataFilterStatus = [
    { Value: "Not Started", Text: "Not Started" },
    { Value: "Failed", Text: "Failed" },
    { Value: "On Progress", Text: "On Progress" },
    { Value: "Finish", Text: "Finish" },
]

export default function TrainingTransactionDetail({ onChangePage, withID }) {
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
        sort: "[Review Date] asc",
        id : withID,
        status: "",
    });

    const searchQuery = useRef();
    const searchFilterSort = useRef();
    const searchFilterStatus = useRef();

    // Fungsi untuk memproses data sebelum digunakan untuk rendering tabel
    const processDataForTable = (data) => {
        return data.map(({ ['ID Training']: _, ...rest }) => rest);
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
        idTraining: "",
        namaTraining: "",
        catatantraining: "",
        company: "",
        departemenTraining: "",
        harga: 0,
        jumlahPeserta: 0,
        picUPT: "",
        jumlahPicUPT: 0,
        jumlahMahasiswa: 0,
        tanggalRencanaMulai: "",
        tanggalRencanaBerakhir: "",
        tagTraining: "",
        picPerusahaan: "",
        kontakPicPerusahaan: "",
        kategoriTraining: "",
        Masukan: "",
        Status: "",
        finalStatus: "",
        semester: "",
        tahunajar: "",
        spknumber: "",
        ponumber: "",
    });

    useEffect(() => {
        const fetchTrainingDetails = async () => {
            setIsError((prevError) => ({ ...prevError, error: false }));
            setIsLoadingDetails(true);

            try {
                const data = await UseFetch(
                    API_LINK + "TransaksiTraining/getDetailTraining",
                    { id: withID }
                );

                if (data === "ERROR" || data.length === 0) {
                    throw new Error(
                        "Terjadi kesalahan: Gagal mengambil data training."
                    );
                } else {
                    if (data[0].Status === "On Progress") {
                        setAddDisabled(false);
                    } else {
                        setAddDisabled(true);
                    }
                    formDataRef.current = { ...formDataRef.current, ...data[0] };
                    setTags(data[0].tagTraining.split(";"));
                }
            } catch (error) {
                setIsError((prevError) => ({
                    ...prevError,
                    error: true,
                    message: error.message,
                }));
            } finally {
                setIsLoadingDetails(false);
            }
        };

        fetchTrainingDetails();
    }, [withID]);

    useEffect(() => {
        const fetchTrainingApps = async () => {
            setIsError((prevError) => ({ ...prevError, error: false }));
            setIsLoadingApps(true);
    
            try {
                const data = await UseFetch(
                    API_LINK + "DetailTraining/getDetailTraining",
                    currentFilter
                );
    
                if (data === "ERROR") {
                    throw new Error(
                        "Terjadi kesalahan: Gagal mengambil data detail training."
                    );
                } else if (data.length === 0) {
                    setCurrentData(inisialisasiData);
                } else {
                    const processedData = processDataForTable(data);
                    
                    const formattedData = processedData.map((value) => {
                        let aksi;
                        if (formDataRef.current.Status === "Finish") {
                            aksi = ["DtDetail"];
                        } else if (value.Status === "Not Started") {
                            aksi = [ "EditDetail", "DtDetail", "On Progress"];
                        } else if (value.Status === "On Progress") {
                            aksi = ["Failed", "DtDetail", "Finish"];
                        } else if (value.Status === "Failed") {
                            aksi = ["DtDetail"]
                        }  else {
                            aksi = ["DtDetail"]
                        }
    
                        return {
                            ...value,
                            "Review Date": formatDate(value["Review Date"], true),
                            Aksi: aksi,
                            Alignment: ["left", "left", "left", "left", "left", "left", "left"],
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
    
        fetchTrainingApps();
    }, [currentFilter]); 
    
    function handleSetStatusProgress(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status training ini menjadi on progress ?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailTraining/SetProgressDetailTraining", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data training berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }
    function handleSetStatusFinish(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status training ini menjadi finish?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailTraining/SetFinishDetailTraining", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data training berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }

    function handleSetStatusFailed(id) {
        SweetAlert(
            "Konfirmasi",
            "Apakah Anda yakin ingin mengubah status training ini menjadi failed?",
            "warning",
            "Ya, ubah"
        ).then((willDelete) => {
            if (willDelete) {
                setIsLoadingApps(true);
                setIsError(false);
                UseFetch(API_LINK + "DetailTraining/SetFailedDetailTraining", {
                    idDetailProjek: id,
                })
                .then((data) => {
                    if (data === "ERROR" || data.length === 0) {
                        setIsError(true);
                    } else {
                        SweetAlert(
                            "Sukses",
                            "Status data training berhasil diubah menjadi " + data[0].Status,
                            "success"
                        );
                        handleSetCurrentPage(currentFilter.page);
                    }
                })
                .finally(() => setIsLoadingApps(false));
            }
        });
    }


    return (
        <>
            {isError.error && (
                <div className="flex-fill">
                    <Alert type="danger" message={isError.message} />
                </div>
            )}
            <div className="card">
                <div className="card-header bg-primary fw-medium text-white">
                Detail Data Transaksi Training
                </div>
                <div className="card-body p-4">
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="namaTraining"
                                title="Nama Training"
                                data={formDataRef.current.namaTraining}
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
                                forLabel="departemenTraining"
                                title="Departemen"
                                data={formDataRef.current.departemenTraining}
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
                                forLabel="jumlahPeserta"
                                title="Jumlah Peserta"
                                data={formDataRef.current.jumlahPeserta}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="picUPT"
                                title="PIC UPT Informatika"
                                data={formDataRef.current.picUPT}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="jumlahPicUPT"
                                title="Jumlah Pelatihan"
                                data={formDataRef.current.jumlahPicUPT}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="jumlahMahasiswa"
                                title="Jumlah Mahasiswa"
                                data={formDataRef.current.jumlahMahasiswa}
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
                                forLabel="tagTraining"
                                title="Training Tag"
                                data={formDataRef.current.tagTraining}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="picPerusahaan"
                                title="PIC Company"
                                data={formDataRef.current.picPerusahaan}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="kontakPicPerusahaan"
                                title="Kontak PIC Company"
                                data={formDataRef.current.kontakPicPerusahaan}
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <Label
                                forLabel="kategoriTraining"
                                title="Kategori"
                                data={formDataRef.current.kategoriTraining}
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
                                forLabel="Masukan"
                                title="Average Feedback (%)"
                                data={formDataRef.current.Masukan || "-"}
                            />
                        </div>  
                        <div className="col-lg-4">
                            <Label
                                forLabel="catatanTraining"
                                title="Catatan Training"
                                data={formDataRef.current.catatantraining}
                            />
                        </div>
                        <div className="col-lg-4">
                            <Label
                                forLabel="Status"
                                title="Status"
                                data={formDataRef.current.Status}
                            />
                        </div>
                    </div>
                    <div className="row">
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
                                    forInput="pencarianReview"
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
                                        defaultValue="[Review Date] asc"
                                    />
                                    <DropDown
                                        ref={searchFilterStatus}
                                        forInput="ddStatus"
                                        label="Status"
                                        type="none"
                                        arrData={dataFilterStatus}
                                        defaultValue="Aktif"
                                    />
                                </Filter>
                            </div>
                        </div>
                        <div className="mt-3">
                            {isLoadingApps ? (
                                <Loading/>
                            ) : (
                                <div className="d-flex flex-column">
                                    <Table 
                                        data={currentData}
                                        onDetail={onChangePage}
                                        onEdit={onChangePage}
                                        onProgress={handleSetStatusProgress}
                                        onFailed={handleSetStatusFailed}
                                        onFinish={handleSetStatusFinish}
                                    />
                                    <Paging
                                        pageSize={PAGE_SIZE}
                                        pageCurrent={currentFilter.page}
                                        totalData={currentData[0]["Count"]}
                                        navigation={handleSetCurrentPage}
                                    />
                                </div>
                            )}
                        </div><br/>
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
    )
}
