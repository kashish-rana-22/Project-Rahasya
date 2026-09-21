const mongoose=require('mongoose')
const chapterSchema = new mongoose.Schema(
  {
    chapterNo: {
      type: Number,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard", "Extreme"],
      default: "Medium",
    },

    estimatedTime: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports=mongoose.model("Chapter",chapterSchema)
