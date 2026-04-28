# Projects

## MediTourism — Medical Tourism Backend Platform

MediTourism is a REST backend developed with Java, Spring Boot, and PostgreSQL for a medical tourism platform.

This project allows the management of users, authentication, email verification, clinics, treatments, reviews, comments, reports, community rules, blocked users, notifications, and contact forms.

MediTourism is my main portfolio project. I am not presenting it only as a CRUD project, but as a backend system that I am evolving step by step into a more professional and production-oriented solution.

### Role in my portfolio

MediTourism is my flagship project.

The goal is to demonstrate my ability to:

- Build a real backend application with Spring Boot.
- Work with authentication and authorization.
- Model relational data with JPA/Hibernate.
- Manage business domains.
- Improve code quality over time.
- Identify and fix technical debt.
- Prepare a monolithic backend for future architectural evolution.

### Technologies

- Java 17
- Spring Boot
- Spring Web
- Spring Security
- JWT
- JPA / Hibernate
- PostgreSQL
- Flyway
- Spring Mail
- Spring Validation
- Spring Actuator
- Swagger / OpenAPI
- Maven
- Docker Compose

### Main Features

- User registration and login.
- JWT-based authentication.
- Role-based access control.
- Email verification.
- Password recovery and password change.
- Clinic management.
- Treatment management.
- Clinic-treatment relationship.
- Review system.
- Comment and reply system.
- Content reports.
- Community rules.
- Blocked users.
- Internal notifications.
- Contact forms.
- Database versioning with Flyway.
- API documentation with Swagger/OpenAPI.

### Technical Evolution Roadmap

This project is being improved through a technical roadmap:

1. Fix initial technical debt.
2. Move sensitive configuration to environment variables.
3. Improve DTO validations.
4. Align real security rules with API documentation.
5. Fix possible N+1 problems in JPA/Hibernate.
6. Add unit and integration tests.
7. Add Testcontainers with PostgreSQL.
8. Improve observability with Actuator, health checks, metrics, and logs.
9. Prepare Docker deployment for the application.
10. Design a gradual migration path toward microservices.

### Future Microservices Design

Before extracting microservices, the project will be organized around clear business contexts:

- Identity Service:
  - Users
  - Roles
  - Authentication
  - JWT
  - Email verification

- Catalog Service:
  - Clinics
  - Treatments
  - Clinic-treatment relationship

- Community Service:
  - Reviews
  - Comments
  - Reports
  - Community rules
  - Blocked users

- Contact / Lead Service:
  - Contact forms
  - Treatment contact statistics

- Notification Service:
  - Internal notifications
  - Email sending

The objective is to migrate with technical criteria, not just split the project by folders.

### Repository

https://github.com/David26044/meditourism

---

## Real-Time Chat with Java Sockets

A client-server chat application developed in Java using TCP sockets.

This project demonstrates my understanding of basic network communication, client-server architecture, and real-time message exchange using Java without relying on a web framework.

### Technologies

- Java
- TCP Sockets
- MVC architecture

### Main Learnings

- Client-server communication.
- Real-time message exchange.
- Basic connection handling.
- Separation of responsibilities using MVC.
- Java networking fundamentals.

### Repository

https://github.com/David26044/PYChat

---

## Binary Search Tree in Java

A Binary Search Tree implementation developed from scratch in Java.

This project demonstrates my understanding of data structures, object-oriented programming, node-based logic, and recursive operations.

### Technologies

- Java
- Object-Oriented Programming
- Data Structures

### Features

- Node insertion.
- Element search.
- Node deletion.
- In-order traversal.
- Pre-order traversal.
- Post-order traversal.

### Why it matters

Although this is a smaller academic project, it shows that I have studied and practiced core computer science fundamentals beyond frameworks.

### Repository

https://github.com/David26044/BST
