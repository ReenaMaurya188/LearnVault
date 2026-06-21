package com.backend.service;

import com.backend.dto.request.CreateOrderRequest;
import com.backend.dto.response.OrderResponse;
import com.backend.entity.Course;
import com.backend.entity.Order;
import com.backend.entity.User;
import com.backend.exception.AppException;
import com.backend.repository.CourseRepository;
import com.backend.repository.OrderRepository;
import com.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public OrderService(OrderRepository orderRepository,
                        UserRepository userRepository,
                        CourseRepository courseRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
    }

    public OrderResponse createOrder(String email, CreateOrderRequest request) {
        User user = getUserByEmail(email);

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() ->
                    new AppException("Course not found", HttpStatus.NOT_FOUND));

        if (!course.getStatus().equals("ACTIVE")) {
            throw new AppException("Course is not available", HttpStatus.BAD_REQUEST);
        }

        if (orderRepository.existsByUserIdAndCourseId(user.getId(), course.getId())) {
            throw new AppException(
                "You have already placed an order for this course",
                HttpStatus.CONFLICT
            );
        }

        Order order = new Order();
        order.setUser(user);
        order.setCourse(course);
        order.setAmount(course.getPrice());
        order.setStatus("PENDING");

        orderRepository.save(order);
        return mapToResponse(order);
    }

    public List<OrderResponse> getMyOrders(String email) {
        User user = getUserByEmail(email);
        return orderRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public OrderResponse getOrderById(String email, Long orderId) {
        User user = getUserByEmail(email);
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                    new AppException("Order not found", HttpStatus.NOT_FOUND));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new AppException("Access denied", HttpStatus.FORBIDDEN);
        }

        return mapToResponse(order);
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new AppException("User not found", HttpStatus.NOT_FOUND));
    }

    public OrderResponse mapToResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .courseId(order.getCourse().getId())
                .courseName(order.getCourse().getTitle())
                .courseSlug(order.getCourse().getSlug())
                .amount(order.getAmount())
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}