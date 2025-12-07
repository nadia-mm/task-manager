package com.nadia_mm.task_api;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

@Entity
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Title cannot be null")
    @Size(max = 100, message = "Title must not exceed 100 characters")
    private String title;


    @Size(max = 500, message = "Description must not exceed 500 characters")
    private String description;

    @Enumerated(EnumType.STRING) @NotNull(message = "Status cannot be null")
    private Status status = Status.TODO;


    private LocalDate dueDate;

    @NotNull(message = "Category cannot be null")
    @Size(max = 15, message = "Category must not exceed 15 characters")
    private String category;

    public Task() {
    }

    public Task(String title, String description, Status status, LocalDate dueDate, String category) {
        this.title = title;
        this.description = description;
        this.status = status;
        this.dueDate = dueDate;
        this.category = category;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        if (title == null || title.trim().isEmpty() || title.length() > 100) {
            throw new IllegalArgumentException("Title must be non-null, non-blank, and at most 100 characters.");
        }
        this.title = title;
    }
    public String getDescription() {
        return description;
    }


    public void setDescription(String description) {
        if (description != null && description.length() > 500) {
            throw new IllegalArgumentException("Description must be at most 500 characters.");
        }
        this.description = description;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        if (status == null) {
            throw new IllegalArgumentException("Status cannot be null.");
        }
        this.status = status;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        if (category == null || category.trim().isEmpty() || category.length() > 15) {
            throw new IllegalArgumentException("Category must be non-null, non-blank, and at most 15 characters.");
        }
        this.category = category;
    }
}

