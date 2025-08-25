package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface MainDashboardService {
    String getDashboardCounts();
    String getDataCarouselProject(int slideId);
    String getDataCarouselTraining(Map<String, Object> data);
    String getCarouselProject(Map<String, Object> data);
    String getProjectCategory(Map<String, Object> data);
    String getTrainingCategory(Map<String, Object> data);
    String getMhsQty(Map<String, Object> data);
    String getTotalOnGoingProject(Map<String, Object> data);
    String getTotalOnGoingTraining(Map<String, Object> data);
    String getTotalOnGoingProjectByStatus(Map<String, Object> data);
    String getTotalOnGoingTrainingByStatus(Map<String, Object> data);
    String getProjectData(Map<String, Object> data);
    String getTrainingData(Map<String, Object> data);
    String getAllProjectDataEksternal(Map<String, Object> data);
    String getAllProjectDataInternal(Map<String, Object> data);
    String getDetailApps(Map<String, Object> data);
    String getAllTraining(Map<String, Object> data);
    String getDetailTraining(Map<String, Object> data);
}
