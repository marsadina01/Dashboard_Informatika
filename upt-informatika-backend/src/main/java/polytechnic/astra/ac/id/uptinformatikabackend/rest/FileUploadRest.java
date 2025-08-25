package polytechnic.astra.ac.id.uptinformatikabackend.rest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import polytechnic.astra.ac.id.uptinformatikabackend.service.FileUploadService;

@RestController
@RequestMapping("/api/Upload")
public class FileUploadRest {

    @Autowired
    private FileUploadService fileUploadService;

    @PostMapping("/UploadFile")
    public ResponseEntity<String> uploadFile(@RequestParam("file") MultipartFile file) {
        try {
            String result = fileUploadService.uploadFile(file);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }
}
