import mongoose from 'mongoose';

const userschema = new mongoose.Schema(
  {
    ///this is also good
    // username:String,
    // email : String,

    /// good practice is for each to auto connect with mongoose
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      Type: String,
      required: [true, 'possword is required'], //this is custom validation
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userschema);
