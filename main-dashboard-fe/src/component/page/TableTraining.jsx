import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import Label from "../part/Label";

const TableTraining = () => {
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [currentData, setCurrentData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [dataPerPage] = useState(15);
    const navigate = useNavigate();
    const location = useLocation();
    const { semester, tahunAjar } = location.state || {};

    useEffect(() => {
        console.log("Semester:", semester);
        console.log("Tahun Ajar:", tahunAjar);

        // Fetch data based on semester and tahunAjar here...

    }, [semester, tahunAjar]);

    const fetchDataWithRetry = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetAllDataTraining", {
                    semester: semester,
                    tahunAjar: tahunAjar
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    };

    useEffect(() => {
        let isMounted = true;
    
        const fetchData = async () => {
            setIsError({ error: false, message: "" });
            setIsLoading(true);
    
            try {
                const data = await fetchDataWithRetry();
    
                if (isMounted) {
                    if (data) {
                        // Memproses setiap item dalam data untuk memformat tag
                        const formattedData = data.map(item => {
                            const tagsArray = item.trn_tag.split(";");
                            const tagsFormatted = tagsArray.join(", ");
                            return { ...item, trn_tag: tagsFormatted };
                        });
    
                        setCurrentData(formattedData);
                    } else {
                        console.error("Response data is undefined or null");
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

    const convertTimestampToDate = (timestamp) => {
        if (!timestamp) {
            return "-";
        }

        const date = new Date(timestamp);
        if (isNaN(date.getTime())) {
            return "-";
        }

        const formattedDate = date.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });

        return formattedDate;
    };

    const handleRowClick = (trainingId) => {
        navigate(`/training_detail/${trainingId}`);
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const renderTableCell = (value, isPercentage = false) => {
        if (value === undefined || value === null || value === "") {
            return "-";
        }
        return isPercentage ? `${value}%` : value;
    };

    const handleBack = () => {
        navigate(-1);
    };

    const renderBadge = (status) => {
        let badgeClass = '';
        if (status === 'On Progress') {
            badgeClass = 'badge bg-primary';
        } else if (status === 'Done') {
            badgeClass = 'badge bg-success';
        } else if (status === 'Cancel' || status === 'Failed') {
            badgeClass = 'badge bg-danger';
        } else if (status === 'PO') {
            badgeClass = 'badge bg-warning';
        } else if (status === 'On Track') {
            badgeClass = 'badge bg-success';
        } else if (status === 'Overdue') {
            badgeClass = 'badge bg-danger';
        }
        return <span className={badgeClass}>{status}</span>;
    };

    const indexOfLastData = currentPage * dataPerPage;
    const indexOfFirstData = indexOfLastData - dataPerPage;
    const currentDataPage = currentData.slice(indexOfFirstData, indexOfLastData);
    const totalPages = Math.ceil(currentData.length / dataPerPage);

    const emptyRowsCount = dataPerPage - currentDataPage.length;
    const emptyRows = Array(emptyRowsCount).fill({});

    if (isLoading) {
        return <div className="text-center mt-4">Loading...</div>;
    }

    if (isError.error) {
        return <div className="text-center mt-4">Error: {isError.message}</div>;
    }

    return (
        <div className="container-fluid mt-4 px-5">
            <div className="row">
                <div className="col-lg-12">
                    <div className="card shadow-lg rounded-3">
                        <div className="card-header bg-gradient-primary text-white d-flex justify-content-between align-items-center rounded-top-3">
                            <h4 className="mb-0">Data Training</h4>
                            <Button variant="light" onClick={handleBack}>Kembali</Button>
                        </div>
                        <div className="card-body p-4">
                            <div className="row">
                                <div className="col-lg-4">
                                    <Label
                                        forLabel="semester"
                                        title="Semester"
                                        data={semester}
                                    />
                                </div>
                                <div className="col-lg-4">
                                    <Label
                                        forLabel="tahunAjar"
                                        title="Tahun Ajar"
                                        data={tahunAjar}
                                    />
                                </div>
                            </div>
                            <div className="table-responsive">
                                <table className="table table-hover table-bordered mb-0">
                                    <thead className="thead-dark">
                                        <tr className="text-center">
                                            <th>No</th>
                                            <th>Nama Training</th>
                                            <th>Catatan</th>
                                            <th>Departemen</th>
                                            <th>Tanggal Mulai</th>
                                            <th>Tanggal Selesai</th>
                                            <th>Jumlah Peserta</th>
                                            <th>UIN PIC</th>
                                            <th>Jumlah MHS</th>
                                            <th>Jumlah Trainer</th>
                                            <th>Status</th>
                                            <th>Status Akhir</th>
                                            <th>Tanggal Rencana Mulai</th>
                                            <th>Tanggal Rencana Selesai</th>
                                            <th>Rata-rata Feedback</th>
                                            <th>Tag</th>
                                            <th>PIC Perusahaan</th>
                                            <th>Kontak Perusahaan</th>
                                            <th>Kategori</th>
                                            <th>Semester</th>
                                            <th>Tahun Ajar</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentDataPage.map((data, index) => (
                                            <tr 
                                                key={index}
                                                onClick={() => handleRowClick(data.trn_id)}
                                                style={{ backgroundColor: 'white' }} // Inline style for white rows
                                            >
                                                <td className="text-center">{indexOfFirstData + index + 1}</td>
                                                <td>{renderTableCell(data.trn_name)}</td>
                                                <td>{renderTableCell(data.trn_notes)}</td>
                                                <td>{renderTableCell(data.trn_department)}</td>
                                                <td className="text-right">{convertTimestampToDate(data.trn_actualbegindate)}</td>
                                                <td className="text-right">{convertTimestampToDate(data.trn_actualenddate)}</td>
                                                <td className="text-right">{renderTableCell(data.trn_participantqty)}</td>
                                                <td>{renderTableCell(data.trn_uinpic)}</td>
                                                <td className="text-right">{renderTableCell(data.trn_mhsqty)}</td>
                                                <td className="text-right">{renderTableCell(data.trn_trainerqty)}</td>
                                                <td>{renderBadge(data.trn_status)}</td>
                                                <td>{renderBadge(data.trn_finalstatus)}</td>
                                                <td className="text-right">{convertTimestampToDate(data.trn_planningbegindate)}</td>
                                                <td className="text-right">{convertTimestampToDate(data.trn_planningenddate)}</td>
                                                <td className="text-right">{renderTableCell(data.trn_avgfeedback)}</td>
                                                <td>{renderTableCell(data.trn_tag)}</td>
                                                <td>{renderTableCell(data.trn_compic)}</td>
                                                <td>{renderTableCell(data.trn_comcontact)}</td>
                                                <td>{renderTableCell(data.trn_category)}</td>
                                                <td>{renderTableCell(data.trn_semester)}</td>
                                                <td>{renderTableCell(data.trn_tahunajar)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="card-footer bg-white py-3 d-flex justify-content-between align-items-center">
                            <button 
                                className="btn btn-outline-primary" 
                                onClick={() => handlePageChange(Math.max(currentPage - 1, 1))} 
                                disabled={currentPage === 1}
                            >
                                <i className="fas fa-chevron-left"></i> Sebelumnya
                            </button>
                            <span className="text-muted">Halaman {currentPage} dari {totalPages}</span>
                            <button 
                                className="btn btn-outline-primary" 
                                onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))} 
                                disabled={currentPage === totalPages}
                            >
                                Selanjutnya <i className="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TableTraining;