import React, { useState, useEffect, useRef } from "react";
import { Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';
import axios from "axios";

// Register the elements and chart types
ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

const PieChart = ({ semester, tahunAjar }) => {
    const [isError, setIsError] = useState({ error: false, message: "" });
    const [isLoading, setIsLoading] = useState(true);
    const [projectPie, setProjectPie] = useState(null);
    const [trainingPie, setTrainingPie] = useState(null);
    const dataProjek = useRef({
        Eksternal: 0,
        Internal: 0,
    });
    const dataTraining = useRef({
        Offline: 0,
        Online: 0,
        Hybrid: 0,
    });

    const fetchDataWithRetry_rightBarProject = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetProjectCategory", {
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

    const fetchDataWithRetry_rightBarTraining = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetTrainingCategory", {
                    semester: semester, 
                    tahunAjar: tahunAjar 
                });
                if (response.data && response.data.length > 0) {
                    return response.data;
                }
            } catch (error) {
                console.error("Error fetching training data:", error);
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
            setIsLoading(true);
            try {
                const response = await fetchDataWithRetry_rightBarProject();
                if (response && response[0]) {
                    dataProjek.current = { ...dataProjek.current, ...response[0] };
                    const total = dataProjek.current.Eksternal + dataProjek.current.Internal;
                    const percentages = {
                        Eksternal: total ? Math.round((dataProjek.current.Eksternal / total) * 100) : 0,
                        Internal: total ? Math.round((dataProjek.current.Internal / total) * 100) : 0,
                    };

                    const pieData = {
                        labels: [`Eksternal (${percentages.Eksternal}%)`, `Internal (${percentages.Internal}%)`],
                        datasets: [
                            {
                                label: 'Counts',
                                data: [dataProjek.current.Eksternal, dataProjek.current.Internal],
                                backgroundColor: [
                                    'rgba(57, 131, 168, 0.6)',
                                    'rgba(221, 217, 207, 1)',
                                ],
                                borderColor: [
                                    'rgba(26, 78, 121, 1)',
                                    'rgba(126, 134, 122, 1)',
                                ],
                                borderWidth: 1,
                            },
                        ],
                    };

                    if (isMounted) {
                        setProjectPie(pieData);
                    }
                } else {
                    throw new Error("Invalid response data structure or missing properties Eksternal and Internal");
                }
            } catch (error) {
                if (isMounted) {
                    setIsError({ error: true, message: error.message });
                    console.error("Fetch error:", error);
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

    }, [semester, tahunAjar]);

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            setIsLoading(true);
            try {
                const response = await fetchDataWithRetry_rightBarTraining();
                if (response && response[0]) {
                    dataTraining.current = { ...dataTraining.current, ...response[0] };
                    const total = dataTraining.current.Offline + dataTraining.current.Online + dataTraining.current.Hybrid;
                    const percentages = {
                        Offline: total ? Math.round((dataTraining.current.Offline / total) * 100) : 0,
                        Online: total ? Math.round((dataTraining.current.Online / total) * 100) : 0,
                        Hybrid: total ? Math.round((dataTraining.current.Hybrid / total) * 100) : 0
                    };

                    const pieData = {
                        labels: [
                            `Offline (${percentages.Offline}%)`,
                            `Online (${percentages.Online}%)`,
                            `Hybrid (${percentages.Hybrid}%)`
                        ],
                        datasets: [
                            {
                                label: 'Counts',
                                data: [dataTraining.current.Offline, dataTraining.current.Online, dataTraining.current.Hybrid],
                                backgroundColor: [
                                    'rgba(57, 131, 168, 0.6)',
                                    'rgba(221, 217, 207, 1)',
                                    'rgba(17, 45, 67, 0.6)',
                                ],
                                borderColor: [
                                    'rgba(26, 78, 121, 1)',
                                    'rgba(126, 134, 122, 1)',
                                    'rgba(17, 45, 67, 0.6)',
                                ],
                                borderWidth: 1,
                            },
                        ],
                    };

                    if (isMounted) {
                        setTrainingPie(pieData);
                    }
                } else {
                    throw new Error("Invalid response data structure or missing properties Offline, Online, or Hybrid");
                }
            } catch (error) {
                if (isMounted) {
                    setIsError({ error: true, message: error.message });
                    console.error("Fetch error:", error);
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

    }, [semester, tahunAjar]);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (isError.error) {
        return <div>Error: {isError.message}</div>;
    }

    const pieOptions = {
        responsive: true,
        maintainAspectRatio: false,
    };

    return (
        <div className="row">
            <div className="col-lg-6">
                <div className="card" style={{ position: "relative", height: "300px", color: "white" }}>
                    <div className="card-header">
                        Persentase Jumlah Aplikasi berdasarkan Kategori
                    </div>
                    <div className="card-body" style={{ position: "relative", height: "100%" }}>
                        {projectPie ? <Pie data={projectPie} options={pieOptions} /> : <div>Tidak ada data</div>}
                    </div>
                </div>
            </div>
            <div className="col-lg-6">
                <div className="card" style={{ position: "relative", height: "300px", color: "white" }}>
                    <div className="card-header">
                        Persentase Jumlah Training berdasarkan Kategori
                    </div>
                    <div className="card-body" style={{ position: "relative", height: "100%" }}>
                        {trainingPie ? <Pie data={trainingPie} options={pieOptions} /> : <div>Tidak ada data</div>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PieChart;
