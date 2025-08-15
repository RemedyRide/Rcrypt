package com.rcrypt.jwtRcrypt.controller;

import com.rcrypt.jwtRcrypt.S3Service.S3Service;
import com.rcrypt.jwtRcrypt.model.FileMetadata;
import com.rcrypt.jwtRcrypt.repository.FileMetadataRepository;
import com.rcrypt.jwtRcrypt.util.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RestController
@RequestMapping("/api/upload")
public class UploadController {

    private final S3Service s3Service;
    private final JwtUtil jwtUtil;
    private final FileMetadataRepository fileRepository;

    public UploadController(S3Service s3Service, JwtUtil jwtUtil, FileMetadataRepository fileRepository) {
        this.s3Service = s3Service;
        this.jwtUtil = jwtUtil;
        this.fileRepository = fileRepository;
    }

    @PostMapping()
    public ResponseEntity<String> uploadFile(@RequestParam("file") MultipartFile file,
                                             @CookieValue("jwt") String token) {
        try {
            String userId = jwtUtil.validateTokenAndGetId(token);

            // upload to s3 and get the url
            String url = s3Service.uploadFile(file, userId);

            // save data to mongo
            FileMetadata metadata = new FileMetadata(
                    file.getOriginalFilename(),
                    file.getSize(),
                    url,
                    userId
            );
            fileRepository.save(metadata);

            return ResponseEntity.ok(url);
        } catch (Exception e) {

            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Upload failed: " + e.getMessage());
        }
    }
}
