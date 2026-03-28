<?php

namespace App\Controllers;

use App\Models\UserModel;
use CodeIgniter\RESTful\ResourceController;

class User extends ResourceController
{
    protected $format = 'json';

    public function index()
    {
        $userModel = new UserModel();
        // Return all users, exclude password for security
        $users = $userModel->select('id, email, first_name, last_name, created_at')->findAll();
        return $this->respond($users);
    }
}
