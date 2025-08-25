package polytechnic.astra.ac.id.uptinformatikabackend.rest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import polytechnic.astra.ac.id.uptinformatikabackend.config.EncodeData;
import polytechnic.astra.ac.id.uptinformatikabackend.service.UtilitiesService;

import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("/api/Utilities")
public class UtilitiesRest {
    @Autowired
    private UtilitiesService utilitiesService;

    @Autowired
    private EncodeData encodeData;

    @PostMapping("/Login")
    public ResponseEntity<String> login(@RequestBody Map<String, Object> data) {
        try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = utilitiesService.login(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to login", e);
        }
    }

    @PostMapping("/GetListMenu")
    public ResponseEntity<String> getListMenu(@RequestBody Map<String, Object> data) {
        Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
        String result = utilitiesService.getListMenu(encodedData);
        return ResponseEntity.ok().body(result);

        /*try {
            Map<String, Object> encodedData = encodeData.htmlEncodeObject(data);
            String result = utilitiesService.getListMenu(encodedData);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get list menu :" + e.getMessage(), e);
        }*/
    }
}
