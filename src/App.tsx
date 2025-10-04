import { useState } from "react";
import "./App.css";
import { Protected } from "./Protected";
import { createClient } from "./api";
import { useAuth } from "./useAuth";
import { Button, Input } from "antd";
import useNotification from "antd/es/notification/useNotification";

function App() {
  const auth = useAuth();

  const [api, contextHolder] = useNotification();
  const [name, setName] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  async function fetchHello() {
    if (!name) {
      api.error({
        message: "Error",
        description: "Please enter your name.",
      });
      return;
    }

    if (auth.isAuthenticated) {
      setLoading(true);
      try {
        const client = await createClient();
        const r = await client.queries.sayHello({ name });
        if (r.data) {
          const match = r.data.match(/<reasoning>(.*?)<\/reasoning>(.*)/s);

          if (match) {
            const reasoning = match[1].trim();
            const message = match[2].trim();
            console.log("Reasoning:", reasoning);
            console.log("Message:", message);
            setResponse(message);
            api.success({
              message: "Success",
              description: `Response: ${message}`,
            });
          }
        }
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <>
      {contextHolder}
      <h1>Amplify Gen 2 - AI Demo</h1>
      <p>Welcome to the AWS Amplify React App!</p>

      <Protected>
        <p>This is a protected area.</p>
        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Input
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "300px", marginBottom: "20px" }}
          />

          <Button
            onClick={fetchHello}
            disabled={!auth.isAuthenticated || !name}
            loading={loading}
          >
            Submit
          </Button>
        </div>

        {response && (
          <div>
            <h2>Response:</h2>
            <p>{response}</p>
          </div>
        )}

        <Button
          style={{ marginTop: "20px" }}
          onClick={() => {
            auth.signOut({
              global: true,
            });
          }}
        >
          Sign Out
        </Button>
      </Protected>
    </>
  );
}

export default App;
