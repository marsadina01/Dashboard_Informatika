package polytechnic.astra.ac.id.uptinformatikabackend.service;

import java.util.Map;

public interface MasterCompanyService {
    String getCompany(Map<String, Object> data);
    String getListCompany(Map<String, Object> data);
    String getCompanyById(Map<String, Object> data);
    String createCompany(Map<String, Object> data);
    String editCompany(Map<String, Object> data);
    String deleteCompany(Map<String, Object> data);
}
