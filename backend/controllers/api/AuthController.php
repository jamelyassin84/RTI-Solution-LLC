<?php

namespace app\controllers\api;

use app\models\User;
use Yii;
use yii\db\Exception;
use yii\filters\Cors;
use yii\rest\Controller;

class AuthController extends Controller
{
    public function behaviors(): array
    {
        $behaviors = parent::behaviors();

        $behaviors['corsFilter'] = [
            'class' => Cors::class,
            'cors' => [
                'Origin' => ['*'],
                'Access-Control-Request-Method' => ['GET', 'POST', 'OPTIONS'],
                'Access-Control-Request-Headers' => ['*'],
                'Access-Control-Allow-Credentials' => false,
                'Access-Control-Max-Age' => 86400,
            ],
        ];

        return $behaviors;
    }

    public function actionLogin(): array
    {
        $username = Yii::$app->request->post('username');
        $password = Yii::$app->request->post('password');

        $validCredentials = [
            'admin' => 'admin123',
            'user' => 'user123',
            'demo' => 'demo123',
        ];

        if (isset($validCredentials[$username]) && $validCredentials[$username] === $password) {
            $userNames = [
                'admin' => 'Administrator',
                'user' => 'User',
                'demo' => 'Demo User',
            ];

            // Find or create user in database
            $user = User::findByUsername($username);
            if (! $user) {
                $user = new User;
                $user->username = $username;
                $user->email = $username.'@example.com';
                $user->name = $userNames[$username];
            }

            // Generate and save token
            $token = 'jwt-token-'.$username.'-'.time();
            $user->auth_token = $token;
            $user->save();

            return [
                'token' => $token,
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'username' => $username,
                    'email' => $username.'@example.com',
                    'role' => $username === 'admin' ? 'admin' : 'user',
                ],
            ];
        }

        Yii::$app->response->statusCode = 401;

        return [
            'error' => 'Invalid credentials',
            'message' => 'Please check your username and password',
        ];
    }

    /**
     * @throws Exception
     */
    public function actionRegister(): array
    {
        $name = Yii::$app->request->post('name');
        $username = Yii::$app->request->post('username');
        $email = Yii::$app->request->post('email');
        $password = Yii::$app->request->post('password');

        if (empty($username) || empty($password) || empty($email) || empty($name)) {
            Yii::$app->response->statusCode = 400;

            return [
                'error' => 'All fields are required',
                'message' => 'Please fill in all required fields',
            ];
        }

        if (User::findByUsername($username)) {
            Yii::$app->response->statusCode = 400;

            return [
                'error' => 'Username already exists',
                'message' => 'Please choose a different username',
            ];
        }

        if (User::findOne(['email' => $email])) {
            Yii::$app->response->statusCode = 400;

            return [
                'error' => 'Email already exists',
                'message' => 'Please choose a different email',
            ];
        }

        $user = new User;
        $user->name = $name;
        $user->username = $username;
        $user->email = $email;
        $token = 'jwt-token-'.$username.'-'.time();
        $user->auth_token = $token;

        if ($user->save()) {
            return [
                'token' => $token,
                'user' => [
                    'id' => $user->id,
                    'name' => $name,
                    'username' => $username,
                    'email' => $email,
                    'role' => 'user',
                ],
            ];
        }

        Yii::$app->response->statusCode = 500;

        return [
            'error' => 'Registration failed',
            'message' => 'Unable to create user account',
            'errors' => $user->errors,
        ];
    }

    public function actionUser(): array
    {
        $token = Yii::$app->request->headers->get('Authorization');

        if (! $token) {
            Yii::$app->response->statusCode = 401;

            return [
                'error' => 'Token required',
                'message' => 'Authorization header is required',
            ];
        }

        $token = str_replace('Bearer ', '', $token);

        if (str_starts_with($token, 'jwt-token-')) {
            $parts = explode('-', $token);
            $username = $parts[2] ?? 'unknown';

            $userNames = [
                'admin' => 'Administrator',
                'user' => 'User',
                'demo' => 'Demo User',
            ];

            return [
                'id' => $username === 'admin' ? 1 : ($username === 'demo' ? 3 : 2),
                'name' => $userNames[$username] ?? 'Unknown User',
                'username' => $username,
                'email' => $username.'@example.com',
                'role' => $username === 'admin' ? 'admin' : 'user',
            ];
        }

        Yii::$app->response->statusCode = 401;

        return [
            'error' => 'Invalid token',
            'message' => 'Token is invalid or expired',
        ];
    }

    public function actionLogout(): array
    {
        return [
            'message' => 'Successfully logged out',
        ];
    }

    public function actionOptions(): void
    {
        Yii::$app->response->statusCode = 200;
    }
}
