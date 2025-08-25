<?php

use yii\db\Connection;

return [
    'class' => Connection::class,
    'dsn' => 'mysql:host=localhost:3307;dbname=task_manager',
    'username' => 'taskuser',
    'password' => 'taskpass',
    'charset' => 'utf8',
];
