package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.TransaksiTrainingService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
@Service
@Transactional
public class TransaksiTrainingServicelmpl implements TransaksiTrainingService {
    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String getTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getTrainingById(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataTrainingById", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDetailTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDetailTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getStatus(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getStatusTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createStatusQuatation(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_insertQuotationTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createStatusCancel(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusCancelTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createStatusDone(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_insertEvaluationTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createStatusPo(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusPoTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataTraining(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_editDataTraining", dataList.toArray(new String[0]));
        return result;

    }

    @Override
    public String setStatusPO(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_insertPurchaseOrderTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusOnProgress(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusPoTraining", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataTrainingDone(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createTrainingStatusDone", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusDone(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusDoneTraining", dataList.toArray(new String[0]));
        return result;
    }
}
