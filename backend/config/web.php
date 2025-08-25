<?php

use app\models\User;
use yii\caching\FileCache;
use yii\debug\Module;
use yii\log\FileTarget;
use yii\rest\UrlRule;
use yii\symfonymailer\Mailer;
use yii\web\JsonParser;
use yii\web\Response;

$params = require __DIR__.'/params.php';
$db = require __DIR__.'/db.php';

$config = [
    'id' => 'task-manager-api',
    'name' => 'Task Manager API',
    'basePath' => dirname(__DIR__),
    'bootstrap' => ['log'],
    'aliases' => [
        '@bower' => '@vendor/bower-asset',
        '@npm' => '@vendor/npm-asset',
    ],
    'components' => [
        'request' => [
            'cookieValidationKey' => 'your-secret-key-here',
            'enableCsrfValidation' => false,
            'parsers' => [
                'application/json' => JsonParser::class,
            ],
        ],
        'cache' => [
            'class' => FileCache::class,
        ],
        'user' => [
            'identityClass' => User::class,
            'enableAutoLogin' => false,
            'enableSession' => false,
        ],
        'errorHandler' => [
            'errorAction' => 'site/error',
        ],
        'mailer' => [
            'class' => Mailer::class,
            'viewPath' => '@app/mail',
            'useFileTransport' => true,
        ],
        'log' => [
            'traceLevel' => YII_DEBUG ? 3 : 0,
            'targets' => [
                [
                    'class' => FileTarget::class,
                    'levels' => ['error', 'warning'],
                ],
            ],
        ],
        'db' => $db,
        'urlManager' => [
            'enablePrettyUrl' => true,
            'showScriptName' => false,
            'enableStrictParsing' => true,
            'rules' => [
                ['class' => UrlRule::class, 'controller' => 'api/task'],
                ['class' => UrlRule::class, 'controller' => 'api/tag'],
                'PATCH api/tasks/<id:\d+>/toggle-status' => 'api/task/toggle-status',
                'PATCH api/tasks/<id:\d+>/restore' => 'api/task/restore',
                'POST api/auth/login' => 'api/auth/login',
                'POST api/auth/register' => 'api/auth/register',
                'POST api/auth/logout' => 'api/auth/logout',
                'GET api/auth/user' => 'api/auth/user',
                'OPTIONS api/auth/<action>' => 'api/auth/options',
                'GET api/task-logs' => 'api/task-log/index',
                'OPTIONS api/task-logs' => 'api/task-log/options',
            ],
        ],
        'response' => [
            'class' => Response::class,
            'format' => yii\web\Response::FORMAT_JSON,
            'charset' => 'UTF-8',
            'on beforeSend' => static function ($event) {
                $response = $event->sender;
                $response->headers->add('Access-Control-Allow-Origin', '*');
                $response->headers->add('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
                $response->headers->add('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

                if (is_array($response?->data)) {
                    $response->data = [
                        'success' => $response->isSuccessful,
                        'data' => $response->data,
                        'message' => $response->statusText,
                    ];
                }
            },
        ],
    ],
    'params' => $params,
];

if (YII_ENV_DEV) {
    $config['bootstrap'][] = 'debug';
    $config['modules']['debug'] = [
        'class' => Module::class,
        'allowedIPs' => ['127.0.0.1', '::1'],
    ];

    $config['bootstrap'][] = 'gii';
    $config['modules']['gii'] = [
        'class' => \yii\gii\Module::class,
        'allowedIPs' => ['127.0.0.1', '::1'],
    ];
}

return $config;
