package com.nadia_mm.task_api;

import jakarta.validation.ConstraintViolationException;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class TaskRepositoryTest {

    @Autowired
    private TaskRepository taskRepository;

    private final String title = "Task 1";
    private final String description = "Description 1";

    private final String category = "General";

    private final Status status = Status.TODO;

    private final Task task1 = new Task(title, description, status, null, category);
    private final Task task2 = new Task("Task 2", "Description 2", Status.TODO, null, "Personal");

    @Test
    void savingValidTaskShouldPersistData() {
        Task savedTask = taskRepository.save(task1);
        assertNotNull(savedTask.getId());
        assertEquals(title, savedTask.getTitle());
        assertEquals(description, savedTask.getDescription());
        assertEquals(status, savedTask.getStatus());
        assertNull(savedTask.getDueDate());
        assertEquals(category, savedTask.getCategory());
    }

    @Test
    void findingTaskByIdShouldReturnCorrectTask() {
        Task savedTask = taskRepository.save(task1);
        Optional<Task> foundTask = taskRepository.findById(savedTask.getId());
        assertTrue(foundTask.isPresent());
        assertEquals(savedTask.getId(), foundTask.get().getId());
        assertEquals(savedTask.getTitle(), foundTask.get().getTitle());
        assertEquals(savedTask.getDescription(), foundTask.get().getDescription());
        assertEquals(savedTask.getStatus(), foundTask.get().getStatus());
        assertEquals(savedTask.getDueDate(), foundTask.get().getDueDate());
    }

    @Test
    void deletingTaskShouldRemoveItFromRepository() {
        Task savedTask = taskRepository.save(task1);
        taskRepository.deleteById(savedTask.getId());
        Optional<Task> foundTask = taskRepository.findById(savedTask.getId());
        assertFalse(foundTask.isPresent());
    }

    @Test
    void savingTaskWithNullTitleShouldFail() {
        Task task = new Task(null, description, Status.TODO, null,category);
        assertThrows(ConstraintViolationException.class, () -> taskRepository.save(task));
    }

    @Test
    void savingTaskWithTitleExceedingMaxLengthShouldFail() {
        Task task = new Task();
        assertThrows(IllegalArgumentException.class, () -> task.setTitle("a".repeat(101)));
    }

    @Test
    void filterTasksWithAllParametersShouldReturnMatchingTasks() {
        taskRepository.save(task1);
        taskRepository.save(task2);

        List<Task> result = taskRepository.filterTasks(Status.TODO, category);

        assertEquals(1, result.size());
        assertEquals(title, result.get(0).getTitle());
        assertEquals(description, result.get(0).getDescription());
        assertEquals(Status.TODO, result.get(0).getStatus());
        assertEquals(category, result.get(0).getCategory());
    }

    @Test
    void filterTasksWithSomeNullParametersShouldReturnMatchingTasks() {
        taskRepository.save(task1);
        taskRepository.save(task2);

        List<Task> result = taskRepository.filterTasks(Status.TODO, null);

        assertEquals(2, result.size());
        assertTrue(result.stream().allMatch(task -> task.getStatus() == Status.TODO));
    }

    @Test
    void filterTasksWithAllNullParametersShouldReturnAllTasks() {
        taskRepository.save(task1);
        taskRepository.save(task2);

        List<Task> result = taskRepository.filterTasks(null, null);

        assertEquals(2, result.size());
    }
}