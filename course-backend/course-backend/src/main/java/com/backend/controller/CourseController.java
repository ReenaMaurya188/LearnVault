package com.backend.controller;

import com.backend.dto.response.CourseResponse;
import com.backend.service.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public ResponseEntity<List<CourseResponse>> getAllCourses() {
        return ResponseEntity.ok(courseService.getAllActiveCourses());
    }

    @GetMapping("/{slug}")
    public ResponseEntity<CourseResponse> getCourseBySlug(
            @PathVariable String slug) {
        return ResponseEntity.ok(courseService.getCourseBySlug(slug));
    }
}