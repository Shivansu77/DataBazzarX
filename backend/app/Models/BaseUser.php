<?php

namespace App\Models;

if (extension_loaded('mongodb')) {
    abstract class BaseUser extends \MongoDB\Laravel\Auth\User
    {
    }
} else {
    abstract class BaseUser extends \Illuminate\Foundation\Auth\User
    {
    }
}
