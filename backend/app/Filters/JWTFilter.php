<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class JWTFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $header = $request->getHeaderLine('Authorization');
        if (!$header) {
            return service('response')->setJSON(['status' => 'error', 'message' => 'Token not found'])->setStatusCode(401);
        }

        $token = str_replace('Bearer ', '', $header);

        try {
            $key = $_ENV['JWT_SECRET_KEY'] ?? 'your_default_secret_key_change_me';
            $decoded = JWT::decode($token, new Key($key, 'HS256'));
            // Save decoded info in request for later use (optional)
            $request->user_id = $decoded->uid;
            return;
        } catch (Exception $e) {
            return service('response')->setJSON(['status' => 'error', 'message' => 'Invalid or expired token'])->setStatusCode(401);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Do nothing
    }
}
