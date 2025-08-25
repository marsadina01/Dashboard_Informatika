import { useEffect, useRef, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement} from 'chart.js';
import 'chart.js/auto';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { API_LINK } from "../../util/Constants";
import UseFetch from "../../util/UseFetch";
import Loading from "../../part/Loading";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from "axios";

ChartJS.register(CategoryScale, LinearScale, BarElement);

export default function BerandaIndex() {
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [tanggalawal, setTanggalAwal] = useState("");
  const [tanggalakhir, setTanggalAkhir] = useState("");

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: []
  });
  const [trainingChartData, setTrainingChartData] = useState({
    labels: [],
    datasets: []
  });

  const formDataRef = useRef({
    Project: 0,
    Training: 0,
    Application: 0,
    Company: 0,
  });

  const formDataRefProject = useRef({
    on_prospect: 0,
    quotation: 0,
    PO: 0,
    on_progress: 0,
    done: 0,
    failed: 0,
    cancel: 0,
  });

  const formDataRefTraining = useRef({
    quotation: 0,
    on_progress: 0,
    on_prospect: 0,
    PO: 0,
    done: 0,
    failed: 0,
    cancel: 0,
  });

  const chartRef = useRef(null);
  const trainingChartRef = useRef(null);

  const downloadChart = async (format, chartRef) => {
    const chart = chartRef.current;
    const canvas = chart.canvas;

    if (format === 'jpg' || format === 'png') {
      const image = canvas.toDataURL(`image/${format}`);
      const link = document.createElement('a');
      link.href = image;
      link.download = `chart.${format}`;
      link.click();
    } else if (format === 'pdf') {
      const pdf = new jsPDF();
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 10, 10);
      pdf.save('chart.pdf');
    } else if (format === 'xlsx') {
      const data = chart.data.datasets[0].data.map((value, index) => ({
        label: chart.data.labels[index],
        value: value,
      }));
      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Chart Data');
      XLSX.writeFile(workbook, 'chart.xlsx');
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchData_rightBar = async () => {
        setIsLoading(true);
        try {
            const data = await fetchDataWithRetry_rightBar();
            
            if (isMounted) {
                if (data) {
                  formDataRef.current = { ...formDataRef.current, ...data[0] };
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
                setIsLoading(false);
            }
        }
    };

    const fetchDataWithRetry_rightBar = async (retries = 10, delay = 5000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await axios.post("http://localhost:5255/api/Dashboard/GetDashboardCounts", {});
                console.log("progress = " , response)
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
    
  }, []);

  const fetchDataWithRetry_rightBar = async (retries = 10, delay = 5000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await axios.post("http://localhost:5255/api/Dashboard/GetChartProject", {
          tanggalawal: tanggalawal,
          tanggalakhir: tanggalakhir
        });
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

  useEffect(() => {
    let isMounted = true;
    const fetchData_rightBar = async () => {
      setIsLoading(true);
      try {
        const data = await fetchDataWithRetry_rightBar();

        if (isMounted) {
          if (data) {
            formDataRefProject.current = { ...formDataRefProject.current, ...data[0] };
            setChartData({
              labels: ["on_prospect", "quotation", "PO", "on_progress", "done", "failed", "cancel"],
              datasets: [
                {
                  label: 'Data Project',
                  data: [
                    formDataRefProject.current.on_prospect,
                    formDataRefProject.current.quotation,
                    formDataRefProject.current.PO,
                    formDataRefProject.current.on_progress,
                    formDataRefProject.current.done,
                    formDataRefProject.current.failed,
                    formDataRefProject.current.cancel,
                  ],
                  backgroundColor: [
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)'
                  ],
                  borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)', 
                    'rgba(54, 162, 235, 1)'
                  ],
                  borderWidth: 1,
                },
              ],
            });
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
          setIsLoading(false);
        }
      }
    };

    if (tanggalawal && tanggalakhir) {
      fetchData_rightBar();
    }

    return () => {
      isMounted = false; 
    };
  }, [tanggalawal, tanggalakhir]);

  const fetchDataWithRetry_rightBarTraining = async (retries = 10, delay = 5000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await axios.post("http://localhost:5255/api/Dashboard/GetChartTraining", {
          tanggalawal: tanggalawal,
          tanggalakhir: tanggalakhir
        });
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

  useEffect(() => {
    let isMounted = true;

    const fetchData_rightBar = async () => {
      setIsLoading(true);
      try {
        const data = await fetchDataWithRetry_rightBarTraining();

        if (isMounted) {
          if (data) {
            formDataRefTraining.current = { ...formDataRefTraining.current, ...data[0] };
            setTrainingChartData({
              labels: ["on_prospect", "quotation", "PO", "on_progress", "done", "failed", "cancel"],
              datasets: [
                {
                  label: 'Data Training',
                  data: [
                    formDataRefTraining.current.on_prospect,
                    formDataRefTraining.current.quotation,
                    formDataRefTraining.current.PO,
                    formDataRefTraining.current.on_progress,
                    formDataRefTraining.current.done,
                    formDataRefTraining.current.failed,
                    formDataRefTraining.current.cancel,
                  ],
                  backgroundColor: [
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(54, 162, 235, 0.8)'
                  ],
                  borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(54, 162, 235, 1)', 
                    'rgba(54, 162, 235, 1)'
                  ],
                  borderWidth: 1,
                },
              ],
            });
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
          setIsLoading(false);
        }
      }
    };

    if (tanggalawal && tanggalakhir) {
      fetchData_rightBar();
    }

    return () => {
      isMounted = false; 
    };
  }, [tanggalawal, tanggalakhir]);

  const yAxisOptions = {
    ticks: {
      callback: function(value, index, values) {
        return value.toFixed(0);
      }
    }
  };

  if (isLoading) return <Loading />;

  return (
    <>
      
      <div className="row">
        <div className="col-lg-6 col-xl-3 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div className="me-3">
                  <div className="text-white-75 medium">Company</div>
                  <div className="text-lg fw-bold" style={{ fontSize: '2rem' }}>{formDataRef.current.Company}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-3 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div className="me-3">
                  <div className="text-white-75 medium">Application</div>
                  <div className="text-lg fw-bold" style={{ fontSize: '2rem' }}>{formDataRef.current.Application}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-3 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div className="me-3">
                  <div className="text-white-75 medium">Project</div>
                  <div className="text-lg fw-bold" style={{ fontSize: '2rem' }}>{formDataRef.current.Project}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-3 mb-4">
          <div className="card bg-primary text-white h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div className="me-3">
                  <div className="text-white-75 medium">Training</div>
                  <div className="text-lg fw-bold" style={{ fontSize: '2rem' }}>{formDataRef.current.Training}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between">
          <div className="col-6 mb-4">
            <div className="chart-container" style={{ position: "relative", width: "100%", height: "400px" }}>
              <div className="d-flex justify-content">
                <div className="mb-3">
                  <label className="form-label fw-bold">Periode : </label>
                </div><span>&nbsp;</span><span>&nbsp;</span>
                <div>
                  <DatePicker
                    selected={tanggalawal}
                    onChange={(date) => setTanggalAwal(date)}
                    selectsStart
                    startDate={tanggalawal}
                    endDate={tanggalakhir}
                    placeholderText="Pilih Tanggal Awal"
                  />
                  <span>&nbsp;</span>
                  <DatePicker
                    selected={tanggalakhir}
                    onChange={(date) => setTanggalAkhir(date)}
                    selectsEnd
                    startDate={tanggalawal}
                    endDate={tanggalakhir}
                    placeholderText="Pilih Tanggal Akhir"
                  />
                </div><span>&nbsp;</span>
                <div className="dropdown">
                  <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false"></button>
                  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                    <li><button className="dropdown-item" onClick={() => downloadChart('jpg', chartRef)}>Download JPG</button></li>
                    <li><button className="dropdown-item" onClick={() => downloadChart('png', chartRef)}>Download PNG</button></li>
                    <li><button className="dropdown-item" onClick={() => downloadChart('pdf', chartRef)}>Download PDF</button></li>
                    <li><button className="dropdown-item" onClick={() => downloadChart('xlsx', chartRef)}>Download Excel</button></li>
                  </ul>
                </div>
              </div><br />
              {isLoading ? (
                <Loading />
              ) : isError ? (
                <Error/>
              ) : (
                <Bar ref={chartRef} data={chartData} options={{ scales: { y: yAxisOptions } }} />
              )}
            </div>
          </div>
          <div className="col-6 mb-4">
            <div className="chart-container" style={{ position: "relative", width: "100%", height: "400px" }}>
              <div className="d-flex justify-content">
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Periode : 
                  </label>
                </div><span>&nbsp;</span><span>&nbsp;</span>
                <div>
                  <DatePicker
                    selected={tanggalawal}
                    onChange={(date) => setTanggalAwal(date)}
                    selectsStart
                    startDate={tanggalawal}
                    endDate={tanggalakhir}
                    placeholderText="Pilih Tanggal Awal"
                  />
                  <span>&nbsp;</span>
                  <DatePicker
                    selected={tanggalakhir}
                    onChange={(date) => setTanggalAkhir(date)}
                    selectsEnd
                    startDate={tanggalawal}
                    endDate={tanggalakhir}
                    placeholderText="Pilih Tanggal Akhir"
                  />
                </div><span>&nbsp;</span>
                <div className="dropdown">
                  <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false"></button>
                  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                    <li><button className="dropdown-item" onClick={() => downloadChart('jpg', trainingChartRef)}>Download JPG</button></li>
                    <li><button className="dropdown-item" onClick={() => downloadChart('png', trainingChartRef)}>Download PNG</button></li>
                    <li><button className="dropdown-item" onClick={() => downloadChart('pdf', trainingChartRef)}>Download PDF</button></li>
                    <li><button className="dropdown-item" onClick={() => downloadChart('xlsx', trainingChartRef)}>Download Excel</button></li>
                  </ul>
                </div>
              </div><br />
              {isLoading ? (
                <Loading/>
              ) : isError ? (
                <Error/>
              ) : (
                <Bar ref={trainingChartRef} data={trainingChartData} options={{ scales: { y: yAxisOptions } }} />
              )}
            </div>
          </div>
        </div>
      </div> 
    </>
  );
}
