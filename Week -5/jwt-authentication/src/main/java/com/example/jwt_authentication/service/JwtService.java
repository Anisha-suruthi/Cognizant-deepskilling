package com.example.jwt_authentication.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.util.Date;

import org.springframework.stereotype.Service;

@Service
public class JwtService {

    private final SecretKey secretKey =
            Keys.hmacShaKeyFor(
                    "my-secret-key-my-secret-key-my-secret-key".getBytes()
            );

    public String generateToken(String username) {

        long currentTime = System.currentTimeMillis();

        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date(currentTime))
                .expiration(new Date(currentTime + 60 * 60 * 1000))
                .signWith(secretKey)
                .compact();
    }
}