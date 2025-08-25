<?php

use yii\db\Migration;

class m241225_000002_create_tag_table extends Migration
{
    public function safeUp(): void
    {
        $this->createTable('{{%tag}}', [
            'id' => $this->primaryKey(),
            'name' => $this->string(255)->notNull()->unique(),
            'color' => $this->string(7)->notNull()->defaultValue('#007bff'),
            'created_at' => $this->datetime()->notNull(),
            'updated_at' => $this->datetime()->notNull(),
        ]);

        $this->insert('{{%tag}}', [
            'name' => 'Frontend',
            'color' => '#17a2b8',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $this->insert('{{%tag}}', [
            'name' => 'Backend',
            'color' => '#28a745',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $this->insert('{{%tag}}', [
            'name' => 'Bug',
            'color' => '#dc3545',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $this->insert('{{%tag}}', [
            'name' => 'Feature',
            'color' => '#ffc107',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);
    }

    public function safeDown(): void
    {
        $this->dropTable('{{%tag}}');
    }
}
