package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.UtilitiesService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class UtilitiesServiceImpl implements UtilitiesService {

    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String login(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("sso_getAuthenticationDashboard",
                dataList.toArray(new String[0]));
        if (result == null || result.isEmpty() || result.equals("[]")) {
            return "{\"Status\":\"LOGIN FAILED\"}";
        }
        return result;
    }

    @Override
    public String getListMenu(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("all_getListMenu", dataList.toArray(new String[0]));
        return result;
    }
}
