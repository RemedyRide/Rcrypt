package com.rcrypt.jwtRcrypt.config;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;

@Configuration
public class AmazonConfig {

    @Value("${cloud.aws.credentials.access-key}")
    private String accessKey;

    @Value("${cloud.aws.credentials.secret-key}")
    private String secretKey;

    @Value("${cloud.aws.region.static}")
    private String region;

    @PostConstruct
    public void checkCredentials() {
        if (accessKey == null || accessKey.isBlank()) {
            throw new IllegalStateException("AWS access key is missing in application.properties");
        }
        if (secretKey == null || secretKey.isBlank()) {
            throw new IllegalStateException("AWS secret key is missing in application.properties");
        }
        if (region == null || region.isBlank()) {
            throw new IllegalStateException("AWS region is missing in application.properties");
        }

        System.out.println("[AmazonConfig] AWS credentials loaded:");
        System.out.println("Access Key: " + accessKey);
        System.out.println("Secret Key: ********");
        System.out.println("Region: " + region);
    }

    @Bean
    public S3Client s3Client() {
        AwsBasicCredentials awsCreds = AwsBasicCredentials.create(accessKey, secretKey);
        System.out.println("hi");
        return S3Client.builder()
                .region(Region.of(region))
                .credentialsProvider(StaticCredentialsProvider.create(awsCreds))
                .build();
    }
}