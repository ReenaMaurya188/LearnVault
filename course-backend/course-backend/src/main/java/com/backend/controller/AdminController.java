package com.backend.controller;

import com.backend.dto.request.RejectOrderRequest;
import com.backend.dto.response.AdminOrderResponse;
import com.backend.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/orders")
    public ResponseEntity<List<AdminOrderResponse>> getOrders(
            @RequestParam(defaultValue = "PENDING") String status) {
        return ResponseEntity.ok(adminService.getOrdersByStatus(status));
    }

    @PostMapping("/orders/{id}/approve")
    public ResponseEntity<String> approveOrder(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        adminService.approveOrder(id, userDetails.getUsername());
        return ResponseEntity.ok("Order approved successfully");
    }

    @PostMapping("/orders/{id}/reject")
    public ResponseEntity<String> rejectOrder(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody RejectOrderRequest request) {
        adminService.rejectOrder(id, request.getReason(), userDetails.getUsername());
        return ResponseEntity.ok("Order rejected successfully");
    }
}