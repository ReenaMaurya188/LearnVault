package com.backend.service;

import com.backend.dto.response.CourseResponse;
import com.backend.entity.Course;
import com.backend.exception.AppException;
import com.backend.repository.CourseRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public List<CourseResponse> getAllActiveCourses() {
        return courseRepository.findByStatus("ACTIVE")
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public CourseResponse getCourseBySlug(String slug) {
        Course course = courseRepository.findBySlug(slug)
                .orElseThrow(() ->
                    new AppException("Course not found", HttpStatus.NOT_FOUND));
        return mapToResponse(course);
    }

    public CourseResponse getCourseById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() ->
                    new AppException("Course not found", HttpStatus.NOT_FOUND));
        return mapToResponse(course);
    }

    private CourseResponse mapToResponse(Course course) {
        return CourseResponse.builder()
                .id(course.getId())
                .slug(course.getSlug())
                .title(course.getTitle())
                .description(course.getDescription())
                .syllabus(splitToList(course.getSyllabus()))
                .outcomes(splitToList(course.getOutcomes()))
                .prerequisites(course.getPrerequisites())
                .price(course.getPrice())
                .duration(course.getDuration())
                .level(course.getLevel())
                .status(course.getStatus())
                .build();
    }

    private List<String> splitToList(String value) {
        if (value == null || value.isBlank()) return Collections.emptyList();
        return Arrays.stream(value.split("\\|"))
                .map(String::trim)
                .collect(Collectors.toList());
    }
}