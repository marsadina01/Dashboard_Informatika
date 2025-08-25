package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.DetailTrainingService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class DetailTrainingServiceImpl implements DetailTrainingService{
    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String getDataDtTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDtTraining", dataList.toArray(new String[0]));
        return result;

    }

    @Override
    public String getDataDtTrainingById(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDtTrainingById", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDetailDataDtTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDetailDtTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataDtTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_editDetailTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createDetailTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createDetailTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setFailedDataDtTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusFailedDtTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setProgressDataDtTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusOnProgressDtTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setFinishDataDtTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusFinishDtTraining", dataList.toArray(new String[0]));
        return result;
    }
}
