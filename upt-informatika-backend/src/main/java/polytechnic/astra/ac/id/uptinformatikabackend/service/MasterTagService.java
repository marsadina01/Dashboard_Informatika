package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface MasterTagService {
    String getTag(Map<String, Object> data);
    String getTagById(Map<String, Object> data);
    String getNameTag(Map<String, Object> data);
    String createTag(Map<String, Object> data);
    String editTag(Map<String, Object> data);
    String deleteTag(Map<String, Object> data);
    String getNameTagTraining(Map<String, Object> data);
}
