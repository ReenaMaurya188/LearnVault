package com.backend.service;

import com.backend.dto.response.AdminOrderResponse;
import com.backend.entity.*;
import com.backend.exception.AppException;
import com.backend.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final OrderRepository orderRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final PaymentProofRepository paymentProofRepository;
    private final AuditLogRepository auditLogRepository;
    private final UserRepository userRepository;

    public AdminService(OrderRepository orderRepository,
                        EnrollmentRepository enrollmentRepository,
                        PaymentProofRepository paymentProofRepository,
                        AuditLogRepository auditLogRepository,
                        UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.paymentProofRepository = paymentProofRepository;
        this.auditLogRepository = auditLogRepository;
        this.userRepository = userRepository;
    }

    public List<AdminOrderResponse> getOrdersByStatus(String status) {
        return orderRepository.findByStatus(status)
                .stream()
                .map(this::mapToAdminResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void approveOrder(Long orderId, String adminEmail) {
        Order order = getOrderById(orderId);

        if (!order.getStatus().equals("PENDING")) {
            throw new AppException(
                "Only pending orders can be approved",
                HttpStatus.BAD_REQUEST
            );
        }

        order.setStatus("APPROVED");
        order.setUpdatedAt(LocalDateTime.now());
        orderRepository.save(order);

        if (!enrollmentRepository.existsByUserIdAndCourseId(
                order.getUser().getId(), order.getCourse().getId())) {

            Enrollment enrollment = new Enrollment();
            enrollment.setUser(order.getUser());
            enrollment.setCourse(order.getCourse());
            enrollment.setStatus("ACTIVE");
            enrollmentRepository.save(enrollment);
        }

        saveAuditLog(adminEmail, "APPROVE_ORDER", "ORDER", orderId,
                "Order approved and enrollment created");
    }

    @Transactional
    public void rejectOrder(Long orderId, String reason, String adminEmail) {
        Order order = getOrderById(orderId);

        if (!order.getStatus().equals("PENDING")) {
            throw new AppException(
                "Only pending orders can be rejected",
                HttpStatus.BAD_REQUEST
            );
        }

        order.setStatus("REJECTED");
        order.setUpdatedAt(LocalDateTime.now());
        orderRepository.save(order);

        saveAuditLog(adminEmail, "REJECT_ORDER", "ORDER", orderId,
                "Reason: " + reason);
    }

    private Order getOrderById(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() ->
                    new AppException("Order not found", HttpStatus.NOT_FOUND));
    }

    private void saveAuditLog(String email, String action,
                               String entityType, Long entityId, String details) {
        userRepository.findByEmail(email).ifPresent(admin -> {
            AuditLog log = new AuditLog();
            log.setActorUser(admin);
            log.setAction(action);
            log.setEntityType(entityType);
            log.setEntityId(entityId);
            log.setDetails(details);
            auditLogRepository.save(log);
        });
    }

    private AdminOrderResponse mapToAdminResponse(Order order) {
        PaymentProof proof = paymentProofRepository
                .findByOrderId(order.getId())
                .orElse(null);

        return AdminOrderResponse.builder()
                .id(order.getId())
                .userEmail(order.getUser().getEmail())
                .userName(order.getUser().getFirstName()
                        + " " + order.getUser().getLastName())
                .courseId(order.getCourse().getId())
                .courseName(order.getCourse().getTitle())
                .amount(order.getAmount())
                .status(order.getStatus())
                .utr(proof != null ? proof.getUtr() : null)
                .payerName(proof != null ? proof.getPayerName() : null)
                .paidAmount(proof != null ? proof.getAmount() : null)
                .paidAt(proof != null ? proof.getPaidAt() : null)
                .fileUrl(proof != null ? proof.getFileUrl() : null)
                .createdAt(order.getCreatedAt())
                .build();
    }
}