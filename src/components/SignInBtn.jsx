import { SignedIn, SignedOut, SignInButton, SignOutButton, User, UserDropdown, UserProfile } from '@asgardeo/react'

function SignInBtn() {
    return (<>
        <SignedIn>
            <UserDropdown />
            <SignOutButton />
        </SignedIn>
        <SignedOut>
            <SignInButton />
        </SignedOut>
    </>
    );
}

export default SignInBtn;