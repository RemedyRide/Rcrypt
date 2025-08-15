package com.rcrypt.jwtRcrypt.controller;

import com.rcrypt.jwtRcrypt.model.User;
import com.rcrypt.jwtRcrypt.repository.UserRepository;
import com.rcrypt.jwtRcrypt.util.JwtUtil;
import com.rcrypt.jwtRcrypt.dto.LoginRequest;
import com.rcrypt.jwtRcrypt.util.PasswordGenerator;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RestController
@RequestMapping("/api")
public class AuthController {

    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    public AuthController(JwtUtil jwtUtil, UserRepository userRepository) {
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request, HttpServletResponse response) {
        System.out.println("Login attempt for email: " + request.getEmail());

        User user = userRepository.findByEmail(request.getEmail()).orElse(null);

        if (user != null && BCrypt.checkpw(request.getPassword(), user.getPassword())) {
            String token = jwtUtil.generateToken(user.getId());

            ResponseCookie cookie = ResponseCookie.from("jwt", token)
                    .httpOnly(true)
                    .secure(false)
                    .path("/")
                    .sameSite("Lax")
                    .maxAge(3600)
                    .build();

            response.setHeader(HttpHeaders.SET_COOKIE, cookie.toString());

            return ResponseEntity.ok(Map.of("success", true));
        }

        System.out.println("Invalid login attempt for email: " + request.getEmail());
        return ResponseEntity.status(401).body(Map.of("success", false, "error", "Invalid credentials"));
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(@CookieValue(value = "jwt", required = false) String token) {
        if (token == null || token.isBlank()) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        try {
            String id = jwtUtil.validateTokenAndGetId(token);
            return ResponseEntity.ok(Map.of("id", id));
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid or expired token");
        }
    }

    @GetMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from("jwt", "")
                .httpOnly(true)
                .secure(false) // this has to match login setting
                .path("/")
                .sameSite("Lax")
                .maxAge(0) // this deletes the cookie to log them out
                .build();

        response.setHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    @GetMapping("/generate-password")
    public ResponseEntity<String> generatePassword(
            @RequestParam(defaultValue = "12") int length) {
        String password = PasswordGenerator.generate(length);
        return ResponseEntity.ok(password);
    }
}