package com.nadia_mm.task_api;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TaskServiceTest {

    @Mock
    private TaskRepository taskRepository;

    @InjectMocks
    private TaskService taskService;

    private AutoCloseable mocks;

    private final String title = "Task 1";
    private final String description = "Description 1";
    private final String category = "Work";
    private final Status status = Status.TODO;
    private final Long existingId = 1L;
    private final Long nonExistingId = 999L;
    private final Task task1 = new Task(title, description, status, null, category);
    private final Task task2 = new Task("Task 2", "Description 2", Status.IN_PROGRESS, null, "Personal");

    @BeforeEach
    void setUp() {
        mocks = MockitoAnnotations.openMocks(this);
    }

    @AfterEach
    void tearDown() throws Exception {
        if (mocks != null) {
            mocks.close();
        }
    }

    @Test
    void findingAllTasksShouldReturnAllTasks() {
        when(taskRepository.findAll()).thenReturn(List.of(task1, task2));

        List<Task> tasks = taskService.findAll();

        assertEquals(2, tasks.size());
        verify(taskRepository, times(1)).findAll();
    }

    @Test
    void findingTaskByIdThatExistsShouldReturnTask() {
        when(taskRepository.findById(existingId)).thenReturn(Optional.of(task1));

        Task foundTask = taskService.findById(existingId);

        assertEquals(task1.getTitle(), foundTask.getTitle());
        assertEquals(task1.getDescription(), foundTask.getDescription());
        verify(taskRepository, times(1)).findById(existingId);
    }

    @Test
    void findingTaskByIdThatDoesNotExistShouldThrowException() {
        when(taskRepository.findById(nonExistingId)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> taskService.findById(nonExistingId));
        verify(taskRepository, times(1)).findById(nonExistingId);
    }

    @Test
    void savingValidTaskShouldPersistAndReturnTask() {
        when(taskRepository.save(task1)).thenReturn(task1);

        Task savedTask = taskService.save(task1);

        assertNotNull(savedTask);
        assertEquals(task1.getTitle(), savedTask.getTitle());
        verify(taskRepository, times(1)).save(task1);
    }

    @Test
    void updatingExistingTaskShouldModifyAndReturnUpdatedTask() {
        when(taskRepository.findById(existingId)).thenReturn(Optional.of(task1));
        when(taskRepository.save(task1)).thenReturn(task1);

        Task updatedTask = new Task("Updated Task", "Updated Description", status, null, category);
        Task result = taskService.update(existingId, updatedTask);

        assertEquals(updatedTask.getTitle(), result.getTitle());
        assertEquals(updatedTask.getDescription(), result.getDescription());
        verify(taskRepository, times(1)).findById(existingId);
        verify(taskRepository, times(1)).save(task1);
    }

    @Test
    void updatingNonExistentTaskShouldThrowException() {
        when(taskRepository.findById(nonExistingId)).thenReturn(Optional.empty());

        Task updatedTask = new Task("Updated Task", "Updated Description", Status.DONE, null, category);
        assertThrows(RuntimeException.class, () -> taskService.update(nonExistingId, updatedTask));
        verify(taskRepository, times(1)).findById(nonExistingId);
    }

    @Test
    void deletingExistingTaskShouldRemoveTask() {
        when(taskRepository.findById(existingId)).thenReturn(Optional.of(task1));
        doNothing().when(taskRepository).deleteById(existingId);

        taskService.delete(existingId);

        verify(taskRepository, times(1)).deleteById(existingId);
    }

    @Test
    void deletingNonExistentTaskShouldNotThrowException() {
        when(taskRepository.findById(nonExistingId)).thenReturn(Optional.empty());
        doNothing().when(taskRepository).deleteById(nonExistingId);

        assertDoesNotThrow(() -> taskService.delete(nonExistingId));
        verify(taskRepository, times(1)).deleteById(nonExistingId);
    }

    @Test
    void searchTasksWithNullKeywordShouldReturnAllTasks() {
        when(taskRepository.findAll()).thenReturn(List.of(task1, task2));

        List<Task> result = taskService.searchTasks(null);

        assertEquals(2, result.size(), "Expected 2 tasks to be returned");
        assertTrue(result.containsAll(List.of(task1, task2)), "Returned tasks do not match the expected tasks");
        verify(taskRepository, times(1)).findAll();
    }

    @Test
    void filterTasksWithAllParametersShouldReturnMatchingTasks() {
        when(taskRepository.filterTasks( status, category)).thenReturn(List.of(task1));

        List<Task> result = taskService.filterTasks(status, category);

        assertEquals(1, result.size());
        assertEquals(task1.getTitle(), result.get(0).getTitle());
        verify(taskRepository, times(1)).filterTasks(status, category);
    }

    @Test
    void filterTasksWithSomeNullParametersShouldReturnMatchingTasks() {
        when(taskRepository.filterTasks(status, null)).thenReturn(List.of(task1));

        List<Task> result = taskService.filterTasks(status, null);

        assertEquals(1, result.size());
        assertTrue(result.stream().allMatch(task -> task.getStatus() == status));
        verify(taskRepository, times(1)).filterTasks(status, null);
    }

    @Test
    void filterTasksWithAllNullParametersShouldReturnAllTasks() {
        when(taskRepository.filterTasks(null, null)).thenReturn(List.of(task1, task2));

        List<Task> result = taskService.filterTasks(null, null);

        assertEquals(2, result.size());
        verify(taskRepository, times(1)).filterTasks(null, null);
    }
}