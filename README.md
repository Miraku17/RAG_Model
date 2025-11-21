# RAG Model for Real Estate Unit Availability

This project implements a Retrieval-Augmented Generation (RAG) model in Node.js to answer questions about real estate unit availability based on data from a CSV and an Excel file.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/en/) (which includes npm)
- An [OpenAI account](https://beta.openai.com/signup/) to get an API key.

## Getting Started

To get started with this application, follow these steps:

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Set Up Environment Variables:**
    *   Create a `.env` file in the root of the project.
    *   Add your OpenAI API key to the `.env` file:
        ```
        OPENAI_API_KEY=your_openai_api_key
        ```

3.  **Start the Application:**
    *   Start the server with the following command:
        ```bash
        npm start
        ```

4.  **Access the Chat Widget:**
    *   Open your web browser and navigate to [http://localhost:3000](http://localhost:3000) to start chatting with the RAG model.


## API Usage

You can query the RAG model by sending a POST request to the `/query` endpoint.

- **Endpoint:** `/query`
- **Method:** `POST`
- **Body:**

  ```json
  {
    "question": "Your question about unit availability"
  }
  ```

### Example

Here's an example of how to query the API using `curl`:

```bash
curl -X POST http://localhost:3000/query \
-H "Content-Type: application/json" \
-d '{"question": "What 2BR units are available?"}'
```

The API will respond with a JSON object containing the answer.