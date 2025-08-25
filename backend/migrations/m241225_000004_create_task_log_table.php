<?php

use yii\db\Migration;

class m241225_000004_create_task_log_table extends Migration
{
    public function safeUp(): void
    {
        $this->createTable('{{%task_log}}', [
            'id' => $this->primaryKey(),
            'task_id' => $this->integer()->notNull(),
            'action' => $this->string(50)->notNull(),
            'changes' => $this->text(),
            'created_at' => $this->datetime()->notNull(),
        ]);

        $this->addForeignKey(
            'fk-task-log-task',
            '{{%task_log}}',
            'task_id',
            '{{%task}}',
            'id',
            'CASCADE',
            'CASCADE'
        );

        $this->createIndex('idx-task-log-task_id', '{{%task_log}}', 'task_id');
        $this->createIndex('idx-task-log-action', '{{%task_log}}', 'action');
        $this->createIndex('idx-task-log-created_at', '{{%task_log}}', 'created_at');
    }

    public function safeDown(): void
    {
        $this->dropForeignKey('fk-task-log-task', '{{%task_log}}');
        $this->dropTable('{{%task_log}}');
    }
}
