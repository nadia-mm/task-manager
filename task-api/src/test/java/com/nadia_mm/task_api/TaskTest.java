package com.nadia_mm.task_api;

import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDate;

class TaskTest {

    private final String title = "Title";
    private final String description = "Description";

    private final LocalDate dueDate = LocalDate.of(2023, 12, 31);

    private final String category = "Work";

    private final Status status = Status.TODO;

    private final ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
    private final Validator validator = factory.getValidator();

    @Test
    void creatingTaskWithValidDataShouldSucceed() {

        Task task = new Task(title, description, status, dueDate,category);
        assertEquals(title, task.getTitle());
        assertEquals(description, task.getDescription());
        assertEquals(status, task.getStatus());
        assertEquals(dueDate, task.getDueDate());
        assertEquals(category, task.getCategory());
    }

    @Test
    void settingTitleExceedingMaxLengthShouldFail() {
        Task task = new Task();
        String longTitle = "a".repeat(101);
        assertThrows(IllegalArgumentException.class, () -> task.setTitle(longTitle));
    }

    @Test
    void settingDescriptionExceedingMaxLengthShouldFail() {
        Task task = new Task();
        String longDescription = "a".repeat(501);
        assertThrows(IllegalArgumentException.class, () -> task.setDescription(longDescription));
    }

    @Test
    void settingNullTitleShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setTitle(null));
    }

    @Test
    void settingBlankTitleShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setTitle("   "));
    }

    @Test
    void settingValidStatusShouldSucceed() {
        Task task = new Task();
        task.setStatus(status);
        assertEquals(status, task.getStatus());
    }

    @Test
    void settingNullStatusShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setStatus(null));
    }

    @Test
    void settingValidDueDateShouldSucceed() {
        Task task = new Task();

        task.setDueDate(dueDate);
        assertEquals(dueDate, task.getDueDate());
    }

    @Test
    void settingNullDueDateShouldSucceed() {
        Task task = new Task();
        task.setDueDate(null);
        assertNull(task.getDueDate());
    }

    @Test
    void creatingTaskWithNullStatusShouldFail() {
        Task task = new Task(title, description, null, LocalDate.now(),category);
        assertThrows(ConstraintViolationException.class, () -> {
            validator.validate(task).forEach(violation -> {
                throw new ConstraintViolationException(violation.getMessage(), null);
            });
        });
    }

    @Test
    void creatingTaskWithNullDueDateShouldSucceed() {
        Task task = new Task(title, description, status, null,category);
        assertNull(task.getDueDate());
    }

    @Test
    void settingDueDateInThePastShouldSucceed() {
        Task task = new Task();
        LocalDate pastDate = LocalDate.now().minusDays(1);
        task.setDueDate(pastDate);
        assertEquals(pastDate, task.getDueDate());
    }

    @Test
    void settingDueDateToTodayShouldSucceed() {
        Task task = new Task();
        LocalDate today = LocalDate.now();
        task.setDueDate(today);
        assertEquals(today, task.getDueDate());
    }

    @Test
    void settingDueDateToFutureShouldSucceed() {
        Task task = new Task();
        LocalDate futureDate = LocalDate.now().plusDays(1);
        task.setDueDate(futureDate);
        assertEquals(futureDate, task.getDueDate());
    }

    @Test
    void creatingTaskWithEmptyDescriptionShouldSucceed() {
        Task task = new Task(title, "", Status.TODO, LocalDate.now(),category);
        assertEquals("", task.getDescription());
    }

    @Test
    void creatingTaskWithNullDescriptionShouldSucceed() {
        Task task = new Task(title, null, Status.TODO, LocalDate.now(),category);
        assertNull(task.getDescription());
    }

    @Test
    void creatingTaskWithNullCategoryShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setCategory(null));
    }

    @Test
    void creatingTaskWithValidCategoryShouldSucceed() {
        Task task = new Task();
        task.setCategory(category);
        assertEquals(category, task.getCategory());
    }

    @Test
    void settingCategoryToEmptyStringShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setCategory(""));
    }

    @Test
    void settingCategoryToBlankStringShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setCategory("   "));
    }

    @Test
    void creatingTaskWithValidDataIncludingCategoryShouldSucceed() {
        Task task = new Task(title, description, status, dueDate, category);
        assertEquals(title, task.getTitle());
        assertEquals(description, task.getDescription());
        assertEquals(status, task.getStatus());
        assertEquals(dueDate, task.getDueDate());
        assertEquals(category, task.getCategory());
    }

    @Test
    void creatingTaskWithNullCategoryInConstructorShouldFail() {
        assertThrows(ConstraintViolationException.class, () -> {
            Task task = new Task(title, description, Status.TODO, dueDate, null);
            validator.validate(task).forEach(violation -> {
                throw new ConstraintViolationException(violation.getMessage(), null);
            });
        });
    }

    @Test
    void settingCategoryExceedingMaxLengthShouldFail() {
        Task task = new Task();
        String longCategory = "a".repeat(16);
        assertThrows(IllegalArgumentException.class, () -> task.setCategory(longCategory));
    }

    @Test
    void creatingTaskWithCategoryExceedingMaxLengthShouldFail() {
        String longCategory = "a".repeat(16);
        assertThrows(ConstraintViolationException.class, () -> {
            Task task = new Task(title, description, status, dueDate, longCategory);
            validator.validate(task).forEach(violation -> {
                throw new ConstraintViolationException(violation.getMessage(), null);
            });
        });
    }

}