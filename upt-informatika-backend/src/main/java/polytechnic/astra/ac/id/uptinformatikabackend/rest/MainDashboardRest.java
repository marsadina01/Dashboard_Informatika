package polytechnic.astra.ac.id.uptinformatikabackend.rest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import polytechnic.astra.ac.id.uptinformatikabackend.config.EncodeData;
import polytechnic.astra.ac.id.uptinformatikabackend.service.MainDashboardService;

import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("/api/Main")
public class MainDashboardRest {
    @Autowired
    private MainDashboardService dashboardService;
    @Autowired
    private EncodeData encodeData;

    @GetMapping("/GetDashboardCounts")
    public ResponseEntity<String> getDashboardCounts() {
        try {
            String result = dashboardService.getDashboardCounts();
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to create data", e);
        }
    }

    @PostMapping("/getDataCarouselProject")
    public ResponseEntity<String> getDataCarouselProject(@RequestParam("slideId") int slideId) {
        try {
            String result = dashboardService.getDataCarouselProject(slideId);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project", e);
        }
    }

    @PostMapping("/getDataCarouselTraining")
    public ResponseEntity<String> getDataCarouselTraining(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getDataCarouselTraining(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data training", e);
        }
    }
    @PostMapping("/GetCarouselProject")
    public ResponseEntity<String> getCarouselProject(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getCarouselProject(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data carousel project", e);
        }
    }

    @PostMapping("/GetProjectCategory")
    public ResponseEntity<String> getProjectCategory(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getProjectCategory(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetTrainingCategory")
    public ResponseEntity<String> getTrainingCategory(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getTrainingCategory(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetMhsQty")
    public ResponseEntity<String> getMahasiswaQty(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getMhsQty(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetTotalOnGoingProject")
    public ResponseEntity<String> getTotalOnGoingProject(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getTotalOnGoingProject(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetTotalOnGoingTraining")
    public ResponseEntity<String> getTotalOnGoingTraining(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getTotalOnGoingTraining(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetTotalOnGoingProjectByStatus")
    public ResponseEntity<String> getTotalOnGoingProjectByStatus(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getTotalOnGoingProjectByStatus(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetTotalOnGoingTrainingByStatus")
    public ResponseEntity<String> getTotalOnGoingTrainingByStatus(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getTotalOnGoingTrainingByStatus(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetProjectData")
    public ResponseEntity<String> getProjectData(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getProjectData(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetTrainingData")
    public ResponseEntity<String> getTrainingData(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getTrainingData(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetAllDataProjekEksternal")
    public ResponseEntity<String> getAllDataProjekEksternal(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getAllProjectDataEksternal(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetAllDataProjekInternal")
    public ResponseEntity<String> getAllDataProjekInternal(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getAllProjectDataInternal(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetDataApps")
    public ResponseEntity<String> getDataApps(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getDetailApps(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetAllDataTraining")
    public ResponseEntity<String> getAllTraining(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getAllTraining(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }

    @PostMapping("/GetDetailTraining")
    public ResponseEntity<String> getDetailTraining(@RequestBody Map<String, Object> data) {
        try {
            String result = dashboardService.getDetailTraining(data);
            return ResponseEntity.ok().body(result);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Failed to get data project category", e);
        }
    }
}
