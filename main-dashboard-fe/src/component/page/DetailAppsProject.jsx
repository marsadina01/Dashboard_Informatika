import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Card, Button, ProgressBar } from 'react-bootstrap';
import Label from "../part/Label";

const DetailAppsProject = () => {
    const { prjId } = useParams();
    const navigate = useNavigate();
    const [dataApps, setDataApps] = useState([]);
    const [projectInfo, setProjectInfo] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDataApps = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await axios.post("http://localhost:5255/api/Main/GetDataApps", {
                    prj_id: prjId
                });

                if (response.data && response.data.length > 0) {
                    const formattedData = response.data.map(app => ({
                        ...app,
                        percentage: parseFloat(app.percentage)
                    }));

                    // Extract project info from the first object
                    const projectDetails = {
                        prj_name: formattedData[0].prj_name,
                        com_name: formattedData[0].com_name,
                        prj_semester: formattedData[0].prj_semester,
                        prj_tahunajar: formattedData[0].prj_tahunajar,
                    };

                    setDataApps(formattedData);
                    setProjectInfo(projectDetails);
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

        fetchDataApps();
    }, [prjId]);

    const handleBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

    if (isLoading) {
        return <div className="text-center mt-4">Loading...</div>;
    }

    if (error) {
        return (
            <div className="container-fluid mt-4 px-3 px-md-5">
                <div className="row">
                    <div className="col-lg-12">
                        <Card className="shadow-lg mb-4">
                            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                                <h4 className="mb-0">Detail Aplikasi</h4>
                                <Button variant="light" onClick={handleBack}>Kembali</Button>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <div className="text-center mt-4">Error: {error}</div>
                            </Card.Body>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    const getVariant = (percentage) => {
        if (percentage < 30) return 'danger';
        if (percentage < 60) return 'warning';
        if (percentage < 90) return 'info';
        return 'success';
    };

    return (
        <div className="container-fluid mt-4 px-3 px-md-5">
            <div className="row">
                <div className="col-lg-12">
                    <Card className="shadow-lg mb-4">
                        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                            <h4 className="mb-0">Detail Aplikasi</h4>
                            <Button variant="light" onClick={handleBack}>Kembali</Button>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <div className="row"> 
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="prj_name"
                                        title="Nama Projek"
                                        data={projectInfo.prj_name}
                                    />
                                </div>
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="com_name"
                                        title="Nama Company"
                                        data={projectInfo.com_name}
                                    />
                                </div>
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="prj_semester"
                                        title="Semester"
                                        data={projectInfo.prj_semester}
                                    />
                                </div>
                                <div className="col-lg-3">
                                    <Label
                                        forLabel="prj_tahunajar"
                                        title="Tahun Ajar"
                                        data={projectInfo.prj_tahunajar}
                                    />
                                </div>
                            </div>
                            <div className="table-responsive">
                                <table className="table table-hover table-bordered mb-0">
                                    <thead className="thead-dark">
                                        <tr className="text-center">
                                            <th>No</th>
                                            <th>Nama Aplikasi</th>
                                            <th>Status</th>
                                            <th>Kompleksitas</th>
                                            <th>PIC</th>
                                            <th>Persentase</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataApps.length > 0 ? (
                                            dataApps.map((app, index) => (
                                                <tr key={index} className="text-center">
                                                    <td>{index + 1}</td>
                                                    <td className="text-left">{app.dtp_apps}</td>
                                                    <td className="text-left">{app.dtp_status}</td>
                                                    <td className="text-left">{app.dtp_complexity}</td>
                                                    <td className="text-left">{app.dtp_pic}</td>
                                                    <td>
                                                        <ProgressBar 
                                                            now={app.percentage} 
                                                            label={`${app.percentage}%`} 
                                                            variant={getVariant(app.percentage)} 
                                                        />
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="6" className="text-center">Data Tidak Ada</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default DetailAppsProject;
