import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient } from "mongodb";
import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const knowledgeBasePath = path.join(__dirname, "../../knowledge-base/IIITDM_Kurnool_Knowledge_Base.txt");
const fallbackResponse = "I don't have that information right now. Call the institute office at 08518-289114.";
const stopWords = new Set(["about", "after", "also", "and", "are", "can", "could", "does", "for", "from", "give", "have", "how", "into", "is", "tell", "that", "the", "their", "them", "there", "this", "what", "when", "where", "which", "who", "with", "would", "you", "your"]);

let mongoClient;
let knowledgeChunks = [];
let embeddings;
let vectorStore;

const getMongoClient = async () => {
    if (!mongoClient) {
        if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set in .env");
        mongoClient = new MongoClient(process.env.MONGODB_URI);
        await mongoClient.connect();
    }
    return mongoClient;
};

const getEmbeddings = () => {
    if (!process.env.GOOGLE_API_KEY) throw new Error("GOOGLE_API_KEY is not set in .env");
    if (!embeddings) {
        embeddings = new GoogleGenerativeAIEmbeddings({
            apiKey: process.env.GOOGLE_API_KEY,
            model: "gemini-embedding-001",
        });
    }
    return embeddings;
};

const loadKnowledgeChunks = async () => {
    if (knowledgeChunks.length) return knowledgeChunks;
    const loader = new TextLoader(knowledgeBasePath);
    const docs = await loader.load();
    const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 200 });
    knowledgeChunks = await splitter.splitDocuments(docs);
    if (!knowledgeChunks.length) throw new Error("Knowledge base is empty");
    return knowledgeChunks;
};

const getVectorStore = async () => {
    if (vectorStore) return vectorStore;
    const client = await getMongoClient();
    vectorStore = new MongoDBAtlasVectorSearch(getEmbeddings(), {
        collection: client.db("iiitdmk_db").collection("knowledge_docs"),
        indexName: "iiitdmk_vector_index",
        textKey: "text",
        embeddingKey: "embedding",
    });
    return vectorStore;
};

export const initializeKnowledgeBase = async () => {
    const chunks = await loadKnowledgeChunks();
    const client = await getMongoClient();
    const collection = client.db("iiitdmk_db").collection("knowledge_docs");
    const storedCount = await collection.countDocuments({ embedding: { $exists: true, $not: { $size: 0 } } });

    if (storedCount >= chunks.length) {
        console.log(`Knowledge base loaded locally (${chunks.length} chunks); ${storedCount} embedded chunks are stored in MongoDB.`);
        return;
    }

    console.log(`Indexing ${chunks.length} knowledge-base chunks in MongoDB...`);
    const store = await getVectorStore();
    if (storedCount > 0) await collection.deleteMany({});
    await store.addDocuments(chunks);
    console.log(`Stored ${chunks.length} knowledge-base chunks in MongoDB.`);
};

const getKeywordMatches = (question) => {
    const terms = [...new Set((question.toLowerCase().match(/[a-z0-9]+/g) || []).filter((term) => term.length > 2 && !stopWords.has(term)))];
    if (!terms.length) return [];

    return knowledgeChunks
        .map((doc) => {
            const content = doc.pageContent.toLowerCase();
            const score = terms.reduce((total, term) => total + (content.includes(term) ? 1 + Math.min((content.match(new RegExp(`\\b${term}\\b`, "g")) || []).length, 3) * 0.15 : 0), 0);
            return { doc, score };
        })
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
        .map(({ doc }) => doc);
};

const getRetrievedContext = async (question) => {
    const matches = new Map();
    try {
        const vectorDocs = await (await getVectorStore()).similaritySearch(question, 4);
        for (const doc of vectorDocs) matches.set(doc.pageContent, doc);
    } catch (error) {
        console.warn("Atlas vector search unavailable; using local knowledge-base search.", error.message);
    }
    for (const doc of getKeywordMatches(question)) matches.set(doc.pageContent, doc);
    return [...matches.values()].slice(0, 6);
};

const contentToText = (content) => {
    if (typeof content === "string") return content;
    if (!Array.isArray(content)) return "";
    return content.map((block) => typeof block === "string" ? block : block?.text || "").filter(Boolean).join("\n").trim();
};

export const getRAGResponse = async (question) => {
    try {
        const chunks = await loadKnowledgeChunks();
        const docs = await getRetrievedContext(question);
        if (!docs.length) {
            console.info(`No knowledge-base match for question: ${question}`);
            return fallbackResponse;
        }

        const context = docs.map((doc) => doc.pageContent).join("\n\n---\n\n");
        const model = new ChatGoogleGenerativeAI({ model: "gemini-2.5-flash", temperature: 0.2 });
        const result = await model.invoke(
            `You are the IIITDMK College Chatbot. Answer the user's question using only the provided IIITDM Kurnool knowledge-base context. If the context does not contain the answer, reply exactly: "${fallbackResponse}". Be concise and clear.\n\nKnowledge-base context:\n${context}\n\nUser question: ${question}`
        );
        const answer = contentToText(result.content);
        return answer || fallbackResponse;
    } catch (error) {
        console.error("RAG response error:", error);
        return "I'm having trouble connecting right now. Please try again or call the institute office at 08518-289114.";
    }
};
