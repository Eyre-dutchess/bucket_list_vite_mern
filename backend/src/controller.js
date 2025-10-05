import Item from "./schema.js";

export async function getAllBucket(_, res){
    try {
      const items = await Item.find().sort({createdAt: -1}) ;
      res.status(200).json(items)
    } catch (error) {
        console.error("error in getAllBucket coontroller", error);
        res.status(500).json({message:"internal server error-getallbucket-controller"})
    }
}

export async function createNewBucket(req, res){
  try {
    const {id, title, detail} = req.body;
    const newItem = new Item({id, title, detail});
    const savedItem = await newItem.save()
    res.status(200).json(savedItem)
  } catch (error) {
    console.error("error iin create new item", error);
    res.status(500).json({message:"internal server error-createnewbucket-controller"})
  }
}

export async function getBucketById (req, res){
  try {
    const item = await Item.findById(req.params.id);
    if(!item) return res.status(404).json({ message: "Note not found!" });
    res.status(200).json(item);
  } catch (error) {
     console.error("Error in getbuckerById controller", error);
     res.status(500).json({ message: "Internal server error" });
  }
}
export async function delBucketItem(req, res){
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id)
    if(!deletedItem){
      return res.status(404).json({message:"deletion not found"})
    }
    res.status(200).json({message:"item deleted successful!"})
  } catch (error) {
    console.error("error in deleting controller", error)
    res.status(500).json({message: "internal server error-delete-controller"})
  }
}

export async function updateBucket(req, res) {
  try {
    const {id, title, detail} = req.body;
    const updatedItem = await Item.findByIdAndUpdate(
        req.params.id,
        {id, title, detail},
        {new: true}
    )
    if(!updatedItem){
      return res.status(404).json({message: "updating not found!"})
    }
    res.status(200).json(updatedItem)
  } catch (error) {
    console.error("error in updating bucket list", error)
    res.status(500).json({message:"internal server error-update-controller"})
  }
}