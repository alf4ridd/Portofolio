<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name'    => ['required', 'string', 'max:100'],
            'email'   => ['required', 'email', 'max:150'],
            'subject' => ['required', 'string', 'max:150'],
            'message' => ['required', 'string', 'max:3000'],
            'website' => ['nullable', 'max:0'], // honeypot anti-spam
        ]);

        try {
            Mail::raw(
                "Dari: {$data['name']} <{$data['email']}>\n\n{$data['message']}",
                function ($m) use ($data) {
                    $m->to(config('portfolio.email'))
                      ->replyTo($data['email'], $data['name'])
                      ->subject('[Portfolio] ' . $data['subject']);
                }
            );
        } catch (\Throwable $e) {
            Log::error('Contact mail failed: ' . $e->getMessage());
            return response()->json(['message' => 'Pesan gagal terkirim. Coba lagi nanti atau kirim langsung ke email.'], 500);
        }

        return response()->json(['message' => 'Pesan terkirim. Terima kasih!']);
    }
}