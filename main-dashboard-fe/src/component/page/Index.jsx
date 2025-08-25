import React, { useState, useEffect } from "react";
import Cards from "./Cards";
import DataTable from "./DataTable";
import PieChart from "./PieChart";
import Dropdown from "../part/Dropdown";

const listSemester = [
    { Value: "Ganjil", Text: "Ganjil" },
    { Value: "Genap", Text: "Genap" },
];

const listTahun = [
    { Value: "2021/2022", Text: "2021/2022" },
    { Value: "2022/2023", Text: "2022/2023" },
    { Value: "2023/2024", Text: "2023/2024" },
    { Value: "2024/2025", Text: "2024/2025" },
];

const Index = () => {
    const [semester, setSemester] = useState("Ganjil");
    const [tahunAjar, setTahunAjar] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Effect to handle auto-refresh when dropdown values change
    useEffect(() => {
        if (semester && tahunAjar) {
            // Set loading to true before refreshing
            setIsLoading(true);

            // Simulate a data fetch
            const fetchData = async () => {
                try {
                    // Simulate a delay for loading state (replace with actual data fetching)
                    await new Promise(resolve => setTimeout(resolve, 1000));
                } finally {
                    // Set loading to false after data is fetched
                    setIsLoading(false);
                }
            };

            fetchData();
        }
    }, [semester, tahunAjar]);

    return (
        <div className="container-fluid mt-4 px-5">
            <div className="row">
                <div className="col-lg-9">
                    <Dropdown
                        label="Semester"
                        forInput="semester"
                        isRequired
                        arrData={listSemester}
                        defaultValue={semester}
                        onChange={(e) => setSemester(e.target.value)}
                    />
                </div>
                <div className="col-lg-3">
                    <Dropdown
                        label="Tahun Ajar"
                        forInput="tahunAjar"
                        type="semua"
                        isRequired
                        arrData={listTahun}
                        onChange={(e) => setTahunAjar(e.target.value)}
                    />
                </div>
            </div>
            {/* Show loading indicator */}
            {isLoading ? (
                <div className="text-center mt-4">
                    <p>Loading...</p>
                </div>
            ) : (
                <>
                    <Cards semester={semester} tahunAjar={tahunAjar} />
                    <DataTable semester={semester} tahunAjar={tahunAjar} />
                    <PieChart semester={semester} tahunAjar={tahunAjar} />
                </>
            )}
        </div>
    );
};

export default Index;
