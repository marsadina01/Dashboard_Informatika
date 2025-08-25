package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.DetailProjectService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class DetailProjectServiceImpl implements DetailProjectService {
    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String getDataDtProjectById(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDtProjectById", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDtProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDetailDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDetailDtProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createDetailProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_editDetailProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setOnProgressDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusOnProgressApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setCancelDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusCancelApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setSubmitDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusSubmitApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setInProgressDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusInProgressApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setDoneDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusDoneApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setRevisionDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusRevisionApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setOkDevDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusOkDevApp", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setOkQaDataDtProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusOkQaApp", dataList.toArray(new String[0]));
        return result;
    }
}
