<?php

namespace App\Models;

use CodeIgniter\Model;

class TeacherModel extends Model
{
    protected $table = 'teachers';
    protected $primaryKey = 'id';
    protected $useAutoIncrement = true;
    protected $returnType = 'array';
    protected $useSoftDeletes = false;
    protected $allowedFields = ['user_id', 'university_name', 'gender', 'year_joined'];
    protected $useTimestamps = true;
    protected $createdField  = 'created_at';
    protected $updatedField  = 'updated_at';

    // Helper to get total data (Join)
    public function getFullTeacherData()
    {
        return $this->select('teachers.*, auth_user.email, auth_user.first_name, auth_user.last_name')
                    ->join('auth_user', 'auth_user.id = teachers.user_id')
                    ->findAll();
    }
}
