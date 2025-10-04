
import { Authenticator } from '@aws-amplify/ui-react';
import { getCurrentUser, type AuthUser } from 'aws-amplify/auth';
import { useEffect, useState } from 'react';
import { Hub } from 'aws-amplify/utils';
import "@aws-amplify/ui-react/styles.css";

export function Protected({ children, }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<AuthUser | null>(null);

    function checkUser() {
        getCurrentUser().then(u => {
            setUser(u);
            setLoading(false);
        }).catch(error => {
            console.error("Error fetching current user:", error);

            setLoading(false);
            setUser(null);
        });
    }

    useEffect(() => {
        const sub = Hub.listen('auth', ({ payload }) => {
            if (payload.event === 'signedIn' || payload.event === 'signedOut') {
                checkUser();
            }
        })

        checkUser();

        return sub
    }, []);

    if (loading || !user) {
        return (
            <Authenticator
                hideSignUp={true}
                initialState='signIn'>
            </Authenticator>
        );
    }

    return <div>{children}</div>
}
