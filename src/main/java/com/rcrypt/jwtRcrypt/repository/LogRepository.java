package com.rcrypt.jwtRcrypt.repository;

import com.rcrypt.jwtRcrypt.model.LogEntry;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface LogRepository extends MongoRepository<LogEntry, String> {
}