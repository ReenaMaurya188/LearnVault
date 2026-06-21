-- Users
create table users (
    id bigserial primary key,
    email varchar(255) unique not null,
    password_hash varchar(255) not null,
    first_name varchar(100) not null,
    last_name varchar(100) not null,
    phone varchar(20),
    role varchar(20) default 'USER',
    email_verified_at timestamp,
    created_at timestamp default now()
);

-- Courses
create table courses (
    id bigserial primary key,
    slug varchar(120) unique not null,
    title varchar(200) not null,
    description text,
    syllabus text,
    outcomes text,
    prerequisites text,
    price numeric(10,2) not null,
    duration varchar(50),
    level varchar(30),
    status varchar(20) default 'ACTIVE',
    created_at timestamp default now()
);

-- Orders
create table orders (
    id bigserial primary key,
    user_id bigint references users(id),
    course_id bigint references courses(id),
    amount numeric(10,2) not null,
    status varchar(20) default 'PENDING',
    created_at timestamp default now(),
    updated_at timestamp default now()
);

-- Payment Proofs
create table payment_proofs (
    id bigserial primary key,
    order_id bigint references orders(id),
    utr varchar(100) not null,
    payer_name varchar(200) not null,
    paid_at timestamp not null,
    amount numeric(10,2) not null,
    file_url text not null,
    file_hash varchar(64) not null,
    created_at timestamp default now(),
    unique (utr),
    unique (file_hash)
);

-- Enrollments
create table enrollments (
    id bigserial primary key,
    user_id bigint references users(id),
    course_id bigint references courses(id),
    status varchar(20) default 'ACTIVE',
    enrolled_at timestamp default now(),
    unique (user_id, course_id)
);

-- Audit Logs
create table audit_logs (
    id bigserial primary key,
    actor_user_id bigint references users(id),
    action varchar(100) not null,
    entity_type varchar(50) not null,
    entity_id bigint,
    details text,
    created_at timestamp default now()
);

-- Seed courses
insert into courses (slug, title, description, syllabus, outcomes, prerequisites, price, duration, level, status)
values
(
    'react-for-beginners',
    'React for Beginners',
    'Learn React from scratch with hands-on projects and real world examples.',
    'Introduction to React and JSX|Components and Props|State and useState Hook|useEffect and API calls|React Router DOM|Context API|Final Project',
    'Build real world React applications|Understand components props and state|Work with React Router and Axios|Manage global state with Context API',
    'Basic knowledge of HTML CSS and JavaScript.',
    999.00,
    '8 hours',
    'Beginner',
    'ACTIVE'
),
(
    'spring-boot-masterclass',
    'Spring Boot Masterclass',
    'Build production-ready REST APIs with Spring Boot and PostgreSQL.',
    'Spring Boot Setup and Architecture|REST Controllers and Services|Spring Data JPA|PostgreSQL Integration|Spring Security and JWT|Exception Handling|Deployment on Render',
    'Build REST APIs with Spring Boot|Work with JPA and PostgreSQL|Implement JWT authentication|Deploy to cloud platforms',
    'Basic Java knowledge required.',
    1299.00,
    '12 hours',
    'Intermediate',
    'ACTIVE'
),
(
    'fullstack-web-development',
    'Fullstack Web Development',
    'Master both frontend and backend development end to end.',
    'React Advanced Patterns|Spring Boot REST APIs|Database Design|Auth with JWT|File Uploads|Deployment on Vercel and Render|Capstone Project',
    'Build complete fullstack applications|Connect React frontend to Spring Boot backend|Handle authentication end to end|Deploy fullstack apps for free',
    'Knowledge of React and Java basics.',
    1999.00,
    '20 hours',
    'Advanced',
    'ACTIVE'
);