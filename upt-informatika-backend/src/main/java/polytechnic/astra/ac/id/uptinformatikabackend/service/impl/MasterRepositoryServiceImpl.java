package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import polytechnic.astra.ac.id.uptinformatikabackend.repository.PolmanAstraRepository;
import polytechnic.astra.ac.id.uptinformatikabackend.service.MasterRepositoryService;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class MasterRepositoryServiceImpl implements MasterRepositoryService {
    @Autowired
    PolmanAstraRepository polmanAstraRepository;

    @Override
    public String getRepository(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataRepository", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String getRepositoryById(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_getDataRepositoryById", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String createRepository(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_createRepository", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String editRepository(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_editRepository", dataList.toArray(new String[0]));
        return result;
    }

    @Override
    public String deleteRepository(Map<String, Object> data) {
        List<String> dataList = new ArrayList<>();
        for (Map.Entry<String, Object> entry : data.entrySet()) {
            dataList.add(entry.getValue().toString());
        }
        String result = polmanAstraRepository.callProcedure("uin_deleteRepository", dataList.toArray(new String[0]));
        return result;
    }
}
