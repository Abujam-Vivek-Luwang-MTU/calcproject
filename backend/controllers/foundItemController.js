exports.addFoundItem = async (req, res) => {
  try {

    console.log("NEW CONTROLLER RUNNING");

    const newItem = new FoundItem({
      user: req.user.id,
      category: req.body.category,
      description: req.body.description,
      keywords: req.body.keywords
        ? req.body.keywords.split(',')
        : [],
      dateFound: req.body.dateFound,
      location: req.body.location,
      image: req.file ? req.file.filename : null
    });

    await newItem.save();

    return res.status(201).json({
      success: true,
      message: "Found item submitted successfully",
      data: newItem
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};