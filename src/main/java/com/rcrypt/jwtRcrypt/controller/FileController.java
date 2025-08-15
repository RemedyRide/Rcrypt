package com.rcrypt.jwtRcrypt.controller;

import com.rcrypt.jwtRcrypt.model.FileMetadata;
import com.rcrypt.jwtRcrypt.repository.FileMetadataRepository;
import com.rcrypt.jwtRcrypt.util.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RestController
@RequestMapping("/api/files")
public class FileController {

    private final FileMetadataRepository fileRepository;
    private final JwtUtil jwtUtil;

    public FileController(FileMetadataRepository fileRepository, JwtUtil jwtUtil) {
        this.fileRepository = fileRepository;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping
    public ResponseEntity<?> getUserFiles(@CookieValue(name = "jwt", required = false) String token) {
        if (token == null || token.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("error", "Missing token"));
        }

        try {
            String userId = jwtUtil.validateTokenAndGetId(token);
            List<FileMetadata> files = fileRepository.findByUploadedBy(userId);

            return ResponseEntity.ok(Map.of("files", files));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid or expired token"));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFile(
            @PathVariable String id,
            @CookieValue(name = "jwt", required = false) String token) {

        if (token == null || token.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("error", "Missing token"));
        }

        try {
            String userId = jwtUtil.validateTokenAndGetId(token);

            // find file by the id
            FileMetadata file = fileRepository.findById(id).orElse(null);
            if (file == null) {
                return ResponseEntity.status(404).body(Map.of("error", "File not found"));
            }

            // check who owns the file
            if (!file.getUploadedBy().equals(userId)) {
                return ResponseEntity.status(403).body(Map.of("error", "Not authorized to delete this file"));
            }

            // delete file from all locations
            fileRepository.delete(file);

            return ResponseEntity.ok(Map.of("message", "File deleted successfully"));

        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid or expired token"));
            
        }
    }
}