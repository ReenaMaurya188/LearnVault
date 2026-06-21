package com.backend.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class AdminOrderResponse {
    private Long id;
    private String userEmail;
    private String userName;
    private Long courseId;
    private String courseName;
    private BigDecimal amount;
    private String status;
    private String utr;
    private String payerName;
    private BigDecimal paidAmount;
    private LocalDateTime paidAt;
    private String fileUrl;
    private LocalDateTime createdAt;

    public AdminOrderResponse() {}

    public static AdminOrderResponseBuilder builder() {
        return new AdminOrderResponseBuilder();
    }

    public static class AdminOrderResponseBuilder {
        private Long id;
        private String userEmail;
        private String userName;
        private Long courseId;
        private String courseName;
        private BigDecimal amount;
        private String status;
        private String utr;
        private String payerName;
        private BigDecimal paidAmount;
        private LocalDateTime paidAt;
        private String fileUrl;
        private LocalDateTime createdAt;

        public AdminOrderResponseBuilder id(Long id) { this.id = id; return this; }
        public AdminOrderResponseBuilder userEmail(String userEmail) { this.userEmail = userEmail; return this; }
        public AdminOrderResponseBuilder userName(String userName) { this.userName = userName; return this; }
        public AdminOrderResponseBuilder courseId(Long courseId) { this.courseId = courseId; return this; }
        public AdminOrderResponseBuilder courseName(String courseName) { this.courseName = courseName; return this; }
        public AdminOrderResponseBuilder amount(BigDecimal amount) { this.amount = amount; return this; }
        public AdminOrderResponseBuilder status(String status) { this.status = status; return this; }
        public AdminOrderResponseBuilder utr(String utr) { this.utr = utr; return this; }
        public AdminOrderResponseBuilder payerName(String payerName) { this.payerName = payerName; return this; }
        public AdminOrderResponseBuilder paidAmount(BigDecimal paidAmount) { this.paidAmount = paidAmount; return this; }
        public AdminOrderResponseBuilder paidAt(LocalDateTime paidAt) { this.paidAt = paidAt; return this; }
        public AdminOrderResponseBuilder fileUrl(String fileUrl) { this.fileUrl = fileUrl; return this; }
        public AdminOrderResponseBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public AdminOrderResponse build() {
            AdminOrderResponse r = new AdminOrderResponse();
            r.id = this.id;
            r.userEmail = this.userEmail;
            r.userName = this.userName;
            r.courseId = this.courseId;
            r.courseName = this.courseName;
            r.amount = this.amount;
            r.status = this.status;
            r.utr = this.utr;
            r.payerName = this.payerName;
            r.paidAmount = this.paidAmount;
            r.paidAt = this.paidAt;
            r.fileUrl = this.fileUrl;
            r.createdAt = this.createdAt;
            return r;
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }

    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getUtr() { return utr; }
    public void setUtr(String utr) { this.utr = utr; }

    public String getPayerName() { return payerName; }
    public void setPayerName(String payerName) { this.payerName = payerName; }

    public BigDecimal getPaidAmount() { return paidAmount; }
    public void setPaidAmount(BigDecimal paidAmount) { this.paidAmount = paidAmount; }

    public LocalDateTime getPaidAt() { return paidAt; }
    public void setPaidAt(LocalDateTime paidAt) { this.paidAt = paidAt; }

    public String getFileUrl() { return fileUrl; }
    public void setFileUrl(String fileUrl) { this.fileUrl = fileUrl; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}