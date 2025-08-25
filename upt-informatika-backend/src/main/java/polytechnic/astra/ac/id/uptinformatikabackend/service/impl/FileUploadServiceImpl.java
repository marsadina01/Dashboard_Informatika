package polytechnic.astra.ac.id.uptinformatikabackend.service.impl;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;
import polytechnic.astra.ac.id.uptinformatikabackend.service.FileUploadService;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class FileUploadServiceImpl implements FileUploadService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public String uploadFile(MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Berkas tidak ada/tidak valid.");
        }

        String fileName = "FILE_" +
                UUID.randomUUID().toString() +
                "_" +
                System.currentTimeMillis() +
                "." +
                StringUtils.getFilenameExtension(file.getOriginalFilename());

        // Create the directory if it doesn't exist
        Files.createDirectories(Paths.get(uploadDir));

        // Save the file
        File convertFile = new File(uploadDir + File.separator + fileName);
        try (FileOutputStream fos = new FileOutputStream(convertFile)) {
            fos.write(file.getBytes());
        }

        Map<String, String> result = new HashMap<>();
        result.put("Hasil", fileName);

        ObjectMapper mapper = new ObjectMapper();
        return mapper.writeValueAsString(result);
    }
}
