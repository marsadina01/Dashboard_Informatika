import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import '../../TableEksternal.css'; // Ensure this points to the correct CSS file
import { Button } from 'react-bootstrap';
import Label from "../part/Label";

const TableEksternal = () => {
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [currentData, setCurrentData] = useState([]);
    const [tags, setTags] = useState([]);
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
                const response = await axios.post("http://localhost:5255/api/Main/GetAllDataProjekEksternal", {
                    semester: semester,
                    tahunAjar: tahunAjar
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching all project data:", error);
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
                            const tagsArray = item.prj_tag.split(";");
                            const tagsFormatted = tagsArray.join(", ");
                            return { ...item, prj_tag: tagsFormatted };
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

    const handleRowClick = (prjId) => {
        navigate(`/project_detail/${prjId}`);
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const handleBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    const renderTableCell = (value, isPercentage = false) => {
        if (value === undefined || value === null || value === "") {
            return "-";
        }
        return isPercentage ? `${value}%` : value;
    }

    const renderBadge = (status) => {
        let badgeClass = '';
        if (status === 'On Prospect' || status === 'On Progress' || status === 'PO') {
            badgeClass = 'badge bg-primary';
        } else if (status === 'Done') {
            badgeClass = 'badge bg-success';
        } else if (status === 'Cancel' || status === 'Failed') {
            badgeClass = 'badge bg-danger';
        } else if (status === 'Quotation') {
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
                            <h4 className="mb-0">Data Projek Eksternal</h4>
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
                                            <th>SPK Number</th>
                                            <th>PO Number</th>
                                            <th>Nama Projek</th>
                                            <th>Departemen Projek</th>
                                            <th>Tanggal Mulai</th>
                                            <th>Tanggal Selesai</th>
                                            <th>Jumlah Aplikasi</th>
                                            <th>PIC</th>
                                            <th>Jumlah PIC</th>
                                            <th>Jumlah Mahasiswa</th>
                                            <th>Status Projek</th>
                                            <th>Status Akhir Projek</th>
                                            <th>Tanggal Rencana Mulai</th>
                                            <th>Tanggal Rencana Selesai</th>
                                            <th>Tag Project</th>
                                            <th>PIC Company</th>
                                            <th>Kontak Company</th>
                                            <th>Kategori</th>
                                            <th>On Time Delivery</th>
                                            <th>Persentase Penolakan</th>
                                            <th>Semester</th>
                                            <th>Tahun Ajar</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {currentDataPage.map((data, index) => (
                                            <tr key={index} className="text-right" onClick={() => handleRowClick(data.prj_id)}>
                                                <td className="text-center">{indexOfFirstData + index + 1}</td>
                                                <td>{renderTableCell(data.prj_spknumber)}</td>
                                                <td>{renderTableCell(data.prj_ponumber)}</td>
                                                <td className="text-left">{renderTableCell(data.prj_name)}</td>
                                                <td className="text-left">{renderTableCell(data.prj_department)}</td>
                                                <td>{renderTableCell(convertTimestampToDate(data.prj_actualbegindate))}</td>
                                                <td>{renderTableCell(convertTimestampToDate(data.prj_actualenddate))}</td>
                                                <td>{renderTableCell(data.prj_appsqty)}</td>
                                                <td className="text-left">{renderTableCell(data.prj_uinpic)}</td>
                                                <td>{renderTableCell(data.prj_picqty)}</td>
                                                <td>{renderTableCell(data.prj_mhsqty)}</td>
                                                <td className="text-left">{renderBadge(data.prj_status)}</td>
                                                <td className="text-left">{renderBadge(data.prj_finalstatus)}</td>
                                                <td>{renderTableCell(convertTimestampToDate(data.prj_planningbegindate))}</td>
                                                <td>{renderTableCell(convertTimestampToDate(data.prj_planningenddate))}</td>
                                                <td className="text-left">{renderTableCell(data.prj_tag)}</td>
                                                <td className="text-left">{renderTableCell(data.prj_compic)}</td>
                                                <td className="text-left">{renderTableCell(data.prj_comcontact)}</td>
                                                <td className="text-left">{renderTableCell(data.prj_category)}</td>
                                                <td>{renderTableCell(data.prj_deliveryontime)}</td>
                                                <td>{renderTableCell(data.prj_rejectpercentage, true)}</td>
                                                <td>{renderTableCell(data.prj_semester)}</td>
                                                <td>{renderTableCell(data.prj_tahunajar)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="d-flex justify-content-between align-items-center p-3">
                            <button className="btn btn-outline-primary" onClick={() => handlePageChange(Math.max(currentPage - 1, 1))} disabled={currentPage === 1}>
                                <i className="fas fa-chevron-left"></i> Sebelumnya
                            </button>
                            <span className="text-muted">Halaman {currentPage} dari {totalPages}</span>
                            <button className="btn btn-outline-primary" onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))} disabled={currentPage === totalPages}>
                                Selanjutnya <i className="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TableEksternal;