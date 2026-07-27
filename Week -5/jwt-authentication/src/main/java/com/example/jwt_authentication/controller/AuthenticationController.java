package com.example.jwt_authentication.controller;

import com.example.jwt_authentication.service.JwtService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@RestController
public class AuthenticationController {

    private final JwtService jwtService;

    public AuthenticationController(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @PostMapping("/authenticate")
    public ResponseEntity<?> authenticate(
            @RequestHeader("Authorization") String authorizationHeader) {

        // Check whether Authorization header exists
        if (authorizationHeader == null ||
                !authorizationHeader.startsWith("Basic ")) {

            return ResponseEntity
                    .badRequest()
                    .body("Authorization header is missing or invalid");
        }

        // Remove "Basic "
        String base64Credentials =
                authorizationHeader.substring("Basic ".length());

        // Decode Base64 credentials
        byte[] decodedBytes =
                Base64.getDecoder().decode(base64Credentials);

        String credentials =
                new String(decodedBytes);

        // credentials = user:pwd
        String[] values = credentials.split(":", 2);

        String username = values[0];
        String password = values[1];

        // For now, hardcoded credentials
        if (!username.equals("user") ||
                !password.equals("pwd")) {

            return ResponseEntity
                    .status(401)
                    .body("Invalid username or password");
        }

        // Generate JWT
        String token = jwtService.generateToken(username);

        Map<String, String> response = new HashMap<>();

        response.put("token", token);

        return ResponseEntity.ok(response);
    }
}