package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface DetailTrainingService {
    String getDataDtTraining(Map<String, Object> data);
    String getDataDtTrainingById(Map<String, Object> data);
    String getDetailDataDtTraining(Map<String, Object> data);
    String editDataDtTraining(Map<String, Object> data);
    String createDetailTraining(Map<String, Object> data);
    String setFailedDataDtTraining(Map<String, Object> data);
    String setProgressDataDtTraining(Map<String, Object> data);
    String setFinishDataDtTraining(Map<String, Object> data);
}
