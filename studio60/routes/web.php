<?php

use Illuminate\Support\Facades\Route;
use Statamic\Facades\Entry;

// Route::statamic('example', 'example-view', [
//    'title' => 'Example'
// ]);

Route::get('/api/services', function () {
    $services = Entry::query()
        ->where('collection', 'services')
        ->whereStatus('published')
        ->get();

    return response()->json($services->map(function ($entry) {
        return array_merge($entry->data()->all(), [
            'id' => $entry->id(),
            'title' => $entry->get('title'),
            'slug' => $entry->slug(),
        ]);
    })->values());
});

Route::get('/api/projects', function () {
    $projects = Entry::query()
        ->where('collection', 'projects')
        ->whereStatus('published')
        ->get();

    return response()->json($projects->map(function ($entry) {
        return array_merge($entry->data()->all(), [
            'id' => $entry->id(),
            'title' => $entry->get('title'),
            'slug' => $entry->slug(),
        ]);
    })->values());
});
