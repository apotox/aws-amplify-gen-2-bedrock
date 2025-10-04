import { generateClient } from "aws-amplify/data";
import type { Schema } from "../amplify/data/resource";
import { getCurrentUser, fetchAuthSession } from "aws-amplify/auth";

export async function createClient() {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("User is not authenticated");
    }

    const session = await fetchAuthSession();
    const client = generateClient<Schema>({
       authMode: 'userPool',
       authToken: session.tokens!.idToken!.toString(),
    });

    return client;
}
