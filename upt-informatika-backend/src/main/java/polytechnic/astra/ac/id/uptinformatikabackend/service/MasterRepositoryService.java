package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface MasterRepositoryService {
    String getRepository(Map<String, Object> data);
    String getRepositoryById(Map<String, Object> data);
    String createRepository(Map<String, Object> data);
    String editRepository(Map<String, Object> data);
    String deleteRepository(Map<String, Object> data);
}
