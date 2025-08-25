import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Card, Button, ProgressBar } from 'react-bootstrap';
import Label from "../part/Label";

const DetailAppsTraining = () => {
    const { trnId } = useParams();
    const navigate = useNavigate();
    const [dataTrainings, setDataTrainings] = useState([]);
    const [trainingInfo, setTrainingInfo] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTrainingData = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetDetailTraining", {
                    trn_id: trnId
                });

                if (response.data && response.data.length > 0) {
                    const formattedData = response.data.map(training => ({
                        ...training,
                        completion: parseFloat(training.completion)
                    }));

                    // Extract project info from the first object
                    const projectDetails = {
                        trn_name: formattedData[0].trn_name,
                        com_name: formattedData[0].com_name,
                        trn_semester: formattedData[0].trn_semester,
                        trn_tahunajar: formattedData[0].trn_tahunajar,
                    };

                    setDataTrainings(formattedData);
                    setTrainingInfo(projectDetails);
                } else {
                    console.error("Response data is empty");
                    setError("Tidak ada data");
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                setError("Failed to fetch data");
            } finally {
                setIsLoading(false);
            }
        };

        fetchTrainingData();
    }, [trnId]);

    const getVariant = (completion) => {
        if (completion < 30) return 'danger';
        if (completion < 60) return 'warning';
        if (completion < 90) return 'info';
        return 'success';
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

    const handleBackToDashboard = () => {
        navigate(-1); // Navigate back to the previous page (dashboard)
    };

    return (
        <div className="container-fluid mt-4 px-3 px-md-5">
            <div className="row">
                <div className="col-lg-12">
                    <Card className="shadow-lg mb-4">
                        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                            <h4 className="mb-0">Detail Training</h4>
                            <Button variant="light" onClick={handleBackToDashboard}>Kembali</Button>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <div className="row"> 
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="trn_name"
                                        title="Nama Training"
                                        data={trainingInfo.trn_name}
                                    />
                                </div>
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="com_name"
                                        title="Nama Company"
                                        data={trainingInfo.com_name}
                                    />
                                </div>
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="trn_semester"
                                        title="Semester"
                                        data={trainingInfo.trn_semester}
                                    />
                                </div>
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="trn_tahunajar"
                                        title="Tahun Ajar"
                                        data={trainingInfo.trn_tahunajar}
                                    />
                                </div>
                            </div>
                            {isLoading ? (
                                <div className="text-center mt-4">Loading...</div>
                            ) : error ? (
                                <div className="text-center mt-4">Error: {error}</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover table-bordered mb-0">
                                        <thead className="thead-dark">
                                            <tr className="text-center">
                                                <th>No</th>
                                                <th>Tanggal Review</th>
                                                <th>Persentase</th>
                                                <th>Notes</th>
                                                <th>Status</th>
                                                <th>Dibuat Oleh</th>
                                                <th>Diubah Oleh</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {dataTrainings.length > 0 ? (
                                                dataTrainings.map((item, index) => (
                                                    <tr key={index} className="text-center">
                                                        <td>{index + 1}</td>
                                                        <td>{convertTimestampToDate(item.dtr_reviewdate)}</td>
                                                        <td>
                                                            <ProgressBar 
                                                                now={item.dtr_percentage} 
                                                                label={`${item.dtr_percentage}%`} 
                                                                variant={getVariant(item.dtr_percentage)} 
                                                            />
                                                        </td>
                                                        <td>{item.dtr_notes}</td>
                                                        <td>{item.dtr_status}</td>
                                                        <td>{item.dtr_creaby}</td>
                                                        <td>{item.dtr_modiby}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="7" className="text-center">Data Tidak Ada</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default DetailAppsTraining;
