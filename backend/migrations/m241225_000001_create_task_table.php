<?php

use yii\db\Migration;

class m241225_000001_create_task_table extends Migration
{
    public function safeUp(): void
    {
        $this->createTable('{{%task}}', [
            'id' => $this->primaryKey(),
            'title' => $this->string(255)->notNull(),
            'description' => $this->text(),
            'status' => $this->string(20)->notNull()->defaultValue('pending'),
            'priority' => $this->string(20)->notNull()->defaultValue('medium'),
            'due_date' => $this->date(),
            'created_at' => $this->datetime()->notNull(),
            'updated_at' => $this->datetime()->notNull(),
            'deleted_at' => $this->datetime(),
        ]);

        $this->createIndex('idx-task-status', '{{%task}}', 'status');
        $this->createIndex('idx-task-priority', '{{%task}}', 'priority');
        $this->createIndex('idx-task-due_date', '{{%task}}', 'due_date');
        $this->createIndex('idx-task-created_at', '{{%task}}', 'created_at');
        $this->createIndex('idx-task-deleted_at', '{{%task}}', 'deleted_at');

        $this->insert('{{%task}}', [
            'title' => 'Complete project documentation',
            'description' => 'Write comprehensive documentation for the task manager project',
            'status' => 'pending',
            'priority' => 'high',
            'due_date' => '2025-09-01',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $this->insert('{{%task}}', [
            'title' => 'Implement user authentication',
            'description' => 'Add JWT-based authentication system',
            'status' => 'in_progress',
            'priority' => 'medium',
            'due_date' => '2025-08-28',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $this->insert('{{%task}}', [
            'title' => 'Setup CI/CD pipeline',
            'description' => 'Configure automated testing and deployment',
            'status' => 'completed',
            'priority' => 'low',
            'due_date' => '2025-08-25',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);
    }

    public function safeDown(): void
    {
        $this->dropTable('{{%task}}');
    }
}
