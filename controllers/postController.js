const Post=require('../models/Post');

exports.createPost= async(req,res)=>{
try{
 const post = new Post({
   title:req.body.title,
   content:req.body.content,
   author:req.user.id
 });

 await post.save();
 res.send('Post Created');

}catch(err){
 res.send(err.message)
}
};

exports.getPosts= async(req,res)=>{
 const posts=await Post.find().populate('author');
 res.json(posts);
};

exports.getSinglePost=async(req,res)=>{
 const post=await Post.findById(req.params.id);
 res.json(post);
};

exports.updatePost=async(req,res)=>{
 await Post.findByIdAndUpdate(
 req.params.id,
 req.body
 );
 res.send('Post Updated');
};

exports.deletePost=async(req,res)=>{
 await Post.findByIdAndDelete(req.params.id);
 res.send('Post Deleted');
};