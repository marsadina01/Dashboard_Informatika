import React, { useEffect, useState } from "react";
import { BsFillGrid3X3GapFill, BsPeopleFill } from 'react-icons/bs';
import PureCounter from "@srexi/purecounterjs";
import axios from "axios";
import UseFetch from "../util/UseFetch";

const Cards = ({ semester, tahunAjar }) => {
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [currentDataTotalProject, setCurrentDataTotalProject] = useState({});
    const [currentDataTotalTraining, setCurrentDataTotalTraining] = useState({});
    const [formDataProject, setFormDataProject] = useState({
        "Sedang Berlangsung": 0,
        Selesai: 0,
        Overdue: 0,
    });
    const [formDataTraining, setFormDataTraining] = useState({
        "Akan Dilaksanakan": 0,
        "Sedang Dilaksanakan": 0,
        Selesai: 0,
    });

    const fetchDataWithRetry_TotalProject = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetTotalOnGoingProject", {
                    semester: semester, 
                    tahunAjar: tahunAjar 
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching total project data:", error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    };

    const fetchDataWithRetry_TotalTraining = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetTotalOnGoingTraining", {
                    semester: semester, 
                    tahunAjar: tahunAjar 
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching total training data:", error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    };

    const fetchDataWithRetry_ProjectByStatus = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetTotalOnGoingProjectByStatus", {
                    semester: semester, 
                    tahunAjar: tahunAjar 
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching project data by status:", error);
                if (i < retries - 1) {
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw error;
                }
            }
        }
    };

    const fetchDataWithRetry_TrainingByStatus = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetTotalOnGoingTrainingByStatus", {
                    semester: semester, 
                    tahunAjar: tahunAjar 
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching training data by status:", error);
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
                const projectData = await fetchDataWithRetry_TotalProject();
                const trainingData = await fetchDataWithRetry_TotalTraining();

                if (projectData && projectData[0]) {
                    setCurrentDataTotalProject(projectData[0] || { TotalCount: 0 });
                }
                if (trainingData && trainingData[0]) {
                    setCurrentDataTotalTraining(trainingData[0] || { TotalCount: 0 });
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

        const fetchDataTotalByStatus = async () => {
            setIsError({ error: false, message: "" });
            setIsLoading(true);

            try {
                const projectStatusData = await fetchDataWithRetry_ProjectByStatus();
                const trainingStatusData = await fetchDataWithRetry_TrainingByStatus();

                if (projectStatusData && projectStatusData[0]) {
                    setFormDataProject(projectStatusData[0] || {
                        "Sedang Berlangsung": 0,
                        Selesai: 0,
                        Overdue: 0,
                    });
                }
                if (trainingStatusData && trainingStatusData[0]) {
                    setFormDataTraining(trainingStatusData[0] || {
                        "Akan Dilaksanakan": 0,
                        "Sedang Dilaksanakan": 0,
                        Selesai: 0,
                    });
                }
                // Re-initialize PureCounter after data update
                new PureCounter();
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
        fetchDataTotalByStatus();

        return () => {
            isMounted = false;
        };
    }, [semester, tahunAjar]);

    useEffect(() => {
        // Re-initialize PureCounter only if necessary
        if (!isLoading && !isError.error) {
            new PureCounter();
        }
    }, [currentDataTotalProject, formDataProject, currentDataTotalTraining, formDataTraining, isLoading, isError]);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError.error) {
        return <div>Error: {isError.message}</div>;
    }

    return (
        <>
            <div className="row">
                <div className="col-xxl-6 col-md-6">
                    <div className="card">
                        <div className="card-body bg-blue-sea">
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="text-white">
                                    <h2 className="card-title text-white mb-0">{currentDataTotalProject.TotalCount || 0} Projek</h2>
                                    <p className="period text-white mb-0">Periode: {semester} {tahunAjar}</p>
                                </div>
                                <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                                    <BsFillGrid3X3GapFill className='card_icon' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-md-6">
                    <div className="card">
                        <div className="card-body bg-blue-sea">
                            <div className="d-flex justify-content-between align-items-center">
                                <div className="text-white">
                                    <h2 className="card-title text-white mb-0">{currentDataTotalTraining.TotalCount || 0} Training</h2>
                                    <p className="period text-white mb-0">Periode: {semester} {tahunAjar}</p>
                                </div>
                                <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                                    <BsPeopleFill className='card_icon' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-xxl-2 col-md-4">
                    <div className="card">
                        <div className="card-body bg-primary">
                            <div className="d-flex flex-column justify-content-center align-items-center text-white">
                                <div className="counters">
                                <span data-purecounter-start="0" data-purecounter-end={formDataProject["Sedang Berlangsung"]} data-purecounter-duration="1" className="purecounter"></span>
                                </div>
                                <p>Sedang Berlangsung</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-2 col-md-4">
                    <div className="card">
                        <div className="card-body bg-success">
                            <div className="d-flex flex-column justify-content-center align-items-center text-white">
                                <div className="counters">
                                <span data-purecounter-start="0" data-purecounter-end={formDataProject.Selesai} data-purecounter-duration="1" className="purecounter"></span>
                                </div>
                                <p>Selesai</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-2 col-md-4">
                    <div className="card">
                        <div className="card-body bg-danger">
                            <div className="d-flex flex-column justify-content-center align-items-center text-white">
                                <div className="counters">
                                <span data-purecounter-start="0" data-purecounter-end={formDataProject.Overdue} data-purecounter-duration="1" className="purecounter"></span>
                                </div>
                                <p>Overdue</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-2 col-md-4">
                    <div className="card">
                        <div className="card-body bg-warning">
                            <div className="d-flex flex-column justify-content-center align-items-center text-white">
                                <div className="counters">
                                <span data-purecounter-start="0" data-purecounter-end={formDataTraining["Akan Dilaksanakan"]} data-purecounter-duration="1" className="purecounter"></span>
                                </div>
                                <p>Akan Dilaksanakan</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-2 col-md-4">
                    <div className="card">
                        <div className="card-body bg-primary">
                            <div className="d-flex flex-column justify-content-center align-items-center text-white">
                                <div className="counters">
                                <span data-purecounter-start="0" data-purecounter-end={formDataTraining["Sedang Dilaksanakan"]} data-purecounter-duration="1" className="purecounter"></span>
                                </div>
                                <p>Sedang Dilaksanakan</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xxl-2 col-md-4">
                    <div className="card">
                        <div className="card-body bg-success">
                            <div className="d-flex flex-column justify-content-center align-items-center text-white">
                                <div className="counters">
                                <span data-purecounter-start="0" data-purecounter-end={formDataTraining.Selesai} data-purecounter-duration="1" className="purecounter"></span>
                                </div>
                                <p>Selesai</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Cards;
