<?php

namespace tests\unit;

use app\models\Task;
use PHPUnit\Framework\TestCase;

class TaskControllerTest extends TestCase
{
    public function test_task_creation()
    {
        $task = new Task;
        $task->title = 'Test Task';
        $task->description = 'Test Description';
        $task->status = Task::STATUS_PENDING;
        $task->priority = Task::PRIORITY_MEDIUM;

        $this->assertTrue($task->validate());
        $this->assertEquals('Test Task', $task->title);
        $this->assertEquals(Task::STATUS_PENDING, $task->status);
        $this->assertEquals(Task::PRIORITY_MEDIUM, $task->priority);
    }

    public function test_task_validation()
    {
        $task = new Task;
        $task->title = 'abc'; // Too short

        $this->assertFalse($task->validate());
        $this->assertArrayHasKey('title', $task->errors);
    }

    public function test_task_status_toggle()
    {
        $task = new Task;
        $task->title = 'Toggle Test Task';
        $task->status = Task::STATUS_PENDING;

        // Mock the save method since we're not using a real database
        $task->toggleStatus();
        $this->assertEquals(Task::STATUS_IN_PROGRESS, $task->status);
    }

    public function test_task_status_options()
    {
        $options = Task::getStatusOptions();

        $this->assertIsArray($options);
        $this->assertArrayHasKey(Task::STATUS_PENDING, $options);
        $this->assertArrayHasKey(Task::STATUS_IN_PROGRESS, $options);
        $this->assertArrayHasKey(Task::STATUS_COMPLETED, $options);
    }

    public function test_task_priority_options()
    {
        $options = Task::getPriorityOptions();

        $this->assertIsArray($options);
        $this->assertArrayHasKey(Task::PRIORITY_LOW, $options);
        $this->assertArrayHasKey(Task::PRIORITY_MEDIUM, $options);
        $this->assertArrayHasKey(Task::PRIORITY_HIGH, $options);
    }
}
