const {Chapter}=require('../models')
 const getChapters = async (req, res) => {
  try {
    const chapters = await Chapter.find().sort({ chapterNo: 1 });

    res.status(200).json({
      success: true,
      chapters,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

 const addChapter = async (req, res) => {
  try {
    const { chapterNo, title, description, difficulty, estimatedTime } =
      req.body;

    const chapter = await Chapter.create({chapterNo,title,description,difficulty,estimatedTime});

    res.status(201).json({
      success: true,
      message: "Chapter added successfully",
      chapter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

 const updateChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!chapter) {
      return res.status(404).json({
        success: false,
        message: "Chapter not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Chapter updated successfully",
      chapter,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

 const deleteChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findByIdAndDelete(req.params.id);

    if (!chapter) {
      return res.status(404).json({
        success: false,
        message: "Chapter not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Chapter deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports={getChapters,addChapter,updateChapter,deleteChapter}