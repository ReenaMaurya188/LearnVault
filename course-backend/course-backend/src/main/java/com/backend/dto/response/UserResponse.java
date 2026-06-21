package com.backend.dto.response;

public class UserResponse {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private String role;

    public UserResponse() {}

    public UserResponse(Long id, String email, String firstName,
                        String lastName, String role) {
        this.id = id;
        this.email = email;
        this.firstName = firstName;
        this.lastName = lastName;
        this.role = role;
    }

    public static UserResponseBuilder builder() {
        return new UserResponseBuilder();
    }

    public static class UserResponseBuilder {
        private Long id;
        private String email;
        private String firstName;
        private String lastName;
        private String role;

        public UserResponseBuilder id(Long id) {
            this.id = id; return this;
        }
        public UserResponseBuilder email(String email) {
            this.email = email; return this;
        }
        public UserResponseBuilder firstName(String firstName) {
            this.firstName = firstName; return this;
        }
        public UserResponseBuilder lastName(String lastName) {
            this.lastName = lastName; return this;
        }
        public UserResponseBuilder role(String role) {
            this.role = role; return this;
        }
        public UserResponse build() {
            return new UserResponse(id, email, firstName, lastName, role);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}