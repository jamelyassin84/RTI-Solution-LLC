<?php

namespace app\models;

use yii\behaviors\TimestampBehavior;
use yii\db\ActiveQuery;
use yii\db\ActiveRecord;
use yii\db\Expression;

/**
 * TaskLog model for audit logging
 *
 * @property int $id
 * @property int $task_id
 * @property string $action
 * @property string $changes
 * @property string $created_at
 */
class TaskLog extends ActiveRecord
{
    public static function tableName(): string
    {
        return 'task_log';
    }

    public function behaviors(): array
    {
        return [
            [
                'class' => TimestampBehavior::class,
                'createdAtAttribute' => 'created_at',
                'updatedAtAttribute' => false,
                'value' => new Expression('NOW()'),
            ],
        ];
    }

    public function rules(): array
    {
        return [
            [['task_id', 'action'], 'required'],
            [['task_id'], 'integer'],
            [['action'], 'string', 'max' => 50],
            [['changes'], 'string'],
            [['task_id'], 'exist', 'targetClass' => Task::class, 'targetAttribute' => 'id'],
        ];
    }

    public function attributeLabels(): array
    {
        return [
            'id' => 'ID',
            'task_id' => 'Task ID',
            'action' => 'Action',
            'changes' => 'Changes',
            'created_at' => 'Created At',
        ];
    }

    public function fields(): array
    {
        return [
            'id',
            'task_id',
            'action',
            'changes' => function () {
                return json_decode($this->changes, true, 512, JSON_THROW_ON_ERROR);
            },
            'created_at',
        ];
    }

    public function getTask(): ActiveQuery
    {
        return $this->hasOne(Task::class, ['id' => 'task_id']);
    }
}
