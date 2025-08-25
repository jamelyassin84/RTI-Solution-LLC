<?php

namespace app\models;

use JsonException;
use yii\base\InvalidConfigException;
use yii\behaviors\TimestampBehavior;
use yii\db\ActiveQuery;
use yii\db\ActiveRecord;
use yii\db\Exception;
use yii\db\Expression;

/**
 * Task model
 *
 * @property int $id
 * @property string $title
 * @property string $description
 * @property string $status
 * @property string $priority
 * @property string $due_date
 * @property string $created_at
 * @property string $updated_at
 * @property string $deleted_at
 * @property mixed|null $tags
 */
class Task extends ActiveRecord
{
    public const STATUS_PENDING = 'pending';

    public const STATUS_IN_PROGRESS = 'in_progress';

    public const STATUS_COMPLETED = 'completed';

    public const PRIORITY_LOW = 'low';

    public const PRIORITY_MEDIUM = 'medium';

    public const PRIORITY_HIGH = 'high';

    public static function tableName(): string
    {
        return 'task';
    }

    public static function find(): ActiveQuery
    {
        return parent::find()->andWhere(['deleted_at' => null]);
    }

    public static function getStatusOptions(): array
    {
        return [
            self::STATUS_PENDING => 'Pending',
            self::STATUS_IN_PROGRESS => 'In Progress',
            self::STATUS_COMPLETED => 'Completed',
        ];
    }

    public static function getPriorityOptions(): array
    {
        return [
            self::PRIORITY_LOW => 'Low',
            self::PRIORITY_MEDIUM => 'Medium',
            self::PRIORITY_HIGH => 'High',
        ];
    }

    public function behaviors(): array
    {
        return [
            [
                'class' => TimestampBehavior::class,
                'createdAtAttribute' => 'created_at',
                'updatedAtAttribute' => 'updated_at',
                'value' => new Expression('NOW()'),
            ],
        ];
    }

    public function rules(): array
    {
        return [
            [['title'], 'required'],
            [['title'], 'string', 'min' => 5, 'max' => 255],
            [['description'], 'string'],
            [['status'], 'in', 'range' => [self::STATUS_PENDING, self::STATUS_IN_PROGRESS, self::STATUS_COMPLETED]],
            [['priority'], 'in', 'range' => [self::PRIORITY_LOW, self::PRIORITY_MEDIUM, self::PRIORITY_HIGH]],
            [['due_date'], 'date', 'format' => 'yyyy-MM-dd'],
            [['status'], 'default', 'value' => self::STATUS_PENDING],
            [['priority'], 'default', 'value' => self::PRIORITY_MEDIUM],
            [['deleted_at'], 'safe'],
        ];
    }

    public function attributeLabels(): array
    {
        return [
            'id' => 'ID',
            'title' => 'Title',
            'description' => 'Description',
            'status' => 'Status',
            'priority' => 'Priority',
            'due_date' => 'Due Date',
            'created_at' => 'Created At',
            'updated_at' => 'Updated At',
            'deleted_at' => 'Deleted At',
        ];
    }

    public function fields(): array
    {
        return [
            'id',
            'title',
            'description',
            'status',
            'priority',
            'due_date',
            'created_at',
            'updated_at',
            'tags' => function () {
                return $this->tags;
            },
        ];
    }

    /**
     * @throws Exception
     */
    public function softDelete(): bool
    {
        $this->deleted_at = new Expression('NOW()');

        return $this->save(false);
    }

    /**
     * @throws Exception
     */
    public function restore(): bool
    {
        $this->deleted_at = null;

        return $this->save(false);
    }

    /**
     * @throws Exception
     */
    public function toggleStatus(): bool
    {
        $statusOrder = [
            self::STATUS_PENDING => self::STATUS_IN_PROGRESS,
            self::STATUS_IN_PROGRESS => self::STATUS_COMPLETED,
            self::STATUS_COMPLETED => self::STATUS_PENDING,
        ];

        $this->status = $statusOrder[$this->status] ?? self::STATUS_PENDING;

        return $this->save(false);
    }

    /**
     * @throws InvalidConfigException
     */
    public function getTags(): ActiveQuery
    {
        return $this->hasMany(Tag::class, ['id' => 'tag_id'])
            ->viaTable('task_tag', ['task_id' => 'id']);
    }

    public function getTaskTags(): ActiveQuery
    {
        return $this->hasMany(TaskTag::class, ['task_id' => 'id']);
    }

    public function getTaskLogs(): ActiveQuery
    {
        return $this->hasMany(TaskLog::class, ['task_id' => 'id']);
    }

    /**
     * @throws Exception
     * @throws JsonException
     */
    public function afterSave($insert, $changedAttributes): void
    {
        parent::afterSave($insert, $changedAttributes);

        $action = $insert ? 'create' : 'update';
        $this->createAuditLog($action, $changedAttributes);
    }

    /**
     * @throws Exception
     * @throws JsonException
     */
    protected function createAuditLog($action, $changedAttributes = []): void
    {
        $log = new TaskLog;
        $log->task_id = $this->id;
        $log->action = $action;
        $log->changes = json_encode($changedAttributes, JSON_THROW_ON_ERROR);
        $log->created_at = new Expression('NOW()');
        $log->save(false);
    }

    /**
     * @throws Exception
     * @throws JsonException
     */
    public function afterDelete(): void
    {
        parent::afterDelete();
        $this->createAuditLog('delete');
    }
}
