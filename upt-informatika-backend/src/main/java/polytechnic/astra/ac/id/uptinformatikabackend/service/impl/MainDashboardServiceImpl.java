package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.MainDashboardService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class MainDashboardServiceImpl implements MainDashboardService {
    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String getDashboardCounts() {
        String[] parameters = new String[0]; // Tidak ada parameter yang diperlukan
        String result = polmanAstraRepository.callProcedure("uin_getDashboardCounts", parameters);
        return result;
    }

    @Override
    public String getDataCarouselProject(int slideId) {
        // Assuming you don't need any additional data from the frontend
        // You can directly pass the slideId to your repository method
        String result = polmanAstraRepository.callProcedure("uin_geGrafikData_Project", new String[] {String.valueOf(slideId)});
        return result;
    }

    @Override
    public String getDataCarouselTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_geGrafikData_Training", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getCarouselProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getProjectDataCarousel", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getProjectCategory(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getProjectCategoryCount", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTrainingCategory(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getTrainingCategoryCount", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getMhsQty(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getSumMhsQtyOnProgress", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTotalOnGoingProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getTotalStatusCounts_Project", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTotalOnGoingTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getTotalStatusCounts_Training", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTotalOnGoingProjectByStatus(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getCountStatus_Projects", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTotalOnGoingTrainingByStatus(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getCountStatus_Training", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getProjectData(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getProjectData", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTrainingData(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getTrainingData", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getAllProjectDataEksternal(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getAllDataProjectChartEksternal", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getAllProjectDataInternal(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getAllDataProjectChartInternal", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDetailApps(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getPersentageApps_Project", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getAllTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getData_Training", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDetailTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getAllDataTraining", dataList.toArray(new String[0]));
        return result;
    }
}

