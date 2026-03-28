<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Models\TeacherModel;
use CodeIgniter\RESTful\ResourceController;

class Teacher extends ResourceController
{
    protected $format = 'json';

    // Single POST API to push data into both tables
    public function create()
    {
        $db = \Config\Database::connect();
        $db->transStart();

        try {
            $rules = [
                'email'           => 'required|valid_email|is_unique[auth_user.email]',
                'password'        => 'required|min_length[6]',
                'first_name'      => 'required',
                'last_name'       => 'required',
                'university_name' => 'required',
                'gender'          => 'required|in_list[Male,Female,Other]',
                'year_joined'     => 'required|exact_length[4]|numeric',
            ];

            if (!$this->validate($rules)) {
                return $this->fail($this->validator->getErrors());
            }

            $userModel = new UserModel();
            $user_id = $userModel->insert([
                'email'      => $this->request->getVar('email'),
                'password'   => $this->request->getVar('password'),
                'first_name' => $this->request->getVar('first_name'),
                'last_name'  => $this->request->getVar('last_name'),
            ]);

            $teacherModel = new TeacherModel();
            $teacherModel->insert([
                'user_id'         => $user_id,
                'university_name' => $this->request->getVar('university_name'),
                'gender'          => $this->request->getVar('gender'),
                'year_joined'     => $this->request->getVar('year_joined'),
            ]);

            $db->transComplete();

            if ($db->transStatus() === FALSE) {
                return $this->fail('Transaction failed');
            }

            return $this->respondCreated(['status' => 'success', 'message' => 'Teacher created successfully', 'user_id' => $user_id]);

        } catch (\Exception $e) {
            $db->transRollback();
            return $this->fail($e->getMessage());
        }
    }

    // Get all teachers for datatable
    public function index()
    {
        $teacherModel = new TeacherModel();
        return $this->respond($teacherModel->getFullTeacherData());
    }
}
