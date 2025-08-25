<?php

use yii\db\Migration;

class m241225_000003_create_task_tag_table extends Migration
{
    public function safeUp(): void
    {
        $this->createTable('{{%task_tag}}', [
            'task_id' => $this->integer()->notNull(),
            'tag_id' => $this->integer()->notNull(),
        ]);

        $this->addPrimaryKey('pk-task-tag', '{{%task_tag}}', ['task_id', 'tag_id']);

        $this->addForeignKey(
            'fk-task-tag-task',
            '{{%task_tag}}',
            'task_id',
            '{{%task}}',
            'id',
            'CASCADE',
            'CASCADE'
        );

        $this->addForeignKey(
            'fk-task-tag-tag',
            '{{%task_tag}}',
            'tag_id',
            '{{%tag}}',
            'id',
            'CASCADE',
            'CASCADE'
        );

        $this->insert('{{%task_tag}}', ['task_id' => 1, 'tag_id' => 1]);
        $this->insert('{{%task_tag}}', ['task_id' => 2, 'tag_id' => 2]);
        $this->insert('{{%task_tag}}', ['task_id' => 2, 'tag_id' => 4]);
        $this->insert('{{%task_tag}}', ['task_id' => 3, 'tag_id' => 2]);
    }

    public function safeDown(): void
    {
        $this->dropForeignKey('fk-task-tag-tag', '{{%task_tag}}');
        $this->dropForeignKey('fk-task-tag-task', '{{%task_tag}}');
        $this->dropTable('{{%task_tag}}');
    }
}
