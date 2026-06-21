package com.backend.service;

import com.backend.dto.response.EnrollmentResponse;
import com.backend.entity.User;
import com.backend.exception.AppException;
import com.backend.repository.EnrollmentRepository;
import com.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;

    public EnrollmentService(EnrollmentRepository enrollmentRepository,
                              UserRepository userRepository) {
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
    }

    public List<EnrollmentResponse> getMyEnrollments(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new AppException("User not found", HttpStatus.NOT_FOUND));

        return enrollmentRepository.findByUserAndStatus(user, "ACTIVE")
                .stream()
                .map(e -> EnrollmentResponse.builder()
                        .id(e.getId())
                        .courseId(e.getCourse().getId())
                        .courseTitle(e.getCourse().getTitle())
                        .courseSlug(e.getCourse().getSlug())
                        .level(e.getCourse().getLevel())
                        .duration(e.getCourse().getDuration())
                        .status(e.getStatus())
                        .enrolledAt(e.getEnrolledAt())
                        .build())
                .collect(Collectors.toList());
    }
}