import mongoose, { Schema, models, model } from "mongoose";

const PostSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

// tránh lỗi khi hot-reload trong dev
const Post = models.Post || model("Post", PostSchema);

export default Post;
