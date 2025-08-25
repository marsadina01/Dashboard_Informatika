package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface DetailProjectService {
    String getDataDtProjectById(Map<String, Object> data);
    String getDataDtProject(Map<String, Object> data);
    String getDetailDataDtProject(Map<String, Object> data);
    String createDataDtProject(Map<String, Object> data);
    String editDataDtProject(Map<String, Object> data);
    String setOnProgressDtProject(Map<String, Object> data);
    String setCancelDtProject(Map<String, Object> data);
    String setSubmitDataDtProject(Map<String, Object> data);
    String setInProgressDataDtProject(Map<String, Object> data);
    String setDoneDataDtProject(Map<String, Object> data);
    String setRevisionDataDtProject(Map<String, Object> data);
    String setOkDevDataDtProject(Map<String, Object> data);
    String setOkQaDataDtProject(Map<String, Object> data);
}
