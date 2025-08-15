package com.rcrypt.jwtRcrypt.repository;

import com.rcrypt.jwtRcrypt.model.FileMetadata;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface FileMetadataRepository extends MongoRepository<FileMetadata, String> {
    List<FileMetadata> findByUploadedBy(String uploadedBy);
}