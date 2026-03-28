<?php

namespace Config;

use CodeIgniter\Router\RouteCollection;

$routes = service('routes');

// Default Route
$routes->get('/', 'Home::index');

// Auth Routes (Public)
$routes->post('api/login', 'Auth::login');
$routes->post('api/register', 'Auth::register');

// Teacher & User CRUD (Protected by jwtAuth filter)
$routes->group('api', ['filter' => 'jwtAuth'], function($routes) {
    $routes->get('teachers', 'Teacher::index');
    $routes->post('teacher', 'Teacher::create');
    $routes->get('users', 'User::index');
});
