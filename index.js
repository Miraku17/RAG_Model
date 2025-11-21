require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { OpenAIEmbeddings, ChatOpenAI } = require('@langchain/openai');
const { MemoryVectorStore } = require('langchain/vectorstores/memory');
const { PromptTemplate } = require('@langchain/core/prompts');
const { RunnableSequence } = require('@langchain/core/runnables');
const { StringOutputParser } = require('@langchain/core/output_parsers');
const { loadAndProcessData } = require('./load-data.js');

const { RunnablePassthrough } = require('@langchain/core/runnables');

const main = async () => {
    const documents = loadAndProcessData();

    const embeddings = new OpenAIEmbeddings();
    const vectorStore = await MemoryVectorStore.fromDocuments(documents, embeddings);
    const retriever = vectorStore.asRetriever();

    const template = `Answer the question based only on the following context:
    {context}
    
    Question: {question}`;
    const prompt = PromptTemplate.fromTemplate(template);

    const model = new ChatOpenAI();

    const chain = RunnableSequence.from([
      {
        context: (input) => retriever.invoke(input.question),
        question: (input) => input.question,
      },
      {
        context: (input) =>
          input.context.map((doc) => doc.pageContent).join('\n\n'),
        question: (input) => input.question,
      },
      prompt,
      model,
      new StringOutputParser(),
    ]);

    const app = express();
    app.use(express.static('public'));
    app.use(bodyParser.json());

    app.post('/query', async (req, res) => {
        const { question } = req.body;
        if (!question) {
            return res.status(400).json({ error: 'Question is required' });
        }

        try {
            const result = await chain.invoke({ question });
            res.json({ answer: result });
        } catch (error) {
            console.error('Error processing query:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

main().catch(err => {
    console.error(err);
    process.exit(1);
});
