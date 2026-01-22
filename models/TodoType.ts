import mongoose, { Schema, models } from "mongoose";

const TodoTypeSchema = new Schema(
    {
        name: { type: String, required: true },
        color: { type: String, required: true},
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true }

    }, 
    { timestamps: true }

);

export default models.TodoType || mongoose.model("TodoType", TodoTypeSchema);