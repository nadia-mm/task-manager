package com.nadia_mm.task_api;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TaskControllerTest {

    @Mock
    private TaskService service;

    @InjectMocks
    private TaskController controller;

    private final String title = "Sample Task";
    private final String description = "This is a sample task";
    private final Status status = Status.TODO;
    private final String category = "General";
    private  final LocalDate dueDate = LocalDate.now().plusDays(7);

    private final Task task = new Task(title, description, status, dueDate, category);

    private final Long existingId = 1L;

    private final Long nonExistingId = 999L;

    @Test
    void getAllShouldReturnListOfTasks() {
        List<Task> tasks = List.of(task);
        when(service.findAll()).thenReturn(tasks);

        List<Task> result = controller.getAllTasks();

        assertEquals(1, result.size());
        assertEquals(task.getTitle(), result.get(0).getTitle());
        assertEquals(task.getDescription(), result.get(0).getDescription());
        assertEquals(task.getStatus(), result.get(0).getStatus());
        assertEquals(task.getDueDate(), result.get(0).getDueDate());
        assertEquals(task.getCategory(), result.get(0).getCategory());
        verify(service, times(1)).findAll();
    }

    @Test
    void getByIdShouldReturnTaskWhenIdExists() {
        when(service.findById(existingId)).thenReturn(task);

        Task result = controller.getTaskById(existingId);

        assertEquals(task.getTitle(), result.getTitle());
        verify(service, times(1)).findById(1L);
    }

    @Test
    void getByIdShouldThrowExceptionWhenIdDoesNotExist() {
        when(service.findById(nonExistingId)).thenThrow(new RuntimeException("Task not found"));

        assertThrows(RuntimeException.class, () -> controller.getTaskById(nonExistingId));
        verify(service, times(1)).findById(nonExistingId);
    }

    @Test
    void createShouldSaveAndReturnTask() {
        when(service.save(task)).thenReturn(task);

        Task result = controller.createTask(task);

        assertEquals(task.getTitle(), result.getTitle());
        assertEquals(task.getDescription(), result.getDescription());
        assertEquals(task.getStatus(), result.getStatus());
        assertEquals(task.getDueDate(), result.getDueDate());
        assertEquals(task.getCategory(), result.getCategory());
        verify(service, times(1)).save(task);
    }

    @Test
    void updateShouldModifyAndReturnUpdatedTask() {
        when(service.update(existingId, task)).thenReturn(task);

        Task result = controller.updateTaskById(existingId, task);

        assertEquals(task.getTitle(), result.getTitle());
        assertEquals(task.getDescription(), result.getDescription());
        assertEquals(task.getStatus(), result.getStatus());
        assertEquals(task.getDueDate(), result.getDueDate());
        assertEquals(task.getCategory(), result.getCategory());
        verify(service, times(1)).update(existingId, task);
    }

    @Test
    void deleteShouldCallServiceDelete() {
        controller.deleteTaskById(existingId);

        verify(service, times(1)).delete(existingId);
    }


    @Test
    void searchTasksShouldReturnMatchingTasks() {
        List<Task> tasks = List.of(task);
        String keyword = title.split(" ")[0];
        when(service.searchTasks(keyword)).thenReturn(tasks);

        List<Task> result = controller.searchTasks(keyword);

        assertEquals(1, result.size());
        assertEquals(title, result.get(0).getTitle());
        verify(service, times(1)).searchTasks(keyword);
    }

    @Test
    void searchTasksWithNullKeywordShouldReturnAllTasks() {
        List<Task> tasks = List.of(task, task);
        when(service.searchTasks(null)).thenReturn(tasks);

        List<Task> result = controller.searchTasks(null);

        assertEquals(2, result.size());
        verify(service, times(1)).searchTasks(null);
    }

    @Test
    void filterTasksShouldReturnFilteredTasks() {
        List<Task> tasks = List.of(task);
        when(service.filterTasks(status, category)).thenReturn(tasks);

        List<Task> result = controller.filterTasks(status,category);

        assertEquals(1, result.size());
        assertEquals(task.getStatus(), result.get(0).getStatus());
        assertEquals(task.getCategory(), result.get(0).getCategory());
        verify(service, times(1)).filterTasks( status, category);
    }

    @Test
    void filterTasksWithSomeNullParametersShouldReturnFilteredTasks() {
        List<Task> tasks = List.of(task);
        when(service.filterTasks(status, null)).thenReturn(tasks);

        List<Task> result = controller.filterTasks(status, null);

        assertEquals(1, result.size());
        assertEquals(task.getTitle(), result.get(0).getTitle());
        verify(service, times(1)).filterTasks(status, null);
    }

    @Test
    void filterTasksWithAllNullParametersShouldReturnAllTasks() {
        List<Task> tasks = List.of(task, task);
        when(service.filterTasks(null, null)).thenReturn(tasks);

        List<Task> result = controller.filterTasks(null, null);

        assertEquals(2, result.size());
        verify(service, times(1)).filterTasks(null, null);
    }

}