import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
  content: {
    type: String,
    required:true,
  },
  completed:{
    type : Boolean,
    default :false,
  },
  createdBy : {
    ///here is logic type is another modle refrense and 
    ///here "User" of the User model ok
    type : mongoose.Schema.Types.ObjectId,
    ref : "User"
  },
  todos : [
    {
      type : mongoose.Schema.Types.ObjectId,
      ref : "SubTod"
    }
  ]// Array of sub_todos
}, { timeseries: true });

export const Todo = mongoose.model('Todo', todoSchema);
