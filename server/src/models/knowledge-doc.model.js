import mongoose, { Schema } from "mongoose";
const knowledgeDocSchema = new Schema({
    text: {
        type: String,
        required: true,
    },
    embedding: {
        type: [Number],
        required: true,
    },
    metadata: {
        type: Schema.Types.Mixed,
        default: {},
    },
}, {
    timestamps: true,
    collection: "knowledge_docs",
});
const KnowledgeDoc = mongoose.model("KnowledgeDoc", knowledgeDocSchema);
export default KnowledgeDoc;
