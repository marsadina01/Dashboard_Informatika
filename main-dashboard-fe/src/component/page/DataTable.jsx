import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../part/Button";
import axios from "axios";
import UseFetch from "../util/UseFetch";
import "../../App.css";

const DataTable = ({ semester, tahunAjar }) => {
    const [currentDataTotalProject, setCurrentDataTotalProject] = useState([]);
    const [currentDataTotalTraining, setCurrentDataTotalTraining] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState({ error: false, message: "" });
    const navigate = useNavigate();

    const fetchDataWithRetry_ProjectData = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetProjectData", {
                    semester: semester,
                    tahunAjar: tahunAjar
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching project data:", error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    };

    const fetchDataWithRetry_TrainingData = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetTrainingData", {
                    semester: semester,
                    tahunAjar: tahunAjar
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching project data:", error);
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

        const fetchDataTotal = async () => {
            setIsError({ error: false, message: "" });
            setIsLoading(true);

            try {
                const projectData = await fetchDataWithRetry_ProjectData();
                const trainingData = await fetchDataWithRetry_TrainingData();

                if (projectData && projectData[0]) {
                    setCurrentDataTotalProject(projectData || []);
                }
                if (trainingData && trainingData[0]) {
                    setCurrentDataTotalTraining(trainingData || []);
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

        fetchDataTotal();

        return () => {
            isMounted = false;
        };
    }, [semester, tahunAjar]);

    const internalProjects = currentDataTotalProject.filter(item => item.prj_category === "Internal");
    const externalProjects = currentDataTotalProject.filter(item => item.prj_category === "Eksternal");

    const groupedData = [
        { category: "Eksternal", projects: externalProjects },
        { category: "Internal", projects: internalProjects }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);
    let timeOut = null;

    useEffect(() => {
        if (autoPlay) {
            timeOut = setTimeout(() => {
                slideRight();
            }, 2500);
        }

        return () => clearTimeout(timeOut);
    }, [autoPlay, currentSlide]);

    const slideRight = () => {
        setCurrentSlide(currentSlide === groupedData.length - 1 ? 0 : currentSlide + 1);
    };

    const handleDetailClick = (category) => {
        const state = { semester, tahunAjar };
        if (category === "Eksternal") {
            navigate("/table_external", { state });
        } else {
            navigate("/table_internal", { state });
        }
    };

    const handleDetailTrainingClick = () => {
        const state = { semester, tahunAjar };
        navigate("/table_training", { state });
    };
      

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

    const renderBadge = (status) => {
        let badgeClass = '';
        switch (status) {
            case 'Sedang Berlangsung':
                badgeClass = 'badge bg-primary';
                break;
            case 'Selesai':
                badgeClass = 'badge bg-success';
                break;
            case 'Overdue':
                badgeClass = 'badge bg-danger';
                break;
            case 'Sedang Dilaksanakan':
                badgeClass = 'badge bg-primary';
                break;
            case 'Akan Dilaksanakan':
                badgeClass = 'badge bg-warning';
                break;
            default:
                badgeClass = 'badge bg-secondary';
        }
        return <span className={badgeClass}>{status}</span>;
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError.error) {
        return <div>Error: {isError.message}</div>;
    }

    return (
        <div className="row">
            <div className="col-lg-6">
                <div className="card table-responsive" style={{ position: "relative", height: "400px" }}
                    onMouseEnter={() => setAutoPlay(false)}
                    onMouseLeave={() => setAutoPlay(true)}
                >
                    {groupedData.length === 0 ? (
                        <div className="card-body text-center">
                            <p>Tidak ada data projek</p>
                        </div>
                    ) : (
                        groupedData.map((group, groupIndex) => (
                            <div
                                key={groupIndex}
                                className={
                                    groupIndex === currentSlide
                                        ? "carousel_wrapper carousel_wrapper-active"
                                        : "carousel_wrapper"
                                }
                            >
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="card-title">Data Projek {group.category}</div>
                                        <Button
                                            classType="secondary me-2 px-4 py-2"
                                            label="DETAIL"
                                            onClick={() => handleDetailClick(group.category)}
                                        />
                                    </div>
                                    <table className="table table-sm">
                                        <thead>
                                            <tr>
                                                <th>Nama Projek</th>
                                                <th>Perusahaan</th>
                                                <th>Kategori</th>
                                                <th>Status</th>
                                                <th>Tenggat Waktu</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {group.projects.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="text-center">Tidak ada data projek</td>
                                                </tr>
                                            ) : (
                                                group.projects.map((item, index) => (
                                                    <tr key={index}>
                                                        <td>{item.prj_name}</td>
                                                        <td>{item.com_name}</td>
                                                        <td>{item.prj_category}</td>
                                                        <td>{renderBadge(item.ProjectStatus)}</td>
                                                        <td>{convertTimestampToDate(item.prj_planningenddate)}</td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <div className="col-lg-6">
                <div className="card table-responsive" style={{ position: "relative", height: "400px" }}>
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="card-title">Data Training</div>
                            <Button
                                classType="secondary me-2 px-4 py-2"
                                label="DETAIL"
                                onClick={() => handleDetailTrainingClick()}
                            />
                        </div>

                        {currentDataTotalTraining.length === 0 ? (
                            <div className="text-center">Tidak ada data training</div>
                        ) : (
                            <table className="table table-sm">
                                <thead>
                                    <tr>
                                        <th>Nama Training</th>
                                        <th>Perusahaan</th>
                                        <th>Kategori</th>
                                        <th>Status</th>
                                        <th>Tenggat Waktu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentDataTotalTraining.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.trn_name}</td>
                                            <td>{item.com_name}</td>
                                            <td>{item.trn_category}</td>
                                            <td>{renderBadge(item.TrainingStatus)}</td>
                                            <td>{convertTimestampToDate(item.trn_planningenddate)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataTable;
