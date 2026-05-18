<?php

namespace App\Models;

if (extension_loaded('mongodb')) {
    class BaseModel extends \MongoDB\Laravel\Eloquent\Model
    {
    }
} else {
    class BaseModel extends \Illuminate\Database\Eloquent\Model
    {
    }
}
