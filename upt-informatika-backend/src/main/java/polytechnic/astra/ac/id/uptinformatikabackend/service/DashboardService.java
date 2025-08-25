package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface DashboardService {
    String getDashboardCounts(Map<String, Object> data);
    String getChartProject(Map<String, Object> data);
    String getChartProject2(Map<String, Object> data);
    String getChartTraining(Map<String, Object> data);
}