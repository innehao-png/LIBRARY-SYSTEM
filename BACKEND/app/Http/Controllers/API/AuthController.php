<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\SigninRequest;
use App\Http\Resources\User\UserResource;
use App\Models\User;
use App\Services\ImageClassService;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    function signin(SigninRequest $request)
    {
        $user = User::where('name', $request->name)->first();

        if (!Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'password' => 'Password does not match.',
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response([
            'message' => 'User signed in.',
            'user' => new UserResource($user),
            'token' => $token
        ], 200);
    }

    function signout(Request $request)
    {
        $user = $request->user();
        $user->currentAccessToken()?->delete();

        return response([
            'message' => 'User signed out.'
        ], 200);
    }

    function verify(Request $request)
    {
        return response([
            'message' => 'Token is valid.',
            'user' => new UserResource($request->user())
        ], 200);
    }

    function updateProfileImage(UpdateProfileImageRequest $request)
    {
        $imageClass = ImageClassService::forUserModel();
        $user = $request->user();
        $oldImage = $user->getRawOriginal('profile_image');
        $newImage = null;

        try {
            $newImage = $imageClass->store($request->file('profile_image'));
            $user->profile_image = $newImage;
            $user->save();
        } catch (Exception $e) {
            // Save failed - delete the newly stored file so no orphan is left.
            $imageClass->delete($newImage);
            throw $e;
        }

        // Save succeeded — safe to delete the old file now.
        $imageClass->delete($oldImage);

        return response([
            'message' => 'User profile image updated successfully.',
            'profile_image' => $user->profile_image,
            'profile_thumbnail' => $user->profile_thumbnail,
        ], 200);
    }

    function deleteProfileImage(Request $request)
    {
        $imageClass = ImageClassService::forUserModel();
        $user = $request->user();
        $oldImage = $user->getRawOriginal('profile_image');

        $user->profile_image = null;
        $user->save();

        // Save succeeded — safe to delete the file now.
        $imageClass->delete($oldImage);

        return response([
            'message' => 'User profile image deleted successfully.',
        ], 200);
    }
}
