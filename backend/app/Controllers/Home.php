<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;

class Home extends ResourceController
{
    protected $format = 'json';

    public function index()
    {
        return $this->respond([
            'status'  => 'success',
            'message' => 'TeacherHub Backend API is running!',
            'version' => '1.0.0',
            'api_base' => '/api'
        ]);
    }
}
