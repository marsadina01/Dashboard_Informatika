package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.TransaksiProjectService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class TransaksiProjectServiceImpl implements TransaksiProjectService {
    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String getProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getProjectById(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataProjectById", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getQuantityApp(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataQtyApps", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getStatus(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getStatusProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String cancelProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusCancelProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusQuotation(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_insertQuotationProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusPO(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_insertPurchaseOrderProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusOnProgress(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusPoProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusProgressDone(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusDoneProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String setStatusFailed(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_setStatusFailedProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_editDataProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataProjectQuotation(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_UpdateQuotationProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editDataProjectDone(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createProjectStatusDone", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getDetailProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataDetailProject", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createProject(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createProject", dataList.toArray(new String[0]));
        return result;
    }
}
