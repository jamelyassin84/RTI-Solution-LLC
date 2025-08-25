<?php

namespace app\controllers\api;

use app\models\Task;
use Yii;
use yii\data\ActiveDataProvider;
use yii\db\Exception;
use yii\filters\auth\HttpBearerAuth;
use yii\filters\Cors;
use yii\rest\ActiveController;
use yii\web\NotFoundHttpException;
use yii\web\ServerErrorHttpException;

class TaskController extends ActiveController
{
    public $modelClass = Task::class;

    public function behaviors(): array
    {
        $behaviors = parent::behaviors();

        $behaviors['corsFilter'] = [
            'class' => Cors::class,
            'cors' => [
                'Origin' => ['*'],
                'Access-Control-Request-Method' => ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
                'Access-Control-Request-Headers' => ['*'],
                'Access-Control-Allow-Credentials' => false,
                'Access-Control-Max-Age' => 86400,
            ],
        ];

        $behaviors['authenticator'] = [
            'class' => HttpBearerAuth::class,
            'except' => ['options'],
        ];

        return $behaviors;
    }

    public function actions(): array
    {
        $actions = parent::actions();

        $actions['index']['prepareDataProvider'] = [$this, 'prepareDataProvider'];

        unset($actions['delete']);

        return $actions;
    }

    public function prepareDataProvider(): ActiveDataProvider
    {
        return (new TaskSearch)->search(Yii::$app->request->queryParams);
    }

    /**
     * @throws NotFoundHttpException
     * @throws ServerErrorHttpException
     * @throws Exception
     */
    public function actionDelete($id): void
    {
        $model = $this->findModel($id);

        if ($model->softDelete()) {
            Yii::$app->response->statusCode = 204;

            return;
        }

        throw new ServerErrorHttpException('Failed to delete the task.');
    }

    /**
     * @throws NotFoundHttpException
     */
    protected function findModel($id): Task
    {
        $model = Task::findOne($id);

        if ($model === null) {
            throw new NotFoundHttpException('Task not found.');
        }

        return $model;
    }

    /**
     * @throws NotFoundHttpException
     * @throws ServerErrorHttpException
     * @throws Exception
     */
    public function actionToggleStatus($id): Task
    {
        $model = $this->findModel($id);

        if ($model->toggleStatus()) {
            return $model;
        }

        throw new ServerErrorHttpException('Failed to toggle task status.');
    }

    /**
     * @throws NotFoundHttpException
     * @throws ServerErrorHttpException
     * @throws Exception
     */
    public function actionRestore($id): Task
    {
        $model = Task::findOne($id);

        if (! $model) {
            throw new NotFoundHttpException('Task not found.');
        }

        if ($model->restore()) {
            return $model;
        }

        throw new ServerErrorHttpException('Failed to restore the task.');
    }

    public function actionOptions($id = null): void
    {
        Yii::$app->response->statusCode = 200;
    }
}

class TaskSearch extends Task
{
    public ?string $due_date_from = null;

    public ?string $due_date_to = null;

    public ?string $search = null;

    public ?string $tag = null;

    public ?string $page = null;

    public ?string $per_page = null;

    public function rules(): array
    {
        return [
            [['status', 'priority', 'search', 'tag'], 'safe'],
            [['due_date_from', 'due_date_to'], 'date', 'format' => 'yyyy-MM-dd'],
            [['page', 'per_page'], 'integer', 'min' => 1],
        ];
    }

    public function search($params): ActiveDataProvider
    {
        $query = Task::find();

        $dataProvider = new ActiveDataProvider([
            'query' => $query,
            'pagination' => [
                'pageSize' => isset($params['per_page']) ? (int) $params['per_page'] : 20,
                'page' => isset($params['page']) ? (int) $params['page'] - 1 : 0,
            ],
            'sort' => [
                'defaultOrder' => ['created_at' => SORT_DESC],
                'attributes' => [
                    'created_at',
                    'due_date',
                    'priority' => [
                        'asc' => ['priority' => SORT_ASC],
                        'desc' => ['priority' => SORT_DESC],
                    ],
                ],
            ],
        ]);

        $this->load($params, '');

        if (! $this->validate()) {
            return $dataProvider;
        }

        if (! empty($this->status)) {
            $query->andFilterWhere(['status' => $this->status]);
        }

        if (! empty($this->priority)) {
            $query->andFilterWhere(['priority' => $this->priority]);
        }

        if (! empty($this->due_date_from)) {
            $query->andFilterWhere(['>=', 'due_date', $this->due_date_from]);
        }

        if (! empty($this->due_date_to)) {
            $query->andFilterWhere(['<=', 'due_date', $this->due_date_to]);
        }

        if (! empty($this->search)) {
            $query->andFilterWhere(['like', 'title', $this->search]);
        }

        if (! empty($this->tag)) {
            $query->joinWith('tags')
                ->andFilterWhere([
                    'or',
                    ['tag.name' => $this->tag],
                    ['tag.id' => $this->tag],
                ]);
        }

        return $dataProvider;
    }
}
