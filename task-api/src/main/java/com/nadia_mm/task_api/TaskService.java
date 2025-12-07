package com.nadia_mm.task_api;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(TaskService.class);
    
    public List<Task> findAll() {
        LOGGER.info("Fetching all tasks");
        return taskRepository.findAll();
    }

    public Task findById(Long id) {
        LOGGER.info("Fetching task with id={}", id);
        return taskRepository.findById(id)
                .orElseThrow(() -> {
                    LOGGER.warn("Task with id={} not found", id);
                    return new RuntimeException("Task not found");
                });
    }

    public Task save(Task task) {
        LOGGER.info("Creating new task: title='{}'", task.getTitle());
        return taskRepository.save(task);
    }

    public Task update(Long id, Task newTask) {
        LOGGER.info("Updating task id={}", id);
        Task task = findById(id);

        LOGGER.debug("Old Task: {}", task);
        LOGGER.debug("New Task Data: {}", newTask);

        task.setTitle(newTask.getTitle());
        task.setDescription(newTask.getDescription());
        task.setStatus(newTask.getStatus());
        task.setDueDate(newTask.getDueDate());

        Task updated = taskRepository.save(task);
        LOGGER.info("Task id={} updated successfully", id);
        return updated;
    }

    public void delete(Long id) {
        LOGGER.info("Deleting task id={}", id);
        taskRepository.deleteById(id);
        LOGGER.info("Task id={} deleted", id);
    }

    public List<Task> searchTasks(String keyword) {
        if (keyword == null) {
            return taskRepository.findAll();
        }
        return taskRepository.searchTasks(keyword);
    }

    public List<Task> filterTasks(Status status, String category) {
        LOGGER.info("Filtering tasks with status='{}', category='{}'", status,  category);
        return taskRepository.filterTasks(status, category);
    }
}
