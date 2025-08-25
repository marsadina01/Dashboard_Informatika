package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.DashboardService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class DashboardServiceImpl implements DashboardService {
    @Autowired
    PolmanAstraRepository polmanAstraRepository;
    @Override
    public String getDashboardCounts(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDashboardCounts", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getChartProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getChartProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getChartProject2(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getChartProject2", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getChartTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getChartTraining", dataList.toArray(new String[0]));
        return result;
    }
}
