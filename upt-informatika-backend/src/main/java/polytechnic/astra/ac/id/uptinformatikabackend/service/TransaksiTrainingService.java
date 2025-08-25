package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface TransaksiTrainingService {
    String getTraining(Map<String, Object> data);
    String getTrainingById(Map<String, Object> data);
    String getDetailTraining(Map<String, Object> data);
    String getStatus(Map<String, Object> data);
    String createTraining(Map<String, Object> data);
    String createStatusQuatation(Map<String, Object> data);
    String createStatusCancel(Map<String, Object> data);
    String createStatusDone(Map<String, Object> data);
    String createStatusPo(Map<String, Object> data);
    String editDataTraining(Map<String, Object> data);
    String setStatusPO(Map<String, Object> data);
    String setStatusOnProgress(Map<String, Object> data);
    String editDataTrainingDone(Map<String, Object> data);
    String setStatusDone(Map<String, Object> data);
}
