package com.rcrypt.jwtRcrypt.S3Service;

import com.rcrypt.jwtRcrypt.config.AmazonConfig;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.util.UUID;

@Service
public class S3Service {

    private final S3Client s3Client;
    private final AmazonConfig amazonConfig;
    private final String bucketName = "rcryptbucket"; // replace with your bucket name

    public S3Service(S3Client s3Client, AmazonConfig amazonConfig) {
        this.s3Client = s3Client;
        this.amazonConfig = amazonConfig;
    }

    public String uploadFile(MultipartFile file, String userId) throws IOException {
        String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

        try {
            s3Client.putObject(
                    PutObjectRequest.builder()
                            .bucket(bucketName)
                            .key(key)
                            .contentType(file.getContentType())
                            .build(),
                    software.amazon.awssdk.core.sync.RequestBody.fromBytes(file.getBytes())
            );
        } catch (Exception e) {
            // Log detailed error for debugging
            System.err.println("Error uploading file to S3: " + e.getMessage());
            e.printStackTrace();
            throw new IOException("Failed to upload file to S3: " + e.getMessage(), e);
        }

        return "https://" + bucketName + ".s3.amazonaws.com/" + key;
    }
}
