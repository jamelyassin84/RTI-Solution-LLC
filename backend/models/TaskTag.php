<?php

namespace app\models;

use yii\db\ActiveQuery;
use yii\db\ActiveRecord;

/**
 * TaskTag model - Junction table for Task and Tag many-to-many relationship
 *
 * @property int $task_id
 * @property int $tag_id
 */
class TaskTag extends ActiveRecord
{
    public static function tableName(): string
    {
        return 'task_tag';
    }

    public function rules(): array
    {
        return [
            [['task_id', 'tag_id'], 'required'],
            [['task_id', 'tag_id'], 'integer'],
            [['task_id'], 'exist', 'targetClass' => Task::class, 'targetAttribute' => 'id'],
            [['tag_id'], 'exist', 'targetClass' => Tag::class, 'targetAttribute' => 'id'],
            [['task_id', 'tag_id'], 'unique', 'targetAttribute' => ['task_id', 'tag_id']],
        ];
    }

    public function getTask(): ActiveQuery
    {
        return $this->hasOne(Task::class, ['id' => 'task_id']);
    }

    public function getTag(): ActiveQuery
    {
        return $this->hasOne(Tag::class, ['id' => 'tag_id']);
    }
}
