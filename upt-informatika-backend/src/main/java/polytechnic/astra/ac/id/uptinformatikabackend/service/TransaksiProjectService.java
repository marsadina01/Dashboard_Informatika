package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface TransaksiProjectService {
    String getProject(Map<String, Object> data);
    String getProjectById(Map<String, Object> data);
    String getQuantityApp(Map<String, Object> data);
    String getStatus(Map<String, Object> data);
    String cancelProject(Map<String, Object> data);
    String setStatusQuotation(Map<String, Object> data);
    String setStatusFailed(Map<String, Object> data);
    String setStatusPO(Map<String, Object> data);
    String setStatusOnProgress(Map<String, Object> data);
    String setStatusProgressDone(Map<String, Object> data);
    String getDetailProject(Map<String, Object> data);
    String editDataProject(Map<String, Object> data);
    String editDataProjectQuotation(Map<String, Object> data);
    String editDataProjectDone(Map<String, Object> data);
    String createProject(Map<String, Object> data);
}
