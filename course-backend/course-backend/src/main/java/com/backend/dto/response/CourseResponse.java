package com.backend.dto.response;

import java.math.BigDecimal;
import java.util.List;

public class CourseResponse {
    private Long id;
    private String slug;
    private String title;
    private String description;
    private List<String> syllabus;
    private List<String> outcomes;
    private String prerequisites;
    private BigDecimal price;
    private String duration;
    private String level;
    private String status;

    public CourseResponse() {}

    public static CourseResponseBuilder builder() {
        return new CourseResponseBuilder();
    }

    public static class CourseResponseBuilder {
        private Long id;
        private String slug;
        private String title;
        private String description;
        private List<String> syllabus;
        private List<String> outcomes;
        private String prerequisites;
        private BigDecimal price;
        private String duration;
        private String level;
        private String status;

        public CourseResponseBuilder id(Long id) { this.id = id; return this; }
        public CourseResponseBuilder slug(String slug) { this.slug = slug; return this; }
        public CourseResponseBuilder title(String title) { this.title = title; return this; }
        public CourseResponseBuilder description(String description) { this.description = description; return this; }
        public CourseResponseBuilder syllabus(List<String> syllabus) { this.syllabus = syllabus; return this; }
        public CourseResponseBuilder outcomes(List<String> outcomes) { this.outcomes = outcomes; return this; }
        public CourseResponseBuilder prerequisites(String prerequisites) { this.prerequisites = prerequisites; return this; }
        public CourseResponseBuilder price(BigDecimal price) { this.price = price; return this; }
        public CourseResponseBuilder duration(String duration) { this.duration = duration; return this; }
        public CourseResponseBuilder level(String level) { this.level = level; return this; }
        public CourseResponseBuilder status(String status) { this.status = status; return this; }

        public CourseResponse build() {
            CourseResponse r = new CourseResponse();
            r.id = this.id;
            r.slug = this.slug;
            r.title = this.title;
            r.description = this.description;
            r.syllabus = this.syllabus;
            r.outcomes = this.outcomes;
            r.prerequisites = this.prerequisites;
            r.price = this.price;
            r.duration = this.duration;
            r.level = this.level;
            r.status = this.status;
            return r;
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public List<String> getSyllabus() { return syllabus; }
    public void setSyllabus(List<String> syllabus) { this.syllabus = syllabus; }

    public List<String> getOutcomes() { return outcomes; }
    public void setOutcomes(List<String> outcomes) { this.outcomes = outcomes; }

    public String getPrerequisites() { return prerequisites; }
    public void setPrerequisites(String prerequisites) { this.prerequisites = prerequisites; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}