package com.backend.controller;

import com.backend.dto.response.ApiResponse;
import com.backend.entity.*;
import com.backend.exception.AppException;
import com.backend.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.*;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.HexFormat;

@RestController
@RequestMapping("/orders")
public class PaymentProofController {

    private final OrderRepository orderRepository;
    private final PaymentProofRepository paymentProofRepository;
    private final UserRepository userRepository;

    public PaymentProofController(OrderRepository orderRepository,
                                   PaymentProofRepository paymentProofRepository,
                                   UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.paymentProofRepository = paymentProofRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/{orderId}/proof")
    public ResponseEntity<ApiResponse> uploadProof(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long orderId,
            @RequestParam("utr") String utr,
            @RequestParam("payerName") String payerName,
            @RequestParam("amountPaid") BigDecimal amountPaid,
            @RequestParam("paidAt") String paidAt,
            @RequestParam("file") MultipartFile file) throws IOException {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                    new AppException("User not found", HttpStatus.NOT_FOUND));

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                    new AppException("Order not found", HttpStatus.NOT_FOUND));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new AppException("Access denied", HttpStatus.FORBIDDEN);
        }

        if (!order.getStatus().equals("PENDING")) {
            throw new AppException(
                "Proof can only be uploaded for pending orders",
                HttpStatus.BAD_REQUEST
            );
        }

        if (paymentProofRepository.existsByUtr(utr)) {
            throw new AppException(
                "This UTR has already been submitted",
                HttpStatus.CONFLICT
            );
        }

        String contentType = file.getContentType();
        if (contentType == null || (!contentType.equals("image/png")
                && !contentType.equals("image/jpeg")
                && !contentType.equals("application/pdf"))) {
            throw new AppException(
                "Only PNG, JPG or PDF files are allowed",
                HttpStatus.BAD_REQUEST
            );
        }

        if (file.getSize() > 10 * 1024 * 1024) {
            throw new AppException(
                "File size must be under 10MB",
                HttpStatus.BAD_REQUEST
            );
        }

        String fileHash = computeHash(file.getBytes());

        if (paymentProofRepository.existsByFileHash(fileHash)) {
            throw new AppException(
                "This file has already been submitted",
                HttpStatus.CONFLICT
            );
        }

        String uploadDir = "uploads/proofs/";
        Files.createDirectories(Paths.get(uploadDir));
        String fileName = orderId + "_" + System.currentTimeMillis()
                + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(uploadDir + fileName);
        Files.write(filePath, file.getBytes());

        PaymentProof proof = new PaymentProof();
        proof.setOrder(order);
        proof.setUtr(utr);
        proof.setPayerName(payerName);
        proof.setPaidAt(LocalDateTime.parse(paidAt));
        proof.setAmount(amountPaid);
        proof.setFileUrl(filePath.toString());
        proof.setFileHash(fileHash);

        paymentProofRepository.save(proof);

        return ResponseEntity.ok(
            ApiResponse.ok(
                "Payment proof submitted. Verification within 24 hours."
            )
        );
    }

    private String computeHash(byte[] bytes) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(bytes);
            return HexFormat.of().formatHex(hash);
        } catch (Exception e) {
            throw new AppException(
                "Could not compute file hash",
                HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
}