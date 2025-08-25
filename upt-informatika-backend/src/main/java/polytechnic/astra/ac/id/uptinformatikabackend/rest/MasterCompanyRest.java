package polytechnic.astra.ac.id.uptinformatikabackend.rest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import polytechnic.astra.ac.id.uptinformatikabackend.config.EncodeData;
import polytechnic.astra.ac.id.uptinformatikabackend.service.MasterCompanyService;

import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("/api/MasterCompany")
public class MasterCompanyRest {
    @Autowired
    private MasterCompanyService masterCompanyService;

    @Autowired
    private EncodeData encodeData;

    @PostMapping("/getDataCompany")
    public ResponseEntity<String> getCompany(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterCompanyService.getCompany(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }
    }

    @PostMapping("/getListCompany")
    public ResponseEntity<String> getCompanies(@RequestBody Map<String, Object> data) {
        Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
        String result = masterCompanyService.getListCompany(encodedData);
        return ResponseEntity.ok().body(result);

        /*try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterCompanyService.getListCompany(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }*/
    }

    @PostMapping("/getDataCompanyById")
    public ResponseEntity<String> getCompanyById(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterCompanyService.getCompanyById(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }
    }

    @PostMapping("/CreateCompany")
    public ResponseEntity<String> createCompany(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterCompanyService.createCompany(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data", e);
        }
    }

    @PostMapping("/EditCompany")
    public ResponseEntity<String> editCompany(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterCompanyService.editCompany(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to edit data", e);
        }
    }

    @PostMapping("/DeleteCompany")
    public ResponseEntity<String> deleteCompany(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = masterCompanyService.deleteCompany(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to edit data", e);
        }
    }
}
