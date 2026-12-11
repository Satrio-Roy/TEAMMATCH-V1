<?php

namespace App\Hashing;

use Illuminate\Hashing\BcryptHasher;

class CompatibleBcryptHasher extends BcryptHasher
{
    /**
     * Valid Bcrypt hashes produced by non-PHP libraries (e.g. pgcrypto, bcryptjs)
     * often use the $2a$ or $2b$ prefix. PHP's password_verify() supports them,
     * while password_get_info() only reports algoName="bcrypt" for $2y$.
     */
    private const LEGACY_BCRYPT_PATTERN = '/^\$2[ab]\$(?:0[4-9]|[12][0-9]|3[01])\$[.\/A-Za-z0-9]{53}$/';

    /**
     * Verify the hashed value uses Bcrypt ($2y$, $2a$, or $2b$).
     *
     * @param  string  $hashedValue
     * @return bool
     */
    protected function isUsingCorrectAlgorithm($hashedValue)
    {
        if (parent::isUsingCorrectAlgorithm($hashedValue)) {
            return true;
        }

        return is_string($hashedValue)
            && preg_match(self::LEGACY_BCRYPT_PATTERN, $hashedValue) === 1;
    }
}
