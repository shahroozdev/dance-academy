-- How the public registration form shows the class guide (Studio Admin → Settings). Additive only.
CREATE TYPE "RegistrationPolicyDisplay" AS ENUM ('FULL', 'COLLAPSED', 'HIDDEN');

-- AlterTable
ALTER TABLE "StudioSettings" ADD COLUMN     "registrationPolicyDisplay" "RegistrationPolicyDisplay" NOT NULL DEFAULT 'FULL';

