package polytechnic.astra.ac.id.uptinformatikabackend.rest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import polytechnic.astra.ac.id.uptinformatikabackend.config.EncodeData;
import polytechnic.astra.ac.id.uptinformatikabackend.service.MasterRepositoryService;

import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("/api/MasterRepository")
public class MasterRepositoryRest {

    @Autowired
    private MasterRepositoryService masterRepositoryService;

    @Autowired
    private EncodeData encodeData;

    @PostMapping("/getDataRepository")
    public ResponseEntity<String> getRepository(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterRepositoryService.getRepository(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }
    }

    @PostMapping("/getDataRepositoryById")
    public ResponseEntity<String> getRepositoryById(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterRepositoryService.getRepositoryById(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }
    }

    @PostMapping("/CreateRepository")
    public ResponseEntity<String> createRepository(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterRepositoryService.createRepository(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }
    }

    @PostMapping("/EditRepository")
    public ResponseEntity<String> editRepository(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterRepositoryService.editRepository(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to edit data", e);
        }
    }

    @PostMapping("/DeleteRepository")
    public ResponseEntity<String> deleteRepository(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterRepositoryService.deleteRepository(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to edit data", e);
        }
    }
}
