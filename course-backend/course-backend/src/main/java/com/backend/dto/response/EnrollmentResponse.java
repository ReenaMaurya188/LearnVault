package com.backend.dto.response;

import java.time.LocalDateTime;

public class EnrollmentResponse {
    private Long id;
    private Long courseId;
    private String courseTitle;
    private String courseSlug;
    private String level;
    private String duration;
    private String status;
    private LocalDateTime enrolledAt;

    public EnrollmentResponse() {}

    public static EnrollmentResponseBuilder builder() {
        return new EnrollmentResponseBuilder();
    }

    public static class EnrollmentResponseBuilder {
        private Long id;
        private Long courseId;
        private String courseTitle;
        private String courseSlug;
        private String level;
        private String duration;
        private String status;
        private LocalDateTime enrolledAt;

        public EnrollmentResponseBuilder id(Long id) { this.id = id; return this; }
        public EnrollmentResponseBuilder courseId(Long courseId) { this.courseId = courseId; return this; }
        public EnrollmentResponseBuilder courseTitle(String courseTitle) { this.courseTitle = courseTitle; return this; }
        public EnrollmentResponseBuilder courseSlug(String courseSlug) { this.courseSlug = courseSlug; return this; }
        public EnrollmentResponseBuilder level(String level) { this.level = level; return this; }
        public EnrollmentResponseBuilder duration(String duration) { this.duration = duration; return this; }
        public EnrollmentResponseBuilder status(String status) { this.status = status; return this; }
        public EnrollmentResponseBuilder enrolledAt(LocalDateTime enrolledAt) { this.enrolledAt = enrolledAt; return this; }

        public EnrollmentResponse build() {
            EnrollmentResponse r = new EnrollmentResponse();
            r.id = this.id;
            r.courseId = this.courseId;
            r.courseTitle = this.courseTitle;
            r.courseSlug = this.courseSlug;
            r.level = this.level;
            r.duration = this.duration;
            r.status = this.status;
            r.enrolledAt = this.enrolledAt;
            return r;
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public String getCourseTitle() { return courseTitle; }
    public void setCourseTitle(String courseTitle) { this.courseTitle = courseTitle; }

    public String getCourseSlug() { return courseSlug; }
    public void setCourseSlug(String courseSlug) { this.courseSlug = courseSlug; }

    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getEnrolledAt() { return enrolledAt; }
    public void setEnrolledAt(LocalDateTime enrolledAt) { this.enrolledAt = enrolledAt; }
}